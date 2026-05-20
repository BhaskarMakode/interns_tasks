from sqlalchemy import Column, Integer, String, Date, Boolean
from database import Base

class User(Base):

    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)

    first_name = Column(String(50), nullable=False)

    middle_name = Column(String(50), nullable=True)

    last_name = Column(String(50), nullable=False)

    dob = Column(Date, nullable=True)

    email = Column(String(100), unique=True, nullable=False)

    email_verified = Column(Boolean, default=False)

    phone_no = Column(String(15), unique=True, nullable=False)

    phone_verified = Column(Boolean, default=False)

    address = Column(String(255), nullable=True)

    user_id = Column(String(50), unique=True, nullable=False)

    hashed_password = Column(String(255), nullable=False)