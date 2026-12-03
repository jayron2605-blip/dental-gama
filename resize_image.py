from PIL import Image

try:
    # Resize and Compress OG Image (Convert to JPG for small size)
    img = Image.open('public/og-image.png')
    if img.mode in ('RGBA', 'P'):
        img = img.convert('RGB')
    
    # Resize to standard OG size
    img.thumbnail((1200, 630))
    
    # Save as highly optimized JPG
    img.save('public/og-image.jpg', 'JPEG', quality=80, optimize=True)
    print("Saved og-image.jpg optimized")

    # Resize Favicon (keep transparency)
    fav = Image.open('public/favicon.png')
    fav.thumbnail((192, 192))
    fav.save('public/favicon.png', optimize=True)
    print("Optimized favicon.png")

except Exception as e:
    print(f"Error: {e}")
