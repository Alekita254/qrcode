import qrcode
import io

def generate_qr_bytes(data: str, fill_color: str, back_color: str, size: int) -> bytes:
    """
    Encapsulates the qrcode library logic. 
    Returns raw image bytes for the API to stream.
    """
    qr = qrcode.QRCode(
        version=None,
        error_correction=qrcode.constants.ERROR_CORRECT_M,
        box_size=size,
        border=4,
    )

    qr.add_data(data)
    qr.make(fit=True)

    img = qr.make_image(fill_color=fill_color, back_color=back_color)

    buf = io.BytesIO()
    img.save(buf, format="PNG")
    return buf.getvalue()
