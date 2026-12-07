'use client';
/**
 * Google tek dokunuşla giriş (One Tap): sağ üstte "MaviSudoku oturumunu google.com ile açın · Fatih olarak devam et".
 * Yalnızca üye olmayanlara, Google ayarlıysa gösterilir. Kapatan kişiye Google kendi bekleme süresini uygular.
 * Oyun sırasında (oda, maç, son adım) gösterilmez.
 */
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

interface GoogleKimlik {
  accounts: { id: {
    initialize: (a: Record<string, unknown>) => void;
    prompt: () => void;
    cancel: () => void;
  } };
}
declare global { interface Window { google?: GoogleKimlik } }

const BETIK = 'https://accounts.google.com/gsi/client';
const GIZLI = [/^\/kayit\/google/, /^\/oda\//, /^\/mac\//, /^\/giris/, /^\/kayit/, /^\/sifre/];

function betikYukle(): Promise<void> {
  if (window.google?.accounts?.id) return Promise.resolve();
  return new Promise((tamam, hata) => {
    const var_ = document.querySelector<HTMLScriptElement>(`script[src="${BETIK}"]`);
    const s = var_ ?? Object.assign(document.createElement('script'), { src: BETIK, async: true, defer: true });
    s.addEventListener('load', () => tamam());
    s.addEventListener('error', () => hata(new Error('google')));
    if (!var_) document.head.appendChild(s);
  });
}

export function GoogleTekDokunus({ istemciId }: { istemciId: string }) {
  const yol = usePathname();
  const gizli = GIZLI.some((d) => d.test(yol ?? ''));
  useEffect(() => {
    if (gizli || !istemciId) return;
    let iptal = false;
    const t = setTimeout(async () => {
      try {
        const r = await fetch('/api/google/tek', { cache: 'no-store' });
        if (!r.ok || iptal) return;
        const { nonce } = (await r.json()) as { nonce: string };
        await betikYukle();
        if (iptal || !window.google) return;
        window.google.accounts.id.initialize({
          client_id: istemciId,
          nonce,
          context: 'signin',
          auto_select: false,
          cancel_on_tap_outside: true,
          itp_support: true,
          use_fedcm_for_prompt: true,
          callback: async ({ credential }: { credential: string }) => {
            const y = await fetch('/api/google/tek', {
              method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ credential }),
            });
            const v = (await y.json().catch(() => ({}))) as { git?: string | null; hata?: string };
            if (!y.ok) { window.location.href = '/giris?google=genel'; return; }
            if (v.git) window.location.href = v.git;
            else window.location.reload();
          },
        });
        window.google.accounts.id.prompt();
      } catch { /* Google'a ulaşılamadı: sessizce geç, normal giriş düğmeleri duruyor */ }
    }, 1200);
    return () => { iptal = true; clearTimeout(t); try { window.google?.accounts.id.cancel(); } catch { /* yok say */ } };
  }, [gizli, istemciId]);
  return null;
}
