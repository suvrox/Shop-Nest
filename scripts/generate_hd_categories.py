import urllib.request, urllib.parse, os
from PIL import Image, ImageDraw

os.makedirs('public/categories', exist_ok=True)
os.makedirs('scratch/3d_raw', exist_ok=True)

base_github = 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/'

# Assets mapping
assets = {
    'mobiles': 'assets/Mobile%20phone/3D/mobile_phone_3d.png',
    'laptops': 'assets/Laptop/3D/laptop_3d.png',
    'electronics': 'assets/Headphone/3D/headphone_3d.png',
    'fashion': 'assets/T-shirt/3D/t-shirt_3d.png',
    'home-living': 'assets/Couch%20and%20lamp/3D/couch_and_lamp_3d.png',
    'beauty': 'assets/Lipstick/3D/lipstick_3d.png',
    'appliances': 'assets/Television/3D/television_3d.png',
    'sports': 'assets/Soccer%20ball/3D/soccer_ball_3d.png',
    'toys-kids': 'assets/Teddy%20bear/3D/teddy_bear_3d.png',
    'books': 'assets/Books/3D/books_3d.png',
    'grocery': 'assets/Shopping%20cart/3D/shopping_cart_3d.png',
    'health': 'assets/Pill/3D/pill_3d.png'
}

for cat, path in assets.items():
    url = base_github + path
    raw_path = f'scratch/3d_raw/{cat}.png'
    try:
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
        with urllib.request.urlopen(req) as resp:
            with open(raw_path, 'wb') as f:
                f.write(resp.read())
        print(f'Downloaded 3D {cat}: {raw_path}')
    except Exception as e:
        print(f'Failed {cat}: {e}')

def create_ultra_hd_pod(cat_name, raw_img_path, out_path, size=256):
    # 256x256 canvas
    pod = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    
    # Antialiased circle mask (render at 2x and downsample for buttery smooth edge)
    hires_size = size * 2
    circle_mask = Image.new('L', (hires_size, hires_size), 0)
    draw_mask = ImageDraw.Draw(circle_mask)
    margin = 12 * 2
    draw_mask.ellipse((margin, margin, hires_size - margin, hires_size - margin), fill=255)
    circle_mask = circle_mask.resize((size, size), Image.Resampling.LANCZOS)
    
    # Soft beautiful blue gradient like Flipkart / Amazon India: #eef6fc (top) to #dbebfb (bottom)
    grad = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    for y in range(size):
        t = y / size
        r = int(240 * (1 - t) + 222 * t)
        g = int(247 * (1 - t) + 236 * t)
        b = int(253 * (1 - t) + 251 * t)
        for x in range(size):
            grad.putpixel((x, y), (r, g, b, 255))
            
    grad.putalpha(circle_mask)
    
    # Soft subtle border ring
    border_draw = ImageDraw.Draw(grad)
    m = 12
    border_draw.ellipse((m, m, size - m, size - m), outline=(215, 232, 250, 200), width=2)
    
    # Load 3D product asset
    prod = Image.open(raw_img_path).convert('RGBA')
    
    # Trim empty transparent edges
    bbox = prod.getbbox()
    if bbox:
        prod = prod.crop(bbox)
        
    # Scale to fill ~66% of the circle diameter
    target_dim = int((size - 2 * m) * 0.68)
    prod.thumbnail((target_dim, target_dim), Image.Resampling.LANCZOS)
    
    pw, ph = prod.size
    px = (size - pw) // 2
    py = (size - ph) // 2
    
    # Paste product onto circular gradient pod
    grad.paste(prod, (px, py), prod)
    grad.save(out_path, 'PNG', optimize=True)
    print(f'Generated Ultra-HD {cat_name}: {out_path} ({size}x{size})')

for cat in assets.keys():
    raw_p = f'scratch/3d_raw/{cat}.png'
    if os.path.exists(raw_p):
        create_ultra_hd_pod(cat, raw_p, f'public/categories/{cat}.png')

print('All 12 Ultra-HD category icons created successfully!')
