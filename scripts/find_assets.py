import urllib.request, json

url = 'https://api.github.com/repos/microsoft/fluentui-emoji/git/trees/main?recursive=1'
req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
try:
    with urllib.request.urlopen(req) as resp:
        tree = json.loads(resp.read().decode('utf-8'))
        paths = [item['path'] for item in tree.get('tree', []) if item['path'].endswith('_3d.png')]
        print(f'Total 3D PNG assets found: {len(paths)}')
        
        keywords = ['shirt', 'cloth', 'dress', 'couch', 'sofa', 'chair', 'wash', 'appliance', 'basket', 'cart', 'grocery', 'phone', 'laptop', 'headphone', 'lipstick', 'pill', 'ball', 'bear', 'book']
        for kw in keywords:
            matches = [p for p in paths if kw in p.lower()]
            print(f'Matches for "{kw}": {[p for p in matches[:4]]}')
except Exception as e:
    print('Error:', e)
