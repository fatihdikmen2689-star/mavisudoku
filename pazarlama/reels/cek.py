import sys, json, subprocess, os
from playwright.sync_api import sync_playwright
ad = sys.argv[1]; FPS = 30
with sync_playwright() as p:
    b = p.chromium.launch(); s = b.new_page(viewport={'width': 1080, 'height': 1920})
    s.goto(f'file:///tmp/reels/{ad}.html'); s.wait_for_timeout(800)
    sure = s.evaluate('window.SURE'); json.dump(s.evaluate('window.OLAYLAR'), open(f'{ad}-olay.json', 'w'))
    gecici = f'{ad}-goruntu.tmp.mp4'
    ff = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', str(FPS), '-c:v', 'mjpeg', '-i', '-',
                           '-c:v', 'libx264', '-crf', '18', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', '-r', str(FPS), gecici], stdin=subprocess.PIPE)
    for f in range(int(sure * FPS)):
        s.evaluate(f'render({f / FPS})')
        ff.stdin.write(s.screenshot(type='jpeg', quality=92))
    ff.stdin.close(); ff.wait(); b.close()
    assert ff.returncode == 0
    os.rename(gecici, f'{ad}-goruntu.mp4')
subprocess.run(['python3', 'ses.py', f'{ad}-olay.json', str(sure), f'{ad}.wav'] + ([f'{ad}-anlatim.wav'] if os.path.exists(f'{ad}-anlatim.wav') else []), check=True)
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', f'{ad}-goruntu.mp4', '-i', f'{ad}.wav', '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', f'{ad}-sesli.tmp.mp4'], check=True)
os.rename(f'{ad}-sesli.tmp.mp4', f'{ad}-sesli.mp4'); print(ad, 'tamam')
