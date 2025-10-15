from sqlalchemy.orm import Session
from . import models, auth
from typing import Optional

def create_user(db: Session, username: str, password: str):
    hashed = auth.hash_password(password)
    user = models.User(username=username, password_hash=hashed)
    db.add(user)
    db.commit()
    db.refresh(user)
    return user

def authenticate_user(db: Session, username: str, password: str) -> Optional[models.User]:
    user = db.query(models.User).filter(models.User.username == username).first()
    if not user:
        return None
    if not auth.verify_password(password, user.password_hash):
        return None
    return user

def create_file_record(db: Session, user_id: int, s3_key: str, presigned_url: str):
    f = models.FileData(user_id=user_id, s3_key=s3_key, presigned_url=presigned_url)
    db.add(f)
    db.commit()
    db.refresh(f)
    return f

def get_user_latest_file(db: Session, user_id: int):
    return db.query(models.FileData).filter(models.FileData.user_id == user_id).order_by(models.FileData.id.desc()).first()

def get_file_by_id(db: Session, file_id: int, user_id: int = None):
    q = db.query(models.FileData).filter(models.FileData.id == file_id)
    if user_id:
        q = q.filter(models.FileData.user_id == user_id)
    return q.first()

def update_file_transcript(db: Session, file_obj: models.FileData, transcript: str, raw_result: dict = None):
    file_obj.transcript = transcript
    # store raw JSON in summary or keypoints fields if you want; here we don't
    db.add(file_obj)
    db.commit()
    db.refresh(file_obj)
    return file_obj
