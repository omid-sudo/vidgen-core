import time
import functools

def retry(max_attempts=3, delay=1.0, backoff=2.0):
    """Decorator for retrying failed operations with exponential backoff."""
    def decorator(func):
        @functools.wraps(func)
        def wrapper(*args, **kwargs):
            last_error = None
            for attempt in range(max_attempts):
                try:
                    return func(*args, **kwargs)
                except Exception as e:
                    last_error = e
                    if attempt < max_attempts - 1:
                        wait = delay * (backoff ** attempt)
                        print(f"{func.__name__} attempt {attempt+1} failed, retrying in {wait}s")
                        time.sleep(wait)
            raise last_error
        return wrapper
    return decorator

def safe_json_parse(text: str, default=None):
    """Parse JSON safely, returning default on failure."""
    import json
    try:
        return json.loads(text)
    except (json.JSONDecodeError, TypeError):
        return default
