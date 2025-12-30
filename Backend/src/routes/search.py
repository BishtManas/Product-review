from fastapi import APIRouter, Query, HTTPException
from typing import Optional, List

from models.product import Product
from models.product_listing import ProductListing
router = APIRouter()

# @router.get("/search/suggestions")
# def search_suggestions(q: str = Query(..., min_length=2)):
#     # Get matching product names
#     rows = ProductListing.search_with_all_platforms(q)

#     if not rows:
#         return {"success": True, "count": 0, "data": []}

#     products = {}
#     products = Product.search_by_name(q)

#     suggestions = [
#         {
#             "id": product["id"],
#             "name": product["product_name"]
#         }
#         for product in products
#     ]

#     return suggestions

@router.get("/search")
def search_product(q: str = Query(..., min_length=2)):
    rows = ProductListing.search_with_all_platforms(q)

    if not rows:
        return {"success": True, "count": 0, "data": []}

    products = {}

    for row in rows:
        pid = row["product_id"]

        if pid not in products:
            products[pid] = {
                "id": pid,
                "product_name": row["product_name"],
                "category": row["category"],
                "brand": row["brand"],
                "image_url": row["image_url"],
                "platforms": [],
                "cheapest_platform": None
            }

        platform_data = {
            "platform": row["website"],
            "price": row["price"],
            "buy_link": row["product_link"],
            "is_cheapest": bool(row["is_cheapest"])
        }

        products[pid]["platforms"].append(platform_data)

        if row["is_cheapest"]:
            products[pid]["cheapest_platform"] = {
                "platform": row["website"],
                "price": row["price"]
            }

    return {
        "success": True,
        "count": len(products),
        "data": list(products.values())
    }
