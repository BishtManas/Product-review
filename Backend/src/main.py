from fastapi import FastAPI
from fastapi_jwt_auth import AuthJWT  
from fastapi.middleware.cors import CORSMiddleware
# from config import Config
from config import Settings
from database import Database
from routes.auth import router as auth_router
# from routes.products import router as products_router
from routes.search import router as search_router
from fastapi_jwt_auth.exceptions import AuthJWTException
from fastapi.responses import JSONResponse

app = FastAPI(
    title="Flipzon",
    version="1.0.0"
)

# =====================
# CORS Configuration
# =====================
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allow_headers=["Content-Type", "Authorization"],
)

# =====================
# Register Routers
# =====================
app.include_router(auth_router, prefix="/api/auth", tags=["Auth"])
# app.include_router(products_router, prefix="/api/products", tags=["Products"])
app.include_router(search_router, prefix="/api/search", tags=["Search"])

#this is for jwt key 
@AuthJWT.load_config
def get_config():
    return Settings()



##for expiring tokens


@app.exception_handler(AuthJWTException)
def authjwt_exception_handler(request, exc):
    return JSONResponse(
        status_code=401,
        content={
            "success": False,
            "message": "Token expired or invalid. Please login again."
        },
    )


# =====================
# Health & Root Routes
# =====================
@app.get("/")
def index():
    return {
        "message": "Flipzon",
        "version": "1.0.0",
        "status": "running"
    }

@app.get("/api/health")
def health():
    return {
        "status": "healthy",
        "database": "connected" if Database.connection else "disconnected"
    }