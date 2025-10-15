import os
import uuid
import boto3
from dotenv import load_dotenv

load_dotenv()

AWS_REGION = os.getenv("AWS_REGION", "us-east-1")
AWS_S3_BUCKET = os.getenv("AWS_S3_BUCKET")
# boto3 will pick credentials from env or config
s3_client = boto3.client("s3", region_name=AWS_REGION)

def upload_fileobj_to_s3(fileobj, bucket: str, key: str):
    """
    Upload file-like object to S3 (blocking).
    """
    s3_client.upload_fileobj(Fileobj=fileobj, Bucket=bucket, Key=key)
    return True

def make_presigned_url(bucket: str, key: str, expires_in: int = 60*60*24*7):
    return s3_client.generate_presigned_url(
        "get_object",
        Params={"Bucket": bucket, "Key": key},
        ExpiresIn=expires_in,
    )

def generate_s3_key(filename: str):
    ext = filename.split(".")[-1] if "." in filename else ""
    return f"uploads/{uuid.uuid4().hex}.{ext}" if ext else f"uploads/{uuid.uuid4().hex}"
