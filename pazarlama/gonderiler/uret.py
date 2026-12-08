import json
MASKOT = json.loads(open('veri.js').read().split('window.MASKOT=',1)[1].split(';window.BULMACA')[0].rstrip(';'))
def maskot(hal, b):
    s = MASKOT[hal]; s = s.replace('width="300"', f'width="{b}"').replace('height="330"', f'height="{int(b*1.1)}"')
    import re; s = re.sub(r'width="\d+" height="\d+"', f'width="{b}" height="{int(b*1.1)}"', s, 1)
    return s
CSS = """
@font-face{font-family:Inter;src:url(Inter-Medium.ttf);font-weight:500}@font-face{font-family:Inter;src:url(Inter-Bold.ttf);font-weight:700}
@font-face{font-family:Nunito;src:url(Nunito-900.ttf);font-weight:900}@font-face{font-family:Nunito;src:url(Nunito-600.ttf);font-weight:600}
*{box-sizing:border-box;margin:0;padding:0}body{background:#000;font-family:Inter,'Noto Color Emoji',sans-serif;color:#fff}
.slayt{width:1080px;height:1350px;position:relative;overflow:hidden;background:radial-gradient(120% 75% at 25% 8%,#2A5EA8 0%,#14386B 40%,#0B2545 78%);display:flex;flex-direction:column;align-items:center;padding:90px 80px}
.slayt::before{content:'';position:absolute;inset:-200px;background-image:linear-gradient(rgba(255,255,255,.045) 2px,transparent 2px),linear-gradient(90deg,rgba(255,255,255,.045) 2px,transparent 2px);background-size:120px 120px;transform:rotate(-8deg)}
.slayt>*{position:relative}
.ust{display:flex;align-items:center;gap:16px;font-family:Nunito;font-weight:900;font-size:46px;align-self:flex-start}.ust img{width:64px;height:64px}.ust b{color:#8DBBFF}
.sayfa{position:absolute;top:96px;right:84px;font-size:28px;color:#9DB7DC;font-weight:700}
h1{font-family:Nunito,'Noto Color Emoji';font-weight:900;font-size:104px;line-height:1.04;text-align:center;letter-spacing:-1px;text-shadow:0 6px 24px rgba(0,0,0,.25)}
h2{font-family:Nunito,'Noto Color Emoji';font-weight:900;font-size:80px;line-height:1.06;text-align:center;letter-spacing:-1px}
.v{color:#FFC24B}.alt{font-size:40px;color:#CFE0FA;text-align:center;line-height:1.35;font-weight:500}
.pill{display:inline-flex;align-items:center;gap:12px;padding:22px 48px;border-radius:999px;font-weight:700;font-size:46px}
.url{background:#F28C28;color:#2B1400;box-shadow:0 10px 0 #B85F0E;font-size:56px}
.etk{background:rgba(255,255,255,.14);font-size:34px;padding:14px 32px}
.kart{background:rgba(255,255,255,.1);border:2px solid rgba(255,255,255,.14);border-radius:36px}
.oz{display:flex;align-items:center;gap:30px;padding:30px 40px;font-size:42px;font-weight:700;width:100%}.oz .e{font-size:60px;width:80px;text-align:center}.oz small{display:block;font-size:30px;font-weight:500;color:#B9CCEA;margin-top:6px}
.kaydir{position:absolute;bottom:70px;right:84px;font-size:32px;color:#CFE0FA;font-weight:700}
.tahta{display:grid;grid-template-columns:repeat(9,1fr);background:#fff;border-radius:26px;overflow:hidden;box-shadow:0 30px 80px rgba(0,0,0,.35);border:6px solid #0B2545}
.tahta div{aspect-ratio:1;display:flex;align-items:center;justify-content:center;font-weight:700;color:#0B2545;border-right:1px solid #C9D6EA;border-bottom:1px solid #C9D6EA}
.tahta div.sb{border-right:5px solid #0B2545}.tahta div.ab{border-bottom:5px solid #0B2545}.tahta div.s9{border-right:0}.tahta div.a9{border-bottom:0}
.tahta div.h{background:#DCEAFF}.tahta div.hh{background:#FFE3B8}.tahta div.hd{background:#FFC24B}
.no{font-family:Nunito;font-weight:900;font-size:260px;line-height:1;color:#FFC24B;text-shadow:0 12px 0 rgba(0,0,0,.18)}
.adim{display:flex;gap:28px;align-items:flex-start;padding:30px 36px;width:100%}.adim b{flex:none;width:72px;height:72px;border-radius:50%;background:#2F7BF5;display:flex;align-items:center;justify-content:center;font-size:40px}.adim p{font-size:40px;line-height:1.35;font-weight:500}
"""
def tahta(b, boyut, vurgu=lambda i: ''):
    fs = boyut/9*0.55; h=[]
    for i,v in enumerate(b):
        r,k=divmod(i,9); c=[vurgu(i)]
        if k in(2,5):c.append('sb')
        if r in(2,5):c.append('ab')
        if k==8:c.append('s9')
        if r==8:c.append('a9')
        h.append(f'<div class="{" ".join(c)}" style="font-size:{fs:.0f}px">{"" if v=="0" else v}</div>')
    return f'<div class="tahta" style="width:{boyut}px">{"".join(h)}</div>'
UST = '<div class="ust"><img src="logo.png"><span>Mavi<b>Sudoku</b></span></div>'
def sayfa(i,n): return f'<div class="sayfa">{i}/{n}</div>' if n>1 else ''
def yaz(ad, slaytlar):
    n=len(slaytlar)
    govde=''.join(f'<section class="slayt">{UST}{sayfa(i+1,n)}{s}</section>' for i,s in enumerate(slaytlar))
    open(f'{ad}.html','w').write(f'<!doctype html><html lang="tr"><head><meta charset="utf-8"><style>{CSS}</style></head><body>{govde}</body></html>')
