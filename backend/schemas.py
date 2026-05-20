from pydantic import BaseModel, EmailStr, field_validator
from datetime import date
import re


# =========================
# Signup Schema
# =========================
class UserCreate(BaseModel):

    first_name: str

    middle_name: str | None = None

    last_name: str

    dob: str | None = None

    email: EmailStr

    phone_no: str

    address: str | None = None

    user_id: str

    password: str

    confirm_password: str


    # =========================
    # Phone Validation
    # =========================
    @field_validator("phone_no")
    @classmethod
    def validate_phone(cls, value):

        if not re.fullmatch(r"^[6-9]\d{9}$", value):

            raise ValueError(
                "Invalid Indian phone number"
            )

        return value

    # =========================
    # Password Validation
    # =========================
    @field_validator("password")
    @classmethod
    def validate_password(cls, value):

        if len(value) < 6:

            raise ValueError(
                "Password must be at least 6 characters"
            )

        return value

    # =========================
    # Confirm Password Validation
    # =========================
    @field_validator("confirm_password")
    @classmethod
    def validate_confirm_password(cls, value):

        if len(value) < 6:

            raise ValueError(
                "Confirm password must be at least 6 characters"
            )

        return value


# =========================
# Login Schema
# =========================
class UserLogin(BaseModel):

    user_id: str

    password: str