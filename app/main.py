from fastapi import FastAPI
from app.api.routes.products import router as products_router
from app.api.routes.users import router as users_router
from app.api.routes.orders import router as orders_router

app = FastAPI()

# app.include_router(products_router)

app.include_router(products_router)
app.include_router(users_router)
app.include_router(orders_router)
