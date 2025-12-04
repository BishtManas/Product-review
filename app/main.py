# app/main.py
from fastapi import FastAPI
from app.api.routes import products, users, orders

app = FastAPI(title="PriceWatcher")

app.include_router(products.router, prefix="/api/products", tags=["products"])
app.include_router(users.router, prefix="/api/users", tags=["users"])
app.include_router(orders.router, prefix="/api/orders", tags=["orders"])
