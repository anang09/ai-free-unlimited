#!/usr/bin/env python3
import os
import math
from PIL import Image, ImageDraw, ImageFont

def create_icon(size, is_maskable=False):
    img = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)

    # Background gradient or rounded rectangle
    margin = int(size * 0.1) if is_maskable else int(size * 0.04)
    radius = int(size * 0.22) if not is_maskable else 0

    # Draw rounded dark background
    draw.rounded_rectangle(
        [margin, margin, size - margin, size - margin],
        radius=radius,
        fill=(15, 15, 20, 255),
        outline=(245, 158, 11, 220), # Amber glow border
        width=max(2, int(size * 0.02))
    )

    # Draw Amber to Orange Gradient circle in center
    cx, cy = size // 2, size // 2
    r = int(size * 0.28)
    draw.ellipse([cx - r, cy - r, cx + r, cy + r], fill=(245, 158, 11, 240))

    # Inner scissor/klipper emblem: Two stylized blades and handle circles
    blade_w = max(3, int(size * 0.035))
    
    # Left blade (line)
    draw.line([cx - int(r*0.6), cy + int(r*0.6), cx + int(r*0.6), cy - int(r*0.6)], fill=(15, 15, 20, 255), width=blade_w)
    # Right blade (line)
    draw.line([cx - int(r*0.6), cy - int(r*0.6), cx + int(r*0.6), cy + int(r*0.6)], fill=(15, 15, 20, 255), width=blade_w)
    
    # Left handle ring
    hr = int(size * 0.07)
    draw.ellipse([cx - int(r*0.7) - hr, cy + int(r*0.7) - hr, cx - int(r*0.7) + hr, cy + int(r*0.7) + hr], outline=(15, 15, 20, 255), width=blade_w)
    # Right handle ring
    draw.ellipse([cx - int(r*0.7) - hr, cy - int(r*0.7) - hr, cx - int(r*0.7) + hr, cy - int(r*0.7) + hr], outline=(15, 15, 20, 255), width=blade_w)

    # Center rivet
    rv = int(size * 0.025)
    draw.ellipse([cx - rv, cy - rv, cx + rv, cy + rv], fill=(255, 255, 255, 255))

    return img

os.makedirs("public/icons", exist_ok=True)

icon192 = create_icon(192)
icon192.save("public/icons/icon-192x192.png", "PNG")

icon512 = create_icon(512)
icon512.save("public/icons/icon-512x512.png", "PNG")

iconMaskable = create_icon(512, is_maskable=True)
iconMaskable.save("public/icons/maskable-icon-512x512.png", "PNG")

appleIcon = create_icon(180)
appleIcon.save("public/icons/apple-touch-icon.png", "PNG")

favicon = create_icon(64)
favicon.save("public/icons/favicon-64x64.png", "PNG")
favicon.save("public/favicon.ico", "ICO")

print("PWA Icons successfully generated!")
