# Complete Folder Structure for E-Commerce Price Comparison Platform

"""
smart-shopping-backend/
│
├── app/
│   ├── __init__.py
│   ├── main.py                      # FastAPI application entry point
│   ├── config.py                    # Configuration settings
│   ├── database.py                  # Database connection setup
│   │
│   ├── models/                      # Database models
│   │   ├── __init__.py
│   │   ├── user.py
│   │   ├── product.py
│   │   ├── price_history.py
│   │   ├── order.py
│   │   └── review.py
│   │
│   ├── schemas/                     # Pydantic schemas (API request/response)
│   │   ├── __init__.py
│   │   ├── user.py
│   │   ├── product.py
│   │   ├── search.py
│   │   └── order.py
│   │
│   ├── api/                         # API routes
│   │   ├── __init__.py
│   │   ├── routes/
│   │   │   ├── __init__.py
│   │   │   ├── auth.py
│   │   │   ├── products.py
│   │   │   ├── search.py
│   │   │   ├── price_tracking.py
│   │   │   ├── orders.py
│   │   │   └── image_search.py
│   │
│   ├── services/                    # Business logic
│   │   ├── __init__.py
│   │   ├── scraper/
│   │   │   ├── __init__.py
│   │   │   ├── base_scraper.py
│   │   │   ├── amazon_scraper.py
│   │   │   ├── flipkart_scraper.py
│   │   │   ├── myntra_scraper.py
│   │   │   └── apple_scraper.py
│   │   ├── price_analyzer.py
│   │   ├── review_analyzer.py
│   │   ├── image_search.py
│   │   └── recommendation.py
│   │
│   ├── utils/                       # Utility functions
│   │   ├── __init__.py
│   │   ├── auth.py
│   │   ├── helpers.py
│   │   └── validators.py
│   │
│   └── ml/                          # Machine learning models
│       ├── __init__.py
│       ├── fake_review_detector.py
│       └── image_recognition.py
│
├── tests/                           # Unit tests
│   ├── __init__.py
│   ├── test_api.py
│   └── test_scrapers.py
│
├── uploads/                         # Uploaded images storage
│
├── logs/                            # Application logs
│
├── requirements.txt                 # Python dependencies
├── .env                             # Environment variables
├── .gitignore
└── README.md

"""

# requirements.txt content:
REQUIREMENTS = """
fastapi==0.104.1
uvicorn[standard]==0.24.0
sqlalchemy==2.0.23
psycopg2-binary==2.9.9
python-multipart==0.0.6
python-jose[cryptography]==3.3.0
passlib[bcrypt]==1.7.4
pydantic==2.5.0
pydantic-settings==2.1.0
beautifulsoup4==4.12.2
selenium==4.15.2
requests==2.31.0
aiohttp==3.9.1
Pillow==10.1.0
numpy==1.26.2
pandas==2.1.3
scikit-learn==1.3.2
tensorflow==2.15.0
transformers==4.35.2
python-dotenv==1.0.0
redis==5.0.1
celery==5.3.4
alembic==1.13.0
"""

# .env template:
ENV_TEMPLATE = """
# Database
DATABASE_URL=postgresql://user:password@localhost:5432/smart_shopping

# Security
SECRET_KEY=your-secret-key-here-change-in-production
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30

# Redis (for caching)
REDIS_URL=redis://localhost:6379

# API Keys (if needed for official APIs)
AMAZON_API_KEY=
FLIPKART_API_KEY=
MYNTRA_API_KEY=

# ML Model Settings
ML_MODEL_PATH=./models/

# Scraping Settings
USER_AGENT=Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36
SCRAPING_DELAY=2
MAX_RETRIES=3

# Image Upload
MAX_IMAGE_SIZE=5242880
ALLOWED_EXTENSIONS=jpg,jpeg,png,webp
"""

print("Folder structure defined. See artifact for complete layout.")