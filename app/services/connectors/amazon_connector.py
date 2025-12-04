# app/services/connectors/amazon_connector.py
import os
import httpx
from app.config import settings

async def search_amazon(query: str = None, url: str = None):
    """
    Two modes:
      - If you have AMAZON Product Advertising API credentials -> use that.
      - Else: fallback to SerpApi or scraping (less reliable).
    """
    # PSEUDO: check if credentials exist
    if settings.AMAZON_ACCESS_KEY and settings.AMAZON_SECRET_KEY:
        # call official PA-API (you need to implement signed requests per docs)
        # For brevity, this returns a mocked structure
        return [{"site":"amazon", "title":"Example from Amazon", "price":4999, "currency":"INR", "url":"https://amazon.in/example"}]
    else:
        # fallback: use SerpApi or RapidAPI if available (recommended).
        if settings.SERPAPI_KEY:
            params = {
                "engine": "google_shopping",
                "q": query,
                "api_key": settings.SERPAPI_KEY
            }
            async with httpx.AsyncClient() as client:
                r = await client.get("https://serpapi.com/search.json", params=params)
                data = r.json()
                # transform data -> return minimal fields
                results = []
                for item in data.get("shopping_results", []):
                    results.append({
                        "site": item.get("source"),
                        "title": item.get("title"),
                        "price": float(item.get("price",0)),
                        "currency": item.get("currency", "INR"),
                        "url": item.get("link"),
                        "image": item.get("thumbnail")
                    })
                return results
        else:
            # Last resort: very simple HTML parse (fragile). Use only for prototypes.
            return []
