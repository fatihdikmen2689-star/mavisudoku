/**
 * E-posta gönderimi (Hostinger SMTP). SMTP_SIFRE tanımlı değilse gönderilmez, yalnızca sunucu kaydına uyarı yazılır.
 * Ortam değişkenleri: SMTP_SIFRE (zorunlu), SMTP_KULLANICI (varsayılan iletisim@mavisudoku.com), SMTP_SUNUCU (smtp.hostinger.com).
 */
import nodemailer, { type Transporter } from 'nodemailer';

let tasiyici: Transporter | null = null;

export async function postaGonder(alici: string, konu: string, metin: string): Promise<boolean> {
  const sifre = process.env.SMTP_SIFRE;
  const kullanici = process.env.SMTP_KULLANICI || 'iletisim@mavisudoku.com';
  if (!sifre) { console.warn('[posta] SMTP_SIFRE tanımlı değil, e-posta gönderilmedi'); return false; }
  tasiyici ??= nodemailer.createTransport({ host: process.env.SMTP_SUNUCU || 'smtp.hostinger.com', port: 465, secure: true, auth: { user: kullanici, pass: sifre } });
  try {
    await tasiyici.sendMail({ from: `MaviSudoku <${kullanici}>`, to: alici, subject: konu, text: metin });
    return true;
  } catch (e) {
    console.error('[posta] gönderilemedi', e instanceof Error ? e.message : e);
    return false;
  }
}
