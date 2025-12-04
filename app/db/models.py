# app/db/models.py
from sqlalchemy import Column, Integer, String, Float, DateTime, ForeignKey, Text, Boolean
from sqlalchemy.orm import relationship
from datetime import datetime
from .base import Base

class User(Base):
    __tablename__ = "users"
    id = Column(Integer, primary_key=True)
    email = Column(String(255), unique=True, nullable=False)
    hashed_password = Column(String(512), nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)

    orders = relationship("Order", back_populates="user")

class Product(Base):
    __tablename__ = "products"
    id = Column(Integer, primary_key=True)
    title = Column(String(1024))
    sku = Column(String(255), index=True, nullable=True)
    description = Column(Text)
    image_url = Column(String(2048))
    created_at = Column(DateTime, default=datetime.utcnow)

    offers = relationship("Offer", back_populates="product")
    price_history = relationship("PriceHistory", back_populates="product")

class Offer(Base):
    __tablename__ = "offers"
    id = Column(Integer, primary_key=True)
    product_id = Column(Integer, ForeignKey("products.id"))
    site = Column(String(100))            # e.g., amazon, flipkart, myntra
    product_url = Column(String(2048))
    price = Column(Float)
    currency = Column(String(10), default="INR")
    in_stock = Column(Boolean, default=True)
    last_checked = Column(DateTime, default=datetime.utcnow)

    product = relationship("Product", back_populates="offers")

class PriceHistory(Base):
    __tablename__ = "price_history"
    id = Column(Integer, primary_key=True)
    product_id = Column(Integer, ForeignKey("products.id"))
    offer_id = Column(Integer, ForeignKey("offers.id"), nullable=True)
    price = Column(Float)
    recorded_at = Column(DateTime, default=datetime.utcnow)

    product = relationship("Product", back_populates="price_history")

class Order(Base):
    __tablename__ = "orders"
    id = Column(Integer, primary_key=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    product_id = Column(Integer, ForeignKey("products.id"))
    chosen_offer_id = Column(Integer, ForeignKey("offers.id"))
    order_date = Column(DateTime, default=datetime.utcnow)
    price = Column(Float)

    user = relationship("User", back_populates="orders")