# app/services/price_monitor.py
from app.db.session import SessionLocal
from app.db.models import Product, Offer, PriceHistory
from datetime import datetime
from statistics import mean

def record_price(product_id, site_offers):
    # site_offers: list of dicts with price, site, url
    db = SessionLocal()
    try:
        for s in site_offers:
            offer = Offer(
                product_id=product_id,
                site=s["site"],
                product_url=s.get("url"),
                price=s.get("price"),
                currency=s.get("currency","INR"),
                in_stock=s.get("in_stock", True),
                last_checked=datetime.utcnow()
            )
            db.add(offer)
            db.commit()
            ph = PriceHistory(product_id=product_id, offer_id=offer.id, price=offer.price)
            db.add(ph)
            db.commit()
    finally:
        db.close()

def recommend_buy_or_wait(product_id, window_days=7):
    db = SessionLocal()
    try:
        # get recent price history and compute simple trend
        q = db.query(PriceHistory).filter(PriceHistory.product_id==product_id).order_by(PriceHistory.recorded_at.desc()).limit(30).all()
        prices = [p.price for p in q]
        if not prices:
            return {"action":"unknown", "reason":"no history"}
        if len(prices) < 3:
            return {"action":"hold", "reason":"insufficient history"}
        # simple rule: if latest price is lowest in last window -> buy now
        latest = prices[0]
        if latest <= min(prices):
            return {"action":"buy_now", "reason":"lowest price in history"}
        # else check trend: if mean recent < mean older -> wait
        recent_mean = mean(prices[:5])
        older_mean = mean(prices[5:]) if len(prices) > 5 else recent_mean
        if recent_mean < older_mean:
            return {"action":"wait", "reason":"prices trending down"}
        return {"action":"buy_now", "reason":"stable or rising prices"}
    finally:
        db.close()
