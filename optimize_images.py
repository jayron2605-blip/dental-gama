import os
from PIL import Image

def optimize():
    base_path = 'public/imagen'
    if not os.path.exists(base_path):
        print(f"Directory {base_path} not found")
        return

    files = [f for f in os.listdir(base_path) if f.lower().endswith('.png')]
    
    for f in files:
        filepath = os.path.join(base_path, f)
        if os.path.isdir(filepath):
            continue
            
        print(f"Optimizing {f}...")
        try:
            img = Image.open(filepath)
            
            # Simple web friendly naming
            new_name = f.lower().replace('.png', '.webp').replace(' ', '_')
            outfile = os.path.join(base_path, new_name)
            
            # Save as WebP with 80% quality
            img.save(outfile, 'WEBP', quality=80, method=6)
            size_mb = os.path.getsize(outfile) / (1024 * 1024)
            print(f"Saved {new_name} ({size_mb:.2f} MB)")
        except Exception as e:
            print(f"Error processing {f}: {e}")

if __name__ == '__main__':
    optimize()
