from flask import request
from utils.auth import verify_token

def auth_required():

    token=request.headers.get("Authorization")

    if not token:

        return None

    user=verify_token(token)

    return user