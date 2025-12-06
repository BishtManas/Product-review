"""
Helper utility functions
"""
from datetime import datetime
import json

def success_response(data=None, message="Success", status_code=200):
    """Create a success response"""
    response = {
        "success": True,
        "message": message,
        "data": data,
        "timestamp": datetime.now().isoformat()
    }
    return response, status_code

def error_response(message="Error occurred", status_code=400, errors=None):
    """Create an error response"""
    response = {
        "success": False,
        "message": message,
        "errors": errors,
        "timestamp": datetime.now().isoformat()
    }
    return response, status_code

def format_date(date_obj):
    """Format datetime object to string"""
    if date_obj:
        return date_obj.strftime("%Y-%m-%d %H:%M:%S")
    return None