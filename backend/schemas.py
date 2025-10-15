from pydantic import BaseModel
from typing import Optional

class SignupIn(BaseModel):
    username: str
    password: str

class LoginIn(BaseModel):
    username: str
    password: str

class UserOut(BaseModel):
    id: int
    username: str

    class Config:
        orm_mode = True

class FileCreateOut(BaseModel):
    id: int
    presigned_url: str

class TranscriptionOut(BaseModel):
    transcript: Optional[str] = None
    raw: Optional[dict] = None
