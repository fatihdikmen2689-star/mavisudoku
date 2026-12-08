exec(open('uret.py').read().split('# 1) Tanıtım')[0])
CSS2 = """
.sev{display:flex;align-items:center;gap:24px;width:100%;padding:11px 24px;margin-bottom:11px}
.sev .c{flex:none;width:220px;padding:11px 0;border-radius:20px;text-align:center;font-family:Nunito;font-weight:900;font-size:36px;color:#fff;box-shadow:0 6px 0 rgba(0,0,0,.18)}
.sev p{font-size:35px;font-weight:700}
.buyuk{font-family:Nunito;font-weight:900;color:#FFC24B;line-height:1;text-align:center;text-shadow:0 10px 0 rgba(0,0,0,.18)}
"""
CSS_ = CSS + CSS2
def yaz2(ad, slaytlar):
    n=len(slaytlar)
    govde=''.join(f'<section class="slayt">{UST}{sayfa(i+1,n)}{s}</section>' for i,s in enumerate(slaytlar))
    open(f'{ad}.html','w').write(f'<!doctype html><html lang="tr"><head><meta charset="utf-8"><style>{CSS_}</style></head><body>{govde}</body></html>')
# A) Slogan
yaz2('yeni1-slogan',[
 F+'<h1 style="font-size:112px">Kaydırmayı<br>bırak,<br><span class="v">çözmeye başla.</span></h1>'+G(44)+'<p class="alt">Günde 5 dakika, her gün yeni bir sudoku 🧩</p>'+G(40)+maskot('selam',300)+F+'<span class="pill url">mavisudoku.com</span>'+G(20)])
# B) Hangi seviye
sv=[('Mini 4×4','#5BC48A','Isınma turundayım 🐣'),('Mini 6×6','#3FB5A8','Yavaş yavaş açılıyorum 🌱'),('Kolay','#2F7BF5','Kahve yanında, keyifle ☕'),('Orta','#7A5CF0','Not almaya başladım ✏️'),('Zor','#F28C28','Şu an konuşmayın lütfen 🤫'),('Uzman','#E0565B','Silgim bitti, devam 💪'),('Usta','#C2367E','X-Wing benim işim 🦅'),('Ekstrem','#1B1F3B','Efsane modu açık 🔥')]
yaz2('yeni2-seviye',[
 '<h2 style="font-size:66px">Hangi seviye<br><span class="v">sudokucusun?</span> 🤔</h2>'+G(24)+''.join(f'<div class="kart sev"><span class="c" style="background:{r}">{a}</span><p>{t}</p></div>' for a,r,t in sv)+G(10)+'<p class="alt" style="font-size:36px">Seviyeni yorumlara yaz 👇</p>'])
# C) Biliyor muydun
bilgi=[
 ('<div class="buyuk" style="font-size:84px;letter-spacing:-1px">6.670.903.752.<br>021.072.936.960</div>','farklı dolu sudoku ızgarası var.','Her gün bir tane çözsen bile<br>bulmacalar asla bitmez 😅'),
 ('<div class="buyuk" style="font-size:300px">17</div>','tek çözümlü bir sudokunun<br>en az ipucu sayısı.','16 ipucuyla olamayacağı<br>2012\'de bilgisayarla kanıtlandı.'),
 ('<div class="buyuk" style="font-size:170px">Su-Doku</div>','Japonca "rakamlar tek olmalı"<br>sözünün kısaltması.','Ama bulmaca 1979\'da ABD\'de<br>"Number Place" adıyla doğdu.'),
 ('<div class="buyuk" style="font-size:300px">0</div>','işlem gerekir. Toplama, çıkarma yok!','Rakamlar sadece sembol; sudoku<br>harfle ya da renkle de oynanabilir.'),
]
yaz2('yeni3-biliyor',[
 F+maskot('dusunuyor',280)+G(30)+'<h1>Sudoku hakkında<br><span class="v">bilmediğin 4 şey</span> 🤯</h1>'+G(30)+'<p class="alt">3. madde herkesi şaşırtıyor</p>'+F+'<div class="kaydir" style="position:static;align-self:flex-end">Kaydır →</div>']+
 [F+b+G(40)+f'<h2 style="font-size:60px">{t}</h2>'+G(30)+f'<p class="alt">{a}</p>'+F+('<span class="pill url" style="font-size:44px">mavisudoku.com</span>'+G(10) if i==3 else '') for i,(b,t,a) in enumerate(bilgi)])
# D) Bulmaca
P='860050070000080001040900600700000500000694000003000004009002080100060000050010037'
yaz2('yeni4-bulmaca',[
 G(20)+'<h2>Bunu <span class="v">çözebilir</span> misin? 🤔</h2>'+G(26)+'<span class="pill etk">Orta seviye · ~10 dk</span>'+G(36)+tahta(P,820)+G(40)+'<p class="alt">Çözümü yarın hikâyede 👀<br>Süreni yorumlara yaz!</p>'])
