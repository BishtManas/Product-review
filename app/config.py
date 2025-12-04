# app/config.py
from pydantic_settings import BaseSettings



class Settings(BaseSettings):
    MYSQL_HOST: str
    MYSQL_PORT: int = 3306
    MYSQL_USER: str
    MYSQL_PASSWORD: str
    MYSQL_DB: str

    AMAZON_ACCESS_KEY: str = ""
    AMAZON_SECRET_KEY: str = ""
    AMAZON_ASSOC_TAG: str = ""

    FLIPKART_AFFILIATE_TOKEN: str = ""
    SERPAPI_KEY: str = ""

    REDIS_URL: str = "redis://localhost:6379/0"

    class Config:
        env_file = ".env"

settings = Settings()