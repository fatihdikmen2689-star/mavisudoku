/**
 * Ödüllü reklam (web): Google Ad Manager'ın "rewarded ads for web" biçimi (GPT).
 * NEXT_PUBLIC_ODULLU_REKLAM boşsa özellik tamamen kapalıdır: hata sınırı ve reklamla hak kazanma görünmez.
 * Değer "test" ise gerçek reklam yerine 3 sn'lik deneme penceresi açılır (geliştirme ve deneme için).
 * Aksi hâlde Ad Manager ödüllü reklam biriminin yolu girilir, ör. /12345678/mavisudoku_odullu
 */
export const ODULLU_BIRIM = (process.env.NEXT_PUBLIC_ODULLU_REKLAM ?? '').trim();
export const odulluAcik = () => !!ODULLU_BIRIM;

/** Temel sınırlar ve reklamla eklenebilecek en fazla hak (bulmaca başına) */
export const HATA_SINIRI = 3;
export const EK_HAK_SINIRI = 2;

type Gt = {
  cmd: (() => void)[];
  defineOutOfPageSlot: (birim: string, bicim: unknown) => { addService: (s: unknown) => unknown } | null;
  enums: { OutOfPageFormat: { REWARDED: unknown } };
  pubads: () => { addEventListener: (ad: string, fn: (e: any) => void) => void; removeEventListener?: (ad: string, fn: (e: any) => void) => void; setPrivacySettings: (a: object) => void };
  enableServices: () => void; display: (s: unknown) => void; destroySlots: (s: unknown[]) => void;
};
declare global { interface Window { googletag?: Gt } }

let yuklendi: Promise<void> | null = null;
function gptYukle(): Promise<void> {
  if (yuklendi) return yuklendi;
  yuklendi = new Promise((tamam, hata) => {
    window.googletag = window.googletag ?? ({ cmd: [] } as unknown as Gt);
    const s = document.createElement('script');
    s.src = 'https://securepubads.g.doubleclick.net/tag/js/gpt.js';
    s.async = true; s.onload = () => tamam(); s.onerror = () => { yuklendi = null; hata(new Error('gpt')); };
    document.head.appendChild(s);
  });
  return yuklendi;
}

/** Deneme modu: sayfaya küçük bir "reklam" penceresi koyar, 3 sn sonra ödül verir */
function denemeReklami(): Promise<'odul' | 'kapatildi' | 'yok'> {
  return new Promise((tamam) => {
    const k = document.createElement('div');
    k.className = 'deneme-reklam';
    k.innerHTML = '<div><strong>Deneme reklamı</strong><span>Gerçek reklam burada gösterilir.</span><b>3</b><button type="button">Kapat</button></div>';
    document.body.appendChild(k);
    let n = 3;
    const sayac = k.querySelector('b')!;
    const t = setInterval(() => { n--; sayac.textContent = String(n); if (n <= 0) { clearInterval(t); k.remove(); tamam('odul'); } }, 1000);
    k.querySelector('button')!.addEventListener('click', () => { clearInterval(t); k.remove(); tamam('kapatildi'); });
  });
}

/**
 * Ödüllü reklamı gösterir. Sonuç: 'odul' (sonuna kadar izlendi), 'kapatildi' (yarıda kapandı), 'yok' (reklam gelmedi).
 * Kişiselleştirilmiş reklama izin verilmediyse kişiselleştirilmemiş reklam istenir.
 */
export async function odulluReklamGoster(): Promise<'odul' | 'kapatildi' | 'yok'> {
  if (!ODULLU_BIRIM) return 'yok';
  if (ODULLU_BIRIM === 'test') return denemeReklami();
  try { await gptYukle(); } catch { return 'yok'; }
  const gt = window.googletag!;
  return new Promise((tamam) => {
    let odul = false, bitti = false;
    const bitir = (s: 'odul' | 'kapatildi' | 'yok') => { if (!bitti) { bitti = true; clearTimeout(zaman); tamam(s); } };
    const zaman = setTimeout(() => bitir('yok'), 12_000);
    gt.cmd.push(() => {
      const slot = gt.defineOutOfPageSlot(ODULLU_BIRIM, gt.enums.OutOfPageFormat.REWARDED);
      if (!slot) { bitir('yok'); return; } // sayfa ödüllü reklamı desteklemiyor
      slot.addService(gt.pubads());
      const izin = /(?:^|; )ms_cerez=tumu/.test(document.cookie);
      gt.pubads().setPrivacySettings({ nonPersonalizedAds: !izin });
      gt.pubads().addEventListener('rewardedSlotReady', (e) => { if (e.slot === slot) { clearTimeout(zaman); e.makeRewardedVisible(); } });
      gt.pubads().addEventListener('rewardedSlotGranted', (e) => { if (e.slot === slot) odul = true; });
      gt.pubads().addEventListener('rewardedSlotClosed', (e) => { if (e.slot === slot) { gt.destroySlots([slot]); bitir(odul ? 'odul' : 'kapatildi'); } });
      gt.pubads().addEventListener('slotRenderEnded', (e) => { if (e.slot === slot && e.isEmpty) { gt.destroySlots([slot]); bitir('yok'); } });
      gt.enableServices();
      gt.display(slot);
    });
  });
}
