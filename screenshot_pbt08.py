import subprocess
from pathlib import Path
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parent
screenshots = root / 'screenshots'
screenshots.mkdir(exist_ok=True)

commands = [
    ('basics', ['node', 'basics.js']),
    ('product_manager', ['node', 'product_manager.js']),
    ('shopping_cart', ['node', 'shopping_cart.js']),
    ('analysis', ['node', 'analysis.js']),
]

results = []
for name, cmd in commands:
    proc = subprocess.run(cmd, cwd=root, capture_output=True, text=True, encoding='utf-8', errors='replace')
    output = (proc.stdout or '') + (proc.stderr or '')
    results.append((name, ' '.join(cmd), output[:2000]))

html_path = root / 'pbt08_output.html'
with html_path.open('w', encoding='utf-8') as f:
    f.write('<!DOCTYPE html>\n<html lang="vi">\n<head>\n')
    f.write('<meta charset="UTF-8">\n<title>PBT_08 Output Preview</title>\n')
    f.write('<style>body{font-family:Segoe UI,Arial,sans-serif;background:#f5f7fb;color:#111;margin:0;padding:20px;}')
    f.write('h1{font-size:1.6rem;margin-bottom:1rem;}h2{font-size:1.2rem;color:#2563eb;}pre{background:#0f172a;color:#e2e8f0;padding:16px;border-radius:12px;overflow:auto;max-height:500px;font-size:0.85rem;}')
    f.write('section{margin-bottom:24px;}</style>\n</head>\n<body>\n')
    f.write('<h1>PBT_08 Script Outputs</h1>\n')
    for name, cmd, output in results:
        f.write(f'<section>\n<h2>{name}</h2>\n<pre>{output.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")}</pre>\n</section>\n')
    f.write('</body>\n</html>')

with sync_playwright() as p:
    browser = p.chromium.launch()
    page = browser.new_page(viewport={'width': 1280, 'height': 900})
    page.goto(f'file:///{html_path.as_posix()}')
    page.screenshot(path=screenshots / 'pbt08_output_preview.png', full_page=True)
    browser.close()

print('Screenshot created:', screenshots / 'pbt08_output_preview.png')
