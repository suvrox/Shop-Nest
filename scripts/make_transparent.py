import os
from PIL import Image
from rembg import remove

images = [
    "product-samsung-s24.jpg",
    "product-boat-airdopes.jpg",
    "product-noise-watch.jpg",
    "product-hp-laptop.jpg",
    "product-nike-shoes.jpg",
    "product-philips-airfryer.jpg",
    "product-bella-perfume.jpg",
    "product-sony-headphones.jpg",
    "product-summer-dress.jpg",
    "product-prestige-cooktop.jpg",
    "product-safari-backpack.jpg",
    "product-gopro-hero12.jpg"
]

in_dir = "public/images"

for img_name in images:
    in_path = os.path.join(in_dir, img_name)
    base_name = os.path.splitext(img_name)[0]
    out_path = os.path.join(in_dir, f"{base_name}.png")
    
    if not os.path.exists(in_path):
        print(f"Skipping {in_path} - not found")
        continue

    print(f"Processing {img_name} -> {base_name}.png ...")
    inp = Image.open(in_path)
    
    # Remove background with rembg
    out = remove(inp)
    
    # Trim transparent borders to get actual bounding box of product
    bbox = out.getbbox()
    if bbox:
        cropped = out.crop(bbox)
        
        # Create square canvas with padding so product is perfectly centered
        w, h = cropped.size
        max_dim = max(w, h)
        padding = int(max_dim * 0.08) # 8% margin
        canvas_size = max_dim + 2 * padding
        
        square_img = Image.new("RGBA", (canvas_size, canvas_size), (0, 0, 0, 0))
        offset_x = (canvas_size - w) // 2
        offset_y = (canvas_size - h) // 2
        square_img.paste(cropped, (offset_x, offset_y), cropped)
        
        square_img.save(out_path, "PNG")
        print(f"Saved transparent square PNG: {out_path} ({canvas_size}x{canvas_size})")
    else:
        out.save(out_path, "PNG")
        print(f"Saved: {out_path}")

print("All transparent product images generated successfully!")