G=lambda px:f'<div style="height:{px}px;flex:none"></div>'
F='<div style="flex:1"></div>'
# 1) Tanıtım
yaz('post1-tanitim',[
 F+'<h1>Sudoku artık<br><span class="v">daha eğlenceli</span> 🧩</h1>'+G(40)+'<p class="alt">Her gün yeni bulmaca, sıralama<br>ve arkadaşlarla canlı yarış</p>'+G(30)+maskot('selam',300)+F+'<span class="pill url">mavisudoku.com</span>'+G(30)+'<div class="kaydir" style="position:static;align-self:flex-end">Kaydır →</div>',
 G(50)+'<h2>Neler var?</h2>'+G(50)+''.join(f'<div class="kart oz" style="margin-bottom:22px"><span class="e">{e}</span><div>{t}<small>{a}</small></div></div>' for e,t,a in [
   ('☀️','Günün sudokusu','Herkes aynı bulmacayı çözer, süren sıralamaya yazılır'),
   ('🧠','8 seviye','Mini 4×4\'ten Ekstreme, her bulmacanın tek çözümü var'),
   ('⚔️','Arkadaşlarla canlı yarış','Oda kur, linki paylaş, ilk bitiren kazanır'),
   ('💡','Yol gösteren ipucu','Cevabı değil, yöntemi gösterir'),
   ('🖨️','Yazdırılabilir sudoku','Çocuklar için cevap anahtarlı PDF')]),
 F+maskot('kutlama',320)+G(30)+'<h1>Ücretsiz,<br><span class="v">üyelik gerekmez</span></h1>'+G(50)+'<span class="pill url">mavisudoku.com</span>'+G(36)+'<p class="alt">Profildeki linke dokun, hemen oyna 👆</p>'+F,
])
# 2) Bunu çözebilir misin
P='860050070000080001040900600700000500000694000003000004009002080100060000050010037'
yaz('post2-bulmaca',[
 G(20)+'<h2>Bunu <span class="v">çözebilir</span> misin? 🤔</h2>'+G(26)+'<span class="pill etk">Orta seviye · ~10 dk</span>'+G(36)+tahta(P,820)+G(40)+'<p class="alt">Çözümü yarın hikâyede 👀<br>Süreni yorumlara yaz!</p>',
])
# 3) Nasıl oynanır
satir4=lambda i:'h' if i//9==4 or i%9==4 or (3<=i//9<=5 and 3<=i%9<=5) else ''
yaz('post3-nasil',[
 F+maskot('dusunuyor',280)+G(30)+'<h1>Sudoku<br><span class="v">nasıl oynanır?</span></h1>'+G(36)+'<p class="alt">4 adımda öğren, bugün ilk bulmacanı bitir</p>'+F+'<div class="kaydir" style="position:static;align-self:flex-end">Kaydır →</div>',
 G(30)+'<h2>Tek kural</h2>'+G(24)+'<p class="alt">Her <b>satır</b>, her <b>sütun</b> ve her <b>3×3 kutu</b><br>1\'den 9\'a rakamları <span class="v">birer kez</span> içerir.</p>'+G(40)+tahta('5'*0+'0'*81,700,satir4)+G(30)+'<p class="alt" style="font-size:32px">Matematik yok, sadece mantık!</p>',
 G(30)+'<h2>Tarama ile başla 🔍</h2>'+G(40)+''.join(f'<div class="kart adim" style="margin-bottom:24px"><b>{i}</b><p>{t}</p></div>' for i,t in [(1,'Bir rakam seç, örneğin <span class="v">5</span>.'),(2,'Izgaradaki 5\'lerin satır ve sütunlarını zihninde çiz.'),(3,'Bir kutuda 5 için tek boş hücre kaldıysa, 5 oraya gelir!'),(4,'Rakamları 1\'den 9\'a sırayla tara, hiçbirini atlama.')]),
 F+'<h2>Emin değilsen<br><span class="v">not al</span> ✏️</h2>'+G(30)+'<p class="alt">Bir hücreye gelebilecek rakamları küçük not olarak yaz.<br>Takılırsan ipucu sana <b>yolu</b> gösterir.</p>'+G(40)+maskot('kutlama',260)+G(20)+'<span class="pill url">mavisudoku.com</span>'+F,
])
# 4) 5 ipucu
ip=[('En dolu satırdan başla','Az boşluk, az ihtimal demek.'),('Rakamları sırayla tara','1\'den 9\'a gidersen hiçbirini atlamazsın.'),('Emin değilsen yazma, not al','Tahmin, hata hakkını boşa harcar.'),('Her yerleşimden sonra çevresine bak','Bir rakam çoğu zaman bir sonrakini açar.'),('Takılınca bakış yönünü değiştir','Satırdan sütuna, hücreden rakama geç.')]
yaz('post4-ipucu',[
 F+'<h1>Sudokuda daha<br>hızlı çözmenin<br><span class="v">5 sırrı</span> ⏱️</h1>'+G(40)+maskot('selam',280)+F+'<p class="alt" style="font-size:32px">Kaydet, sonra lazım olur 🔖</p>'+G(10)+'<div class="kaydir" style="position:static;align-self:flex-end">Kaydır →</div>',
]+[F+f'<div class="no">{i+1}</div>'+G(30)+f'<h2>{t}</h2>'+G(36)+f'<p class="alt">{a}</p>'+G(40)+maskot(['mutlu','selam','dusunuyor','mutlu','kutlama'][i],200)+F+('<span class="pill url" style="font-size:44px">mavisudoku.com</span>'+G(10) if i==4 else '') for i,(t,a) in enumerate(ip)])
