import os
import glob
from PIL import Image

OUT_BASE = r"public\images"
TOTAL_FRAMES = 120
QUALITY = 90

# Each flavor is built from its OWN genuine source sequence.
FLAVORS = {
    "chocolate": r"Chocolate_product_assembly_anima_3accfaf4-ezgif-split",
    "pomegranate": r"Pomegranate_juice_bottle_assembly_172fc9b9-ezgif-split",
}


def build_flavor(flavor: str, src_dir: str) -> None:
    src_files = sorted(glob.glob(os.path.join(src_dir, "ezgif-frame-*.jpg")))
    num_src = len(src_files)
    if num_src == 0:
        raise SystemExit(f"No source frames found for {flavor} in {src_dir}")

    out_dir = os.path.join(OUT_BASE, flavor)
    os.makedirs(out_dir, exist_ok=True)

    print(f"[{flavor}] Sampling {TOTAL_FRAMES} frames from {num_src} source frames...")

    for i in range(1, TOTAL_FRAMES + 1):
        src_idx = int(round((i - 1) / (TOTAL_FRAMES - 1) * (num_src - 1)))
        src_path = src_files[src_idx]

        with Image.open(src_path) as img:
            img_rgb = img.convert("RGB")
            out_path = os.path.join(out_dir, f"{i}.webp")
            img_rgb.save(out_path, "WEBP", quality=QUALITY)

    print(f"[{flavor}] Done -> {out_dir}")


if __name__ == "__main__":
    for flavor, src in FLAVORS.items():
        build_flavor(flavor, src)
    print("All flavor sequences rebuilt from their own source images.")
