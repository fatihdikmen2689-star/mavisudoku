import sys, asyncio
from playwright.sync_api import sync_playwright
ad, zamanlar = sys.argv[1], [float(x) for x in sys.argv[2].split(',')]
with sync_playwright() as p:
    b = p.chromium.launch(); s = b.new_page(viewport={'width':1080,'height':1920})
    s.goto(f'file:///tmp/reels/{ad}.html'); s.wait_for_timeout(500)
    for z in zamanlar:
        s.evaluate(f'render({z})'); s.screenshot(path=f'/tmp/reels/onizle-{ad}-{z}.jpg', type='jpeg', quality=80)
    b.close()
