import os
from dotenv import load_dotenv
from pydantic import BaseModel

load_dotenv()

class Config:
    # Database
    DB_HOST = os.getenv('DB_HOST', 'localhost')
    DB_USER = os.getenv('DB_USER', 'root')
    DB_PASSWORD = os.getenv('DB_PASSWORD', 'Manas#123')
    DB_NAME = os.getenv('DB_NAME', 'ecommerce_tracker')
    
    # JWT
    # authjwt_secret_key: str = os.getenv("JWT_SECRET_KEY", "dev-secret-key")
    # authjwt_access_token_expires: int = 3600  # 1 hour
    
    # # Upload
    # UPLOAD_FOLDER = 'uploads'
    # MAX_CONTENT_LENGTH = 16 * 1024 * 1024  # 16MB max file size
    # ALLOWED_EXTENSIONS = {'png', 'jpg', 'jpeg', 'gif'}
    
    # # Scraping
    # REQUEST_TIMEOUT = 10
    # MAX_RETRIES = 3
    
    # # Supported Platforms
    # PLATFORMS = ['amazon', 'flipkart', 'myntra', 'official']
    
class Settings(BaseModel):
    authjwt_secret_key: str = os.getenv("JWT_SECRET_KEY", "dev-secret-key")
    authjwt_access_token_expires: int = 3600  # 1 hour