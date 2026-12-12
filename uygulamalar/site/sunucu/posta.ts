/**
 * E-posta gönderimi. Railway Hobby planında SMTP kapalı olduğu için öncelik HTTP tabanlı Resend API'dir.
 * RESEND_API_KEY varsa Resend kullanılır (gönderen: POSTA_GONDEREN, varsayılan iletisim@mavisudoku.com; alan adı Resend'de doğrulanmış olmalı).
 * Yoksa SMTP_SIFRE ile Hostinger SMTP denenir (Railway Pro planında çalışır). İkisi de yoksa gönderilmez, sunucu kaydına uyarı yazılır.
 */
import nodemailer, { type Transporter } from 'nodemailer';

let tasiyici: Transporter | null = null;
const GONDEREN = () => process.env.POSTA_GONDEREN || process.env.SMTP_KULLANICI || 'iletisim@mavisudoku.com';

export async function postaGonder(alici: string, konu: string, metin: string): Promise<boolean> {
  const anahtar = process.env.RESEND_API_KEY;
  if (anahtar) {
    try {
      const r = await fetch('https://api.resend.com/emails', {
        method: 'POST', headers: { Authorization: `Bearer ${anahtar}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ from: `MaviSudoku <${GONDEREN()}>`, to: [alici], subject: konu, text: metin }),
        signal: AbortSignal.timeout(10_000),
      });
      if (!r.ok) { console.error('[posta] Resend', r.status, (await r.text()).slice(0, 200)); return false; }
      return true;
    } catch (e) { console.error('[posta] Resend gönderilemedi', e instanceof Error ? e.message : e); return false; }
  }
  const sifre = process.env.SMTP_SIFRE;
  if (!sifre) { console.warn('[posta] RESEND_API_KEY ya da SMTP_SIFRE tanımlı değil, e-posta gönderilmedi'); return false; }
  tasiyici ??= nodemailer.createTransport({
    host: process.env.SMTP_SUNUCU || 'smtp.hostinger.com', port: 465, secure: true,
    auth: { user: process.env.SMTP_KULLANICI || 'iletisim@mavisudoku.com', pass: sifre },
    connectionTimeout: 8_000, greetingTimeout: 8_000, socketTimeout: 10_000,
  });
  try {
    await tasiyici.sendMail({ from: `MaviSudoku <${GONDEREN()}>`, to: alici, subject: konu, text: metin });
    return true;
  } catch (e) {
    console.error('[posta] SMTP gönderilemedi', e instanceof Error ? e.message : e);
    return false;
  }
}
