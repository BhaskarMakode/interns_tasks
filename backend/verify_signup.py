import urllib.request
import urllib.parse
import json
from database import SessionLocal
from models import User

def run_verification():
    print("--- Starting Automated Signup Verification ---")
    
    # 1. Generate OTP
    phone_no = "9876543210"
    otp_url = f"http://127.0.0.1:8000/send-otp?phone_no={phone_no}"
    req = urllib.request.Request(otp_url, method="POST")
    try:
        with urllib.request.urlopen(req) as response:
            otp_data = json.loads(response.read().decode())
            otp = otp_data["otp"]
            print(f"[1/4] OTP sent successfully: {otp}")
    except Exception as e:
        print(f"Failed to send OTP: {e}")
        return

    # 2. Get Captcha
    captcha_url = "http://127.0.0.1:8000/captcha"
    try:
        with urllib.request.urlopen(captcha_url) as response:
            captcha_data = json.loads(response.read().decode())
            captcha = captcha_data["captcha"]
            print(f"[2/4] Captcha retrieved successfully: {captcha}")
    except Exception as e:
        print(f"Failed to get Captcha: {e}")
        return

    # 3. Submit Signup
    signup_url = f"http://127.0.0.1:8000/signup?otp={otp}&captcha={captcha}"
    user_payload = {
        "first_name": "Test",
        "last_name": "User",
        "email": "testuser@example.com",
        "phone_no": phone_no,
        "address": "123 Test Street",
        "user_id": "testuser",
        "password": "testpassword",
        "confirm_password": "testpassword"
    }
    
    req_signup = urllib.request.Request(
        signup_url, 
        data=json.dumps(user_payload).encode(),
        headers={"Content-Type": "application/json"},
        method="POST"
    )
    
    try:
        with urllib.request.urlopen(req_signup) as response:
            signup_res = json.loads(response.read().decode())
            print(f"[3/4] Signup POST request succeeded: {signup_res['message']}")
    except Exception as e:
        print(f"Signup request failed: {e}")
        if hasattr(e, 'read'):
            print(e.read().decode())
        return

    # 4. Verify in Database
    db = SessionLocal()
    try:
        user = db.query(User).filter(User.user_id == "testuser").first()
        if user:
            print(f"[4/4] Database verification PASSED: User '{user.user_id}' found in the database!")
            print(f"      Details: Name: {user.first_name} {user.last_name}, Email: {user.email}")
            
            # Clean up the test user
            db.delete(user)
            db.commit()
            print("      Cleaned up the test user successfully.")
        else:
            print("[4/4] Database verification FAILED: User not found in database.")
    except Exception as e:
        print(f"Database query failed: {e}")
    finally:
        db.close()

if __name__ == "__main__":
    run_verification()
