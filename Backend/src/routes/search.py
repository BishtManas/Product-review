from flask import Blueprint, request, jsonify
from models.product import Product, ProductListing

search_bp = Blueprint("search", __name__)
#for auto search which are availabe on db
@search_bp.route("/search/suggestions", methods=["GET"])
def search_suggestions():
    query = request.args.get("q")

    if not query or len(query) < 2:
        return jsonify([])

    # Get matching product names
    products = Product.search_by_name(query)

    suggestions = []
    for product in products:
        suggestions.append({
            "id": product["id"],
            "name": product["product_name"]
        })

    return jsonify(suggestions)

#this is for whole search 
@search_bp.route("/search", methods=["GET"])
def search_product():
    query = request.args.get("q")
    category = request.args.get("category")

    if not query:
        return jsonify({"success": False, "message": "Query missing"}), 400

    # Search products table
    products = Product.search_by_name(query)

    response = []

    for product in products:
        # Get lowest price (if listings exist)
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
