from sqlalchemy import Column, Integer, String, Text, ForeignKey
from sqlalchemy.orm import relationship
from .db import Base

class User(Base):
    __tablename__ = "users"
    id = Column(Integer, primary_key=True, index=True)
    username = Column(String(150), unique=True, index=True, nullable=False)
    password_hash = Column(String(200), nullable=False)

    files = relationship("FileData", back_populates="owner")

class FileData(Base):
    __tablename__ = "files"
    id = Column(Integer, primary_key=True, index=True)
    s3_key = Column(String(500), nullable=False)
    presigned_url = Column(String(1000), nullable=False)
    transcript = Column(Text, nullable=True)
    summary = Column(Text, nullable=True)
    keypoints = Column(Text, nullable=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)

    owner = relationship("User", back_populates="files")
