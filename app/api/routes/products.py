# app/api/routes/products.py
from fastapi import APIRouter, UploadFile, File, Form, Depends, HTTPException
from typing import Optional, List
from app.services.connectors.amazon_connector import search_amazon
from app.services.connectors.flipkart_connector import search_flipkart
from app.services.image_match import find_similar_by_image
from app.db.session import SessionLocal
from sqlalchemy.orm import Session

router = APIRouter()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@router.post("/search")
async def search_product(q: Optional[str] = Form(None), url: Optional[str] = Form(None), file: UploadFile = File(None), db: Session = Depends(get_db)):
    # If user uploaded image -> do image match
    results = []
    if file:
        # save temporary and run image match
        results = await find_similar_by_image(file)
    elif url:
        # pick connector by domain heuristics
        if "amazon" in url:
            results = await search_amazon(url=url)
        elif "flipkart" in url:
            results = await search_flipkart(url=url)
        else:
            # fallback: generic scraper or SERP API
            results = []  # implement generic call
    elif q:
        # text query: call all connectors in parallel (simple example)
        res_amz = await search_amazon(query=q)
        res_flp = await search_flipkart(query=q)
        results = (res_amz or []) + (res_flp or [])
    else:
        raise HTTPException(status_code=400, detail="Provide q or url or an image file")
    # store/find product in DB, update offers etc. (omitted for brevity)
    return {"count": len(results), "items": results}
