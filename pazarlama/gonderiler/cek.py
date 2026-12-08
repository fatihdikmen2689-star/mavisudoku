import glob
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(); s=b.new_page(viewport={'width':1080,'height':1350})
    for f in sorted(glob.glob('yeni*.html')):
        s.goto('file:///tmp/postlar/'+f); s.wait_for_timeout(600)
        for i,el in enumerate(s.query_selector_all('.slayt')):
            el.screenshot(path=f"{f[:-5]}-{i+1}.png")
    b.close()
