# app/services/image_match.py
from imagehash import phash
from PIL import Image
import io
from app.db.session import SessionLocal
from app.db.models import Product
import httpx

async def find_similar_by_image(upload_file):
    """
    upload_file: starlette UploadFile
    1) compute hash for uploaded image
    2) find products in DB and compute Hamming distance
    3) return nearest matches
    """
    content = await upload_file.read()
    img = Image.open(io.BytesIO(content)).convert("RGB")
    h_upload = phash(img)
    matches = []
    db = SessionLocal()
    try:
        products = db.query(Product).all()  # in prod, only compare against products with stored hashes
        for p in products:
            # assume product.image_hash stored in DB as hex string; here we just show concept
            if not getattr(p, "image_hash", None):
                continue
            p_hash = phash(Image.open(io.BytesIO(await download_image_bytes(p.image_url))))  # or read stored hash
            dist = h_upload - p_hash
            if dist <= 8:  # threshold tuned by you
                matches.append({"product_id": p.id, "title": p.title, "image": p.image_url})
    finally:
        db.close()
    return matches

async def download_image_bytes(url):
    async with httpx.AsyncClient() as client:
        r = await client.get(url, timeout=20)
        return r.content
