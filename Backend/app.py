# app.py

from flask import Flask, jsonify, request
from flask_cors import CORS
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

app = Flask(__name__)
CORS(app)  # 🔥 allows frontend to talk to backend

@app.route("/analyze", methods=["POST"])
def analyze():
    data = request.json
    product_url = data.get("url")

    if not product_url:
        return jsonify({"error": "No URL provided"}), 400

    # 🔥 SIMULATED review analysis (safe for college)
    fake_percentage = random.randint(15, 45)
    genuine_percentage = 100 - fake_percentage
    trust_score = random.randint(60, 90)

    response = {
        "platform": detect_platform(product_url),
        "fake_reviews": fake_percentage,
        "genuine_reviews": genuine_percentage,
        "trust_score": trust_score,
        "verdict": "⚠️ Mixed Reviews" if fake_percentage > 30 else "✅ Mostly Genuine"
    }

    return jsonify(response)

def detect_platform(url):
    if "amazon" in url:
        return "Amazon"
    elif "flipkart" in url:
        return "Flipkart"
    elif "myntra" in url:
        return "Myntra"
    else:
        return "Unknown Platform"

if __name__ == "__main__":
    app.run(debug=True)