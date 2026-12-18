from fastapi import Request
from fastapi.responses import JSONResponse

TRUSTED_ORIGINS = ["http://localhost:3000"]


async def csrf_protection(request: Request, call_next):
    if request.method not in {"GET", "HEAD", "OPTIONS"}:
        origin = request.headers.get("origin")

        if origin not in TRUSTED_ORIGINS:
            return JSONResponse(status_code=403, content={"detail": "Untrusted origin"})

    return await call_next(request)
