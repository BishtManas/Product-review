# app.py

from flask import Flask, jsonify, request
import time
import random
from scraper_service import scrape_product_data, analyze_reviews # Import our simulated services

app = Flask(__name__)

# --- API Endpoints ---

@app.route('/', methods=['GET'])
def home():
    """Simple health check endpoint."""
    return jsonify({"status": "SmartShopper Hub API is running", "version": "1.0"})

@app.route('/api/compare', methods=['POST'])
def compare_prices():
    """
    Endpoint for price comparison (Web Scraping Simulation).
    Expected JSON input: {"query": "product name or URL"}
    """
    data = request.get_json()
    query = data.get('query')

    if not query:
        return jsonify({"error": "Missing 'query' parameter."}), 400

    print(f"Received price comparison request for: {query}")
    
    # 1. SIMULATE CALL TO THE SCRAPER SERVICE
    # In a real app, this function (scrape_product_data) would run asynchronous jobs
    # to fetch live data from Amazon, Flipkart, Myntra, etc.
    scraped_results = scrape_product_data(query) 

    # 2. Find the best price (for sorting)
    if scraped_results:
        # Sort by price ascending
        scraped_results.sort(key=lambda x: x['price'])
        # Mark the cheapest as the best
        if scraped_results[0]:
            scraped_results[0]['is_best'] = True

    # 3. Return the results to the frontend
    return jsonify({
        "product_name": f"Results for {query}",
        "results": scraped_results,
        "timestamp": time.time()
    })

@app.route('/api/analyze-reviews', methods=['POST'])
def check_reviews():
    """
    Endpoint for review authenticity and sentiment analysis simulation.
    Expected JSON input: {"product_id": "unique_id"}
    """
    data = request.get_json()
    product_id = data.get('product_id')

    if not product_id:
        return jsonify({"error": "Missing 'product_id' parameter."}), 400

    print(f"Received review analysis request for product ID: {product_id}")
    
    # 1. SIMULATE CALL TO THE ANALYSIS SERVICE
    # In a real app, this function would retrieve stored reviews from the DB,
    # run ML models for authenticity and sentiment, and return the summary.
    analysis_data = analyze_reviews(product_id)

    # 2. Return the analysis summary
    return jsonify(analysis_data)


# --- Run Server ---
if __name__ == '__main__':
    # Use a port other than 5000 if needed (e.g., 8000)
    app.run(debug=True, port=8000)