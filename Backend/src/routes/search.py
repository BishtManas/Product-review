from fastapi import APIRouter, Query, HTTPException
from typing import Optional, List

from models.product import Product, ProductListing

router = APIRouter()

@router.get("/search/suggestions")
def search_suggestions(q: str = Query(..., min_length=2)):
    # Get matching product names
    products = Product.search_by_name(q)

    suggestions = [
        {
            "id": product["id"],
            "name": product["product_name"]
        }
        for product in products
    ]

    return suggestions

@router.get("/search")
def search_product(
    q: str = Query(...),
    category: Optional[str] = None
):
    if not q:
        raise HTTPException(status_code=400, detail="Query missing")

    # Search products table
    products = Product.search_by_name(q)

    response = []

    for product in products:
        # Get lowest price listing
        listing = ProductListing.get_lowest_price_listing(product["id"])

        response.append({
            "id": product["id"],
            "product_name": product["product_name"],
            "category": product["category"],
            "brand": product["brand"],
            "image_url": product["image_url"],
            "product_link": product.get("product_link"),
            "price": listing["current_price"] if listing else None,
            "platform": listing["platform"] if listing else None
        })

    return {
        "success": True,
        "count": len(response),
        "data": response
    }