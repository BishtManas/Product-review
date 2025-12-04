# app/services/connectors/flipkart_connector.py
import httpx
from app.config import settings

BASE = "https://affiliate-api.flipkart.net/affiliate/1.0/search.json"

async def search_flipkart(query: str = None, url: str = None):
    headers = {"Fk-Affiliate-Id": "YOUR_TRACKING_ID", "Fk-Affiliate-Token": settings.FLIPKART_AFFILIATE_TOKEN}
    if query:
        params = {"query": query, "resultCount": 10}
        async with httpx.AsyncClient() as client:
            r = await client.get(BASE, params=params, headers=headers)
            if r.status_code == 200:
                data = r.json()
                items = []
                for item in data.get("productInfoList", []):
                    p = item.get("productBaseInfo")
                    price = p.get("productIdentifier", {}).get("productId")
                    items.append({
                        "site":"flipkart",
                        "title": p.get("productAttributes", {}).get("title"),
                        "price": p.get("productAttributes", {}).get("sellingPrice", {}).get("amount"),
                        "currency": p.get("productAttributes", {}).get("sellingPrice", {}).get("currency"),
                        "url": p.get("productAttributes", {}).get("productUrl"),
                        "image": p.get("productAttributes", {}).get("imageUrls", {}).get("200x200")
                    })
                return items
            else:
                return []
    return []
