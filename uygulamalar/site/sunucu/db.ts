/**
 * Veritabanı. DATABASE_URL varsa PostgreSQL (pg), yoksa geliştirme için bellekte PGlite.
 * Yeni sitenin tabloları "y_" önekiyle ayrıdır; eski sitenin tablolarına dokunulmaz.
 */
export type Deger = string | number | boolean | null | Date;

export interface Veritabani {
  sorgu<T = Record<string, unknown>>(metin: string, p?: Deger[]): Promise<T[]>;
}

const SEMA = `
CREATE TABLE IF NOT EXISTS y_oyuncu (
  id TEXT PRIMARY KEY,
  jeton_ozet TEXT NOT NULL,
  rumuz TEXT NOT NULL UNIQUE,
  google_sub TEXT UNIQUE,
  olusturma TIMESTAMPTZ NOT NULL DEFAULT now(),
  son_gorulme TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS y_sonuc (
  id BIGSERIAL PRIMARY KEY,
  oyuncu_id TEXT NOT NULL REFERENCES y_oyuncu(id) ON DELETE CASCADE,
  kimlik TEXT NOT NULL,
  seviye TEXT NOT NULL,
  gunluk BOOLEAN NOT NULL DEFAULT false,
  gun TEXT NOT NULL,
  sure INT NOT NULL,
  hata INT NOT NULL,
  ipucu INT NOT NULL,
  puan INT NOT NULL,
  olusturma TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (oyuncu_id, kimlik)
);
CREATE INDEX IF NOT EXISTS y_sonuc_kimlik ON y_sonuc (kimlik, puan DESC, sure);
CREATE INDEX IF NOT EXISTS y_sonuc_gun ON y_sonuc (gun);
CREATE TABLE IF NOT EXISTS y_oda (
  kod TEXT PRIMARY KEY,
  no INT NOT NULL,
  seviye TEXT NOT NULL,
  sahip TEXT NOT NULL REFERENCES y_oyuncu(id) ON DELETE CASCADE,
  baslangic TIMESTAMPTZ,
  olusturma TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS y_olay (
  gun TEXT NOT NULL,
  tur TEXT NOT NULL,
  anahtar TEXT NOT NULL DEFAULT '',
  sayi INT NOT NULL DEFAULT 0,
  PRIMARY KEY (gun, tur, anahtar)
);
CREATE TABLE IF NOT EXISTS y_olay_saat (
  gun TEXT NOT NULL,
  saat INT NOT NULL,
  tur TEXT NOT NULL,
  sayi INT NOT NULL DEFAULT 0,
  PRIMARY KEY (gun, saat, tur)
);
ALTER TABLE y_oda ADD COLUMN IF NOT EXISTS kapasite INT NOT NULL DEFAULT 8;
CREATE TABLE IF NOT EXISTS y_oda_uye (
  kod TEXT NOT NULL REFERENCES y_oda(kod) ON DELETE CASCADE,
  oyuncu_id TEXT NOT NULL REFERENCES y_oyuncu(id) ON DELETE CASCADE,
  dolu INT NOT NULL DEFAULT 0,
  hata INT NOT NULL DEFAULT 0,
  bitis TIMESTAMPTZ,
  sure INT,
  puan INT,
  son_gorulme TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (kod, oyuncu_id)
);
`;

// Tek bağlantı: Next.js sunucusunun bütün parçaları aynı havuzu kullanır
const g = globalThis as unknown as { __msVt?: Promise<Veritabani> | null };

const ESKI_TABLOLAR = ['arkadaslar', 'ayarlar', 'bildirim_abonelikleri', 'bulmacalar', 'cevrimici', 'engeller', 'eslesme_kuyrugu', 'giris_denemeleri', 'google_bekleyen', 'gunluk', 'gunluk_ziyaretci', 'hata_kayitlari', 'kullanicilar', 'mac_ilerleme', 'maclar', 'misafirler', 'oda_oyunculari', 'odalar', 'olaylar', 'oturumlar', 'oyunlar', 'sema_surumu', 'sifre_sifirlama', 'yonetim_kayitlari', 'yorumlar'];

async function ac(): Promise<Veritabani> {
  let vt: Veritabani;
  if (process.env.DATABASE_URL) {
    const { default: pg } = await import('pg');
    const havuz = new pg.Pool({
      connectionString: process.env.DATABASE_URL,
      max: 5,
      ssl: /sslmode=require|supabase|neon/.test(process.env.DATABASE_URL) ? { rejectUnauthorized: false } : undefined,
    });
    vt = { async sorgu<T>(m: string, p: Deger[] = []) { return (await havuz.query(m, p)).rows as T[]; } };
  } else {
    const { PGlite } = await import('@electric-sql/pglite');
    const db = new PGlite();
    vt = { async sorgu<T>(m: string, p: Deger[] = []) { return (await db.query<T>(m, p)).rows; } };
  }
  for (const komut of SEMA.split(';').map((x) => x.trim()).filter(Boolean)) await vt.sorgu(komut);
  // Saklama süreleri (gizlilik metniyle aynı): 2 yıl kullanılmayan oyuncular, 7 günden eski odalar
  try {
    await vt.sorgu("DELETE FROM y_oyuncu WHERE son_gorulme < now() - interval '2 years'");
    await vt.sorgu("DELETE FROM y_oda WHERE olusturma < now() - interval '7 days'");
  } catch { /* temizlik başarısızsa açılışı engellemesin */ }
  // Bir kerelik: eski sitenin tablolarını sil (sahibi onayladı, 12.12.2026). Yalnızca ortam değişkeniyle çalışır.
  if (process.env.ESKI_TABLOLARI_SIL === 'onaylandi') {
    try {
      await vt.sorgu(`DROP TABLE IF EXISTS ${ESKI_TABLOLAR.join(', ')} CASCADE`);
      const kalan = await vt.sorgu<{ s: string }>(`SELECT count(*)::text AS s FROM information_schema.tables WHERE table_schema = 'public' AND table_name IN (${ESKI_TABLOLAR.map((t) => `'${t}'`).join(', ')})`);
      console.log(`[eski-tablolar] silindi, kalan: ${kalan[0]?.s}`);
    } catch (e) { console.error('[eski-tablolar] silinemedi', e); }
  }
  return vt;
}

export function veritabani(): Promise<Veritabani> {
  if (!g.__msVt) g.__msVt = ac().catch((e) => { g.__msVt = null; throw e; });
  return g.__msVt;
}
