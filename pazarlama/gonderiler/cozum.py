exec(open('uret.py').read().split('# 1) Tanıtım')[0])
P='860050070000080001040900600700000500000694000003000004009002080100060000050010037'
C='862451379937286451541973628794138562285694713613725894379542186128367945456819237'
fs=820/9*0.55
h=''
for i,(p,c) in enumerate(zip(P,C)):
    r,k=divmod(i,9); cl=[]
    if k in(2,5):cl.append('sb')
    if r in(2,5):cl.append('ab')
    if k==8:cl.append('s9')
    if r==8:cl.append('a9')
    renk='#0B2545' if p!='0' else '#2F7BF5'
    h+=f'<div class="{" ".join(cl)}" style="font-size:{fs:.0f}px;color:{renk}">{c}</div>'
govde=f'<section class="slayt" style="height:1920px;padding-top:160px">{UST}<div style="height:120px"></div><h2>Çözüm burada! ✅</h2><div style="height:20px"></div><p class="alt">Dünkü "Bunu çözebilir misin?" bulmacası</p><div style="height:50px"></div><div class="tahta" style="width:860px;flex:none">{h}</div><div style="height:60px"></div><p class="alt">Sen kaç dakikada çözdün? 👇</p><div style="flex:1"></div>{maskot("kutlama",260)}<div style="height:40px"></div><span class="pill url">mavisudoku.com</span><div style="height:120px"></div></section>'
open('cozum.html','w').write(f'<!doctype html><html lang="tr"><head><meta charset="utf-8"><style>{CSS}</style></head><body>{govde}</body></html>')
