# app/tasks/scheduler.py
from apscheduler.schedulers.background import BackgroundScheduler
from app.services.price_monitor import price_check_all_products

def start_scheduler():
    scheduler = BackgroundScheduler()
    scheduler.add_job(price_check_all_products, 'interval', minutes=60)
    scheduler.start()