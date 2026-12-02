import os
import glob
from PIL import Image, ImageEnhance

SRC_DIR = r"Mango_bottle_product_assembly_02b5a5cc-ezgif-split"
OUT_BASE = r"public\images"

os.makedirs(os.path.join(OUT_BASE, "mango"), exist_ok=True)
os.makedirs(os.path.join(OUT_BASE, "chocolate"), exist_ok=True)
os.makedirs(os.path.join(OUT_BASE, "pomegranate"), exist_ok=True)

src_files = sorted(glob.glob(os.path.join(SRC_DIR, "ezgif-frame-*.jpg")))
num_src = len(src_files)
print(f"Found {num_src} source frames.")

TOTAL_FRAMES = 120

for i in range(1, TOTAL_FRAMES + 1):
    src_idx = int(round((i - 1) / (TOTAL_FRAMES - 1) * (num_src - 1)))
    src_path = src_files[src_idx]
    
    with Image.open(src_path) as img:
        img_rgb = img.convert("RGB")
        
        # 1. Mango (original)
        mango_path = os.path.join(OUT_BASE, "mango", f"{i}.webp")
        img_rgb.save(mango_path, "WEBP", quality=85)
        
        # 2. Chocolate (rich cocoa / mocha tint)
        # We can apply a color tint or balance
        r, g, b = img_rgb.split()
        # Rich warm chocolate tones: deepen greens/blues, preserve warm highlights
        r_choc = r.point(lambda p: int(p * 0.75 + 20))
        g_choc = g.point(lambda p: int(p * 0.55 + 10))
        b_choc = b.point(lambda p: int(p * 0.45 + 10))
        choc_img = Image.merge("RGB", (r_choc, g_choc, b_choc))
        choc_path = os.path.join(OUT_BASE, "chocolate", f"{i}.webp")
        choc_img.save(choc_path, "WEBP", quality=85)
        
        # 3. Pomegranate (ruby red / crimson tint)
        r_pom = r.point(lambda p: min(255, int(p * 1.1 + 15)))
        g_pom = g.point(lambda p: int(p * 0.4))
        b_pom = b.point(lambda p: int(p * 0.5 + 10))
        pom_img = Image.merge("RGB", (r_pom, g_pom, b_pom))
        pom_path = os.path.join(OUT_BASE, "pomegranate", f"{i}.webp")
        pom_img.save(pom_path, "WEBP", quality=85)

print("Finished processing all 120 frames for mango, chocolate, and pomegranate!")
