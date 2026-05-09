from fastapi import FastAPI, Response, Query, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from qrgenerator import generate_qr_bytes

app = FastAPI(title="QR Generator API")

origins = [
    "https://qrcode.katiba-ai.com",  # Your new frontend
    "https://qrbackend.katiba-ai.com"
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/generate")
async def generate_route(
    data: str = Query(..., min_length=1),
    color: str = "#000000",
    back: str = "#FFFFFF",
    size: int = 10
): 
    try:
        # Calling the QR code generation function
        image_bytes = generate_qr_bytes(data, color,back, size)

        return Response(
            content=image_bytes,
            media_type="image/png"
        )
    
    except Exception:
        # Log the error here
        raise HTTPException(status_code=500, detail="Internal server error")
    
    