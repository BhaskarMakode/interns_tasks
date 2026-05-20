from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
import random
import re

from database import engine, get_db
from models import Base, User
from schemas import UserCreate, UserLogin
from utils import hash_password, verify_password

app = FastAPI()

# =========================
# CORS
# =========================
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# =========================
# Create Tables
# =========================
Base.metadata.create_all(bind=engine)

# =========================
# Fake OTP Storage
# =========================
fake_otp_storage = {}

# =========================
# Fake Captcha
# =========================
captcha_storage = "ABCD1234"

# =========================
# Home Route
# =========================
@app.get("/")
def home():

    return {
        "message": "Backend is running"
    }

# =========================
# Get Captcha
# =========================
@app.get("/captcha")
def get_captcha():
    global captcha_storage
    chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789"
    captcha_storage = "".join(random.choices(chars, k=8))
    return {
        "captcha": captcha_storage
    }


# =========================
# Send OTP
# =========================
@app.post("/send-otp")
def send_otp(phone_no: str):

    # Validate Indian Mobile Number
    if not re.fullmatch(r"^[6-9]\d{9}$", phone_no):

        raise HTTPException(
            status_code=400,
            detail="Invalid mobile number"
        )

    otp = random.randint(100000, 999999)

    fake_otp_storage[phone_no] = str(otp)

    print(f"OTP for {phone_no} is {otp}")

    return {
        "message": "OTP sent successfully",
        "otp": str(otp)
    }

# =========================
# Verify OTP
# =========================
@app.post("/verify-otp")
def verify_otp(phone_no: str, otp: str):

    saved_otp = fake_otp_storage.get(phone_no)

    if not saved_otp:

        raise HTTPException(
            status_code=400,
            detail="OTP not found"
        )

    if saved_otp != otp:

        raise HTTPException(
            status_code=400,
            detail="Invalid OTP"
        )

    return {
        "message": "OTP verified successfully"
    }

# =========================
# Signup
# =========================
@app.post("/signup")
def signup(
    user: UserCreate,
    otp: str,
    captcha: str,
    db: Session = Depends(get_db)
):

    # =========================
    # Captcha Validation
    # =========================
    if captcha != captcha_storage:

        raise HTTPException(
            status_code=400,
            detail="Invalid captcha"
        )

    # =========================
    # OTP Validation
    # =========================
    saved_otp = fake_otp_storage.get(user.phone_no)

    if not saved_otp:

        raise HTTPException(
            status_code=400,
            detail="OTP not generated"
        )

    if saved_otp != otp:

        raise HTTPException(
            status_code=400,
            detail="Invalid OTP"
        )

    # =========================
    # Confirm Password Check
    # =========================
    if user.password != user.confirm_password:

        raise HTTPException(
            status_code=400,
            detail="Passwords do not match"
        )

    # =========================
    # Email Check
    # =========================
    existing_email = db.query(User).filter(
        User.email == user.email
    ).first()

    if existing_email:

        raise HTTPException(
            status_code=400,
            detail="Email already exists"
        )

    # =========================
    # Username Check
    # =========================
    existing_userid = db.query(User).filter(
        User.user_id == user.user_id
    ).first()

    if existing_userid:

        raise HTTPException(
            status_code=400,
            detail="Username already exists"
        )

    # =========================
    # Phone Check
    # =========================
    existing_phone = db.query(User).filter(
        User.phone_no == user.phone_no
    ).first()

    if existing_phone:

        raise HTTPException(
            status_code=400,
            detail="Phone number already exists"
        )

    # =========================
    # Hash Password
    # =========================
    hashed_pw = hash_password(user.password)

    # =========================
    # Create User
    # =========================
    middle_name_val = user.middle_name if user.middle_name and user.middle_name.strip() else None
    address_val = user.address if user.address and user.address.strip() else None
    
    dob_val = None
    if user.dob and user.dob.strip():
        from datetime import datetime
        try:
            dob_val = datetime.strptime(user.dob, "%Y-%m-%d").date()
        except ValueError:
            raise HTTPException(
                status_code=400,
                detail="Invalid date format for Date of Birth. Please use YYYY-MM-DD."
            )

    new_user = User(
        first_name=user.first_name,
        middle_name=middle_name_val,
        last_name=user.last_name,
        dob=dob_val,
        email=user.email,
        phone_no=user.phone_no,
        address=address_val,
        user_id=user.user_id,
        hashed_password=hashed_pw
    )

    db.add(new_user)

    db.commit()

    db.refresh(new_user)

    # Remove OTP After Signup
    del fake_otp_storage[user.phone_no]

    return {
        "message": "User created successfully"
    }

# =========================
# Login
# =========================
@app.post("/login")
def login(
    user: UserLogin,
    db: Session = Depends(get_db)
):

    db_user = db.query(User).filter(
        User.user_id == user.user_id
    ).first()

    if not db_user:

        raise HTTPException(
            status_code=400,
            detail="Invalid User ID"
        )

    is_password_correct = verify_password(
        user.password,
        db_user.hashed_password
    )

    if not is_password_correct:

        raise HTTPException(
            status_code=400,
            detail="Invalid Password"
        )

    return {
        "message": "Login successful"
    }