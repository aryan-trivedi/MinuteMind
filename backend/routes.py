import os
from fastapi import APIRouter, Depends, UploadFile, File, HTTPException, status, Request
from fastapi.responses import JSONResponse
from sqlalchemy.orm import Session
from dotenv import load_dotenv
from . import db, crud, schemas, auth, s3_utils, deepgram_utils, models

load_dotenv()

router = APIRouter()

# Dependency to get DB session
def get_db():
    db_session = db.SessionLocal()
    try:
        yield db_session
    finally:
        db_session.close()

@router.post("/signup", response_model=schemas.UserOut)
def signup(payload: schemas.SignupIn, db_session: Session = Depends(get_db)):
    existing = db_session.query(models.User).filter(models.User.username == payload.username).first()
    if existing:
        raise HTTPException(status_code=400, detail="Username already exists")
    user = crud.create_user(db_session, payload.username, payload.password)
    return user

@router.post("/login")
def login(payload: schemas.LoginIn, db_session: Session = Depends(get_db)):
    user = crud.authenticate_user(db_session, payload.username, payload.password)
    if not user:
        raise HTTPException(status_code=401, detail="Invalid credentials")
    token = auth.create_access_token({"username": user.username})
    resp = JSONResponse({"message": "ok", "username": user.username})
    resp.set_cookie("access_token", token, httponly=True, samesite="lax", max_age=60*60*24*7)
    return resp

@router.post("/file-upload")
def file_upload(request: Request, file: UploadFile = File(...), db_session: Session = Depends(get_db), current_user: models.User = Depends(auth.get_current_user)):
    """
    Accepts a multipart audio file, uploads to S3, creates a DB record and returns presigned url and file id.
    """
    if not s3_utils.AWS_S3_BUCKET:
        raise HTTPException(status_code=500, detail="S3 bucket not configured")

    # generate key and upload
    key = s3_utils.generate_s3_key(file.filename)
    try:
        s3_utils.upload_fileobj_to_s3(file.file, s3_utils.AWS_S3_BUCKET, key)
        presigned = s3_utils.make_presigned_url(s3_utils.AWS_S3_BUCKET, key)
        # store in DB
        record = crud.create_file_record(db_session, current_user.id, key, presigned)
        return {"file_id": record.id, "presigned_url": presigned}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Upload failed: {e}")

@router.get("/transcript")
def transcript(file_id: int = None, db_session: Session = Depends(get_db), current_user: models.User = Depends(auth.get_current_user)):
    """
    Transcribe a file using Deepgram. If file_id not provided, use latest file for user.
    """
    if file_id:
        file_obj = crud.get_file_by_id(db_session, file_id, user_id=current_user.id)
    else:
        file_obj = crud.get_user_latest_file(db_session, current_user.id)
    if not file_obj:
        raise HTTPException(status_code=404, detail="File not found")

    # call deepgram util
    try:
        raw_result = deepgram_utils.transcribe_url_with_deepgram(file_obj.presigned_url)
        # try to extract transcript text in common places
        transcript_text = None
        if isinstance(raw_result, dict):
            # many deepgram responses include 'results' -> 'channels' -> ... -> 'alternatives' etc.
            # simple heuristic to grab any 'transcript' or 'text' field
            if raw_result.get("transcript"):
                transcript_text = raw_result.get("transcript")
            else:
                # try nested search
                def walk(obj):
                    if isinstance(obj, dict):
                        for k, v in obj.items():
                            if k in ("transcript", "text") and isinstance(v, str):
                                return v
                            res = walk(v)
                            if res:
                                return res
                    if isinstance(obj, list):
                        for item in obj:
                            res = walk(item)
                            if res:
                                return res
                    return None
                transcript_text = walk(raw_result)
        # fallback to stringified raw_result
        final_text = transcript_text or str(raw_result)

        # save to DB
        crud.update_file_transcript(db_session, file_obj, final_text, raw_result)
        return {"status": "done", "transcript": final_text, "raw": raw_result}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Transcription failed: {e}")

@router.get("/summary")
def summary(file_id: int = None, db_session: Session = Depends(get_db), current_user: models.User = Depends(auth.get_current_user)):
    """Placeholder for summary generation. Will implement later."""
    return {"status": "todo", "summary": None}

@router.get("/keypoint")
def keypoint(file_id: int = None, db_session: Session = Depends(get_db), current_user: models.User = Depends(auth.get_current_user)):
    """Placeholder for key-points generation. Will implement later."""
    return {"status": "todo", "keypoints": None}

@router.get("/me", response_model=schemas.UserOut)
def me(current_user: models.User = Depends(auth.get_current_user)):
    return current_user
