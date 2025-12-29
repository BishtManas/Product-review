# from fastapi import APIRouter, HTTPException
# from pydantic import BaseModel
# from typing import Optional, List

# from models.product import Product

# router = APIRouter()

# class ProductSearchRequest(BaseModel):
#     query: str
#     category: Optional[str] = None
#     limit: int = 20
#     offset: int = 0



# @router.post("/products/search")
# def search_products(data: ProductSearchRequest):

#     if not data.query:
#         raise HTTPException(status_code=400, detail="Query required")

#     # Search products table
#     products = Product.search_by_name(data.query)

#     response = []

#     for product in products:
#         # Get lowest price listing
#         listing = ProductListing.get_lowest_price_listing(product["id"])

#         response.append({
#             "id": product["id"],
#             "product_name": product["product_name"],
#             "category": product["category"],
#             "brand": product["brand"],
#             "image_url": product["image_url"],
#             "product_link": product.get("product_link"),
#             "price": listing["current_price"] if listing else None,
#             "platform": listing["platform"] if listing else None
#         })

#     return {
#         "success": True,
#         "count": len(response),
#         "data": response
#     }