import os
import glob
from PIL import Image
import numpy as np

SRC_DIR = r"Mango_bottle_product_assembly_02b5a5cc-ezgif-split"
OUT_BASE = r"public\images"

os.makedirs(os.path.join(OUT_BASE, "mango"), exist_ok=True)
os.makedirs(os.path.join(OUT_BASE, "chocolate"), exist_ok=True)
os.makedirs(os.path.join(OUT_BASE, "pomegranate"), exist_ok=True)

src_files = sorted(glob.glob(os.path.join(SRC_DIR, "ezgif-frame-*.jpg")))
num_src = len(src_files)
TOTAL_FRAMES = 120

print(f"Reprocessing {TOTAL_FRAMES} frames...")

for i in range(1, TOTAL_FRAMES + 1):
    src_idx = int(round((i - 1) / (TOTAL_FRAMES - 1) * (num_src - 1)))
    src_path = src_files[src_idx]
    
    with Image.open(src_path) as img:
        img_rgb = img.convert("RGB")
        
        # 1. Mango: clean original
        mango_path = os.path.join(OUT_BASE, "mango", f"{i}.webp")
        img_rgb.save(mango_path, "WEBP", quality=88)
        
        # Convert to numpy array for rich color transform
        arr = np.array(img_rgb, dtype=np.float32) # (H, W, 3)
        
        # Calculate luminance and orange-ness
        # R is high, G is med, B is low in mango frames
        r = arr[:, :, 0]
        g = arr[:, :, 1]
        b = arr[:, :, 2]
        
        # 2. Chocolate: Dutch Cocoa
        # Deep cocoa background: R: ~45, G: ~28, B: ~22
        # Bottle details: warm creamy brown
        choc_r = np.clip(r * 0.22 + g * 0.08 + 15, 0, 255)
        choc_g = np.clip(r * 0.12 + g * 0.10 + 10, 0, 255)
        choc_b = np.clip(r * 0.08 + g * 0.08 + b * 0.15 + 8, 0, 255)
        choc_arr = np.stack([choc_r, choc_g, choc_b], axis=-1).astype(np.uint8)
        choc_img = Image.fromarray(choc_arr)
        choc_path = os.path.join(OUT_BASE, "chocolate", f"{i}.webp")
        choc_img.save(choc_path, "WEBP", quality=88)
        
        # 3. Ruby Pomegranate: Deep ruby / crimson
        # Background: R: ~75, G: ~12, B: ~22
        pom_r = np.clip(r * 0.38 + g * 0.10 + 20, 0, 255)
        pom_g = np.clip(r * 0.04 + g * 0.06 + 5, 0, 255)
        pom_b = np.clip(r * 0.12 + b * 0.25 + 15, 0, 255)
        pom_arr = np.stack([pom_r, pom_g, pom_b], axis=-1).astype(np.uint8)
        pom_img = Image.fromarray(pom_arr)
        pom_path = os.path.join(OUT_BASE, "pomegranate", f"{i}.webp")
        pom_img.save(pom_path, "WEBP", quality=88)

print("Frames reprocessed successfully!")
