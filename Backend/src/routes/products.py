from flask import Blueprint, request, jsonify
from models.product import Product, ProductListing

products_bp = Blueprint("products", __name__)

@products_bp.route("/products/search", methods=["POST"])
def search_products():
    data = request.get_json()

    query = data.get("query")
    category = data.get("category")
    limit = data.get("limit", 20)
    offset = data.get("offset", 0)

    if not query:
        return jsonify({"success": False, "message": "Query required"}), 400

    #Search products table
    products = Product.search_by_name(query)

    response = []

    for product in products:
        #Get lowest price listing (optional)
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

    return jsonify({
        "success": True,
        "count": len(response),
        "data": response
    })
