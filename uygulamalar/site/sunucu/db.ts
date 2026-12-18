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
ALTER TABLE y_oyuncu ADD COLUMN IF NOT EXISTS eposta TEXT UNIQUE;
ALTER TABLE y_oyuncu ADD COLUMN IF NOT EXISTS sifre_ozet TEXT;
ALTER TABLE y_oyuncu ADD COLUMN IF NOT EXISTS renk TEXT;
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
ALTER TABLE y_oda_uye ADD COLUMN IF NOT EXISTS ayrildi TIMESTAMPTZ;
ALTER TABLE y_oda ADD COLUMN IF NOT EXISTS sonraki TEXT;
ALTER TABLE y_oda ADD COLUMN IF NOT EXISTS eslesme BOOLEAN NOT NULL DEFAULT false;
ALTER TABLE y_oda_uye ADD COLUMN IF NOT EXISTS katilma TIMESTAMPTZ NOT NULL DEFAULT now();
ALTER TABLE y_oda_uye ADD COLUMN IF NOT EXISTS tepki TEXT;
ALTER TABLE y_oda_uye ADD COLUMN IF NOT EXISTS tepki_zaman TIMESTAMPTZ;
-- Oyun sırası: izleme için oyuncunun güncel tahtası ve kullandığı ipucu, oyunun kapandığı an, yarıda bırakılan oyunun kısmi puanı
ALTER TABLE y_oda_uye ADD COLUMN IF NOT EXISTS tahta TEXT;
ALTER TABLE y_oda_uye ADD COLUMN IF NOT EXISTS ipucu INT NOT NULL DEFAULT 0;
ALTER TABLE y_oda ADD COLUMN IF NOT EXISTS kapanis TIMESTAMPTZ;
ALTER TABLE y_sonuc ADD COLUMN IF NOT EXISTS yarim BOOLEAN NOT NULL DEFAULT false;
-- Dışarıdan izleme: kurucu açar (başta kapalı), oyunculardan biri istemezse maç kimseye gösterilmez, izleyenler sayılır
ALTER TABLE y_oda ADD COLUMN IF NOT EXISTS izlenebilir BOOLEAN NOT NULL DEFAULT false;
ALTER TABLE y_oda_uye ADD COLUMN IF NOT EXISTS izlenmesin BOOLEAN NOT NULL DEFAULT false;
-- Oyuncu bu odada sohbeti kapattı, diğerleri bunu görür
ALTER TABLE y_oda_uye ADD COLUMN IF NOT EXISTS sohbet_kapali BOOLEAN NOT NULL DEFAULT false;
CREATE TABLE IF NOT EXISTS y_oda_izleyen (
  kod TEXT NOT NULL REFERENCES y_oda(kod) ON DELETE CASCADE,
  oyuncu_id TEXT NOT NULL REFERENCES y_oyuncu(id) ON DELETE CASCADE,
  son_gorulme TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (kod, oyuncu_id)
);
-- Cihaz başına oturum: bir cihazda giriş yapmak diğer cihazlardaki oturumu kapatmaz
CREATE TABLE IF NOT EXISTS y_oturum (
  ozet TEXT PRIMARY KEY,
  oyuncu_id TEXT NOT NULL REFERENCES y_oyuncu(id) ON DELETE CASCADE,
  olusturma TIMESTAMPTZ NOT NULL DEFAULT now(),
  son_gorulme TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS y_oturum_oyuncu ON y_oturum (oyuncu_id);
CREATE TABLE IF NOT EXISTS y_oda_mesaj (
  id SERIAL PRIMARY KEY,
  kod TEXT NOT NULL REFERENCES y_oda(kod) ON DELETE CASCADE,
  oyuncu_id TEXT NOT NULL REFERENCES y_oyuncu(id) ON DELETE CASCADE,
  metin TEXT NOT NULL,
  zaman TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS y_oda_mesaj_kod ON y_oda_mesaj (kod, id);
CREATE TABLE IF NOT EXISTS y_sifirlama (
  ozet TEXT PRIMARY KEY,
  oyuncu_id TEXT NOT NULL REFERENCES y_oyuncu(id) ON DELETE CASCADE,
  son TIMESTAMPTZ NOT NULL
);
-- Kalıcı kazanımlar: unvanlar ("unvan:usta") ve başarı rozetleri ("rozet:seri"), bir kez yazılır, silinmez
CREATE TABLE IF NOT EXISTS y_kazanim (
  oyuncu_id TEXT NOT NULL REFERENCES y_oyuncu(id) ON DELETE CASCADE,
  kod TEXT NOT NULL,
  zaman TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (oyuncu_id, kod)
);
-- Genel sıralamanın ilk 100'ü, günde bir kez hesaplanır (sıralama rozetleri)
CREATE TABLE IF NOT EXISTS y_sira_rozet (
  oyuncu_id TEXT PRIMARY KEY REFERENCES y_oyuncu(id) ON DELETE CASCADE,
  sira INT NOT NULL,
  gun TEXT NOT NULL
);
-- Arkadaşlık: a isteği gönderen, b alan. Durum bekliyor ya da kabul. Çift başına tek satır
CREATE TABLE IF NOT EXISTS y_arkadas (
  a TEXT NOT NULL REFERENCES y_oyuncu(id) ON DELETE CASCADE,
  b TEXT NOT NULL REFERENCES y_oyuncu(id) ON DELETE CASCADE,
  durum TEXT NOT NULL DEFAULT 'bekliyor',
  zaman TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (a, b)
);
CREATE INDEX IF NOT EXISTS y_arkadas_b ON y_arkadas (b);
-- Engelleme: engellenen kişi engelleyene istek ya da davet gönderemez, profilini göremez
CREATE TABLE IF NOT EXISTS y_engel (
  engelleyen TEXT NOT NULL REFERENCES y_oyuncu(id) ON DELETE CASCADE,
  engellenen TEXT NOT NULL REFERENCES y_oyuncu(id) ON DELETE CASCADE,
  zaman TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (engelleyen, engellenen)
);
-- Bildirimler: arkadaşlık isteği, kabul ve mücadele daveti
CREATE TABLE IF NOT EXISTS y_bildirim (
  id BIGSERIAL PRIMARY KEY,
  alici TEXT NOT NULL REFERENCES y_oyuncu(id) ON DELETE CASCADE,
  kimden TEXT REFERENCES y_oyuncu(id) ON DELETE CASCADE,
  tur TEXT NOT NULL,
  veri TEXT,
  okundu BOOLEAN NOT NULL DEFAULT false,
  zaman TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS y_bildirim_alici ON y_bildirim (alici, id DESC);
CREATE TABLE IF NOT EXISTS y_sikayet (
  id BIGSERIAL PRIMARY KEY,
  sikayetci TEXT REFERENCES y_oyuncu(id) ON DELETE SET NULL,
  hedef TEXT NOT NULL REFERENCES y_oyuncu(id) ON DELETE CASCADE,
  neden TEXT NOT NULL,
  zaman TIMESTAMPTZ NOT NULL DEFAULT now()
);
-- Yönetim panelinde incelenen şikâyet kapatılır (silinmez, yeniden açılabilir)
ALTER TABLE y_sikayet ADD COLUMN IF NOT EXISTS kapandi TIMESTAMPTZ;
-- Çevrimiçi göstergesi için son hareket (yalnızca arkadaşlara gösterilir)
ALTER TABLE y_oyuncu ADD COLUMN IF NOT EXISTS aktif TIMESTAMPTZ;
ALTER TABLE y_oyuncu ADD COLUMN IF NOT EXISTS oyunda TIMESTAMPTZ;
-- Hesaba bağlı günlük seri: doğrulanmış günlük çözüm günleri ve giriş yapılan cihazdan gelen günler
CREATE TABLE IF NOT EXISTS y_seri_gun (
  oyuncu_id TEXT NOT NULL REFERENCES y_oyuncu(id) ON DELETE CASCADE,
  gun TEXT NOT NULL,
  olusturma TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (oyuncu_id, gun)
);
-- Kullanıcıların gönderdiği hata bildirimleri (anonim: oyuncu kimliği ve IP tutulmaz)
CREATE TABLE IF NOT EXISTS y_hata (
  id BIGSERIAL PRIMARY KEY,
  tur TEXT NOT NULL,
  metin TEXT NOT NULL,
  sayfa TEXT NOT NULL,
  cihaz TEXT NOT NULL,
  zaman TIMESTAMPTZ NOT NULL DEFAULT now(),
  kapandi TIMESTAMPTZ
);
-- Yönetim: kişisel yönetici hesapları (rol ile), oturumları ve işlem kaydı. Ortak şifre (YONETIM_SIFRESI) Sahip olarak girer.
CREATE TABLE IF NOT EXISTS y_yonetici (
  id SERIAL PRIMARY KEY,
  ad TEXT NOT NULL UNIQUE,
  rol TEXT NOT NULL,
  sifre_ozet TEXT,
  davet_ozet TEXT,
  davet_bitis TIMESTAMPTZ,
  ekleyen TEXT,
  olusturma TIMESTAMPTZ NOT NULL DEFAULT now(),
  son_giris TIMESTAMPTZ
);
CREATE TABLE IF NOT EXISTS y_yonetim_oturum (
  ozet TEXT PRIMARY KEY,
  yonetici_id INT NOT NULL REFERENCES y_yonetici(id) ON DELETE CASCADE,
  bitis TIMESTAMPTZ NOT NULL
);
CREATE TABLE IF NOT EXISTS y_yonetim_kayit (
  id BIGSERIAL PRIMARY KEY,
  zaman TIMESTAMPTZ NOT NULL DEFAULT now(),
  kim TEXT NOT NULL,
  rol TEXT NOT NULL,
  islem TEXT NOT NULL,
  hedef TEXT,
  ayrinti TEXT
);
-- Sohbette susturma (bitiş anına kadar yazamaz, oynamaya devam eder)
ALTER TABLE y_oyuncu ADD COLUMN IF NOT EXISTS susturma TIMESTAMPTZ;
-- Filtreye takılan mesajlar: metin saklanmaz, yalnızca türü (yönetim panelinde görünür, oyunculara gitmez)
CREATE TABLE IF NOT EXISTS y_filtre (
  id BIGSERIAL PRIMARY KEY,
  kod TEXT NOT NULL REFERENCES y_oda(kod) ON DELETE CASCADE,
  oyuncu_id TEXT NOT NULL REFERENCES y_oyuncu(id) ON DELETE CASCADE,
  tur TEXT NOT NULL,
  zaman TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS y_filtre_kod ON y_filtre (kod, zaman);
-- Karşılaşmanın kazananı: ilk bitiren ya da rakipleri oyundan çıkınca masada kalan son oyuncu
ALTER TABLE y_oda ADD COLUMN IF NOT EXISTS kazanan TEXT;
-- Karşılaşma sonuçları (mücadele sıralaması ve madalyalar). Oda 7 gün sonra silinse de bu kayıt kalır
CREATE TABLE IF NOT EXISTS y_mac (
  kod TEXT NOT NULL,
  oyuncu_id TEXT NOT NULL REFERENCES y_oyuncu(id) ON DELETE CASCADE,
  kazandi BOOLEAN NOT NULL,
  kisi INT NOT NULL,
  sure INT,
  hata INT,
  zaman TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (kod, oyuncu_id)
);
CREATE INDEX IF NOT EXISTS y_mac_oyuncu ON y_mac (oyuncu_id, zaman);
`;

// Tek bağlantı: Next.js sunucusunun bütün parçaları aynı havuzu kullanır
const g = globalThis as unknown as { __msVt?: Promise<Veritabani> | null };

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
  // Bir kerelik: puan ölçeği 5 katına çıktı, eski sonuçlar da çarpılır
  try {
    await vt.sorgu('CREATE TABLE IF NOT EXISTS y_surum (ad TEXT PRIMARY KEY, zaman TIMESTAMPTZ NOT NULL DEFAULT now())');
    const yeni = await vt.sorgu<{ ad: string }>("INSERT INTO y_surum (ad) VALUES ('puan_x5') ON CONFLICT DO NOTHING RETURNING ad");
    if (yeni.length) await vt.sorgu('UPDATE y_sonuc SET puan = puan * 5');
    const yeni15 = await vt.sorgu<{ ad: string }>("INSERT INTO y_surum (ad) VALUES ('puan_x15') ON CONFLICT DO NOTHING RETURNING ad");
    if (yeni15.length) await vt.sorgu('UPDATE y_sonuc SET puan = puan * 15');
    // Unvan/rozet sisteminin açılış anı: bundan önce oynamış oyuncuların kazanımları sessizce (kutlamasız) yazılır
    await vt.sorgu("INSERT INTO y_surum (ad) VALUES ('kazanim_v1') ON CONFLICT DO NOTHING");
  } catch (e) { console.error('[puan-olcek]', e); }
  // Bir kerelik: mücadele kayıtları açılmadan önceki (son 7 günde kalan) odalar ilk bitirene göre yazılır
  try {
    const mac = await vt.sorgu<{ ad: string }>("INSERT INTO y_surum (ad) VALUES ('mac_v1') ON CONFLICT DO NOTHING RETURNING ad");
    if (mac.length) {
      await vt.sorgu(`WITH odalar AS (SELECT u.kod, count(*) AS kisi FROM y_oda o JOIN y_oda_uye u ON u.kod = o.kod
                        WHERE o.baslangic IS NOT NULL GROUP BY u.kod HAVING count(*) >= 2 AND count(u.bitis) >= 1),
             ilk AS (SELECT DISTINCT ON (u.kod) u.kod, u.oyuncu_id FROM y_oda_uye u JOIN odalar USING (kod) WHERE u.bitis IS NOT NULL ORDER BY u.kod, u.bitis)
        INSERT INTO y_mac (kod, oyuncu_id, kazandi, kisi, sure, hata, zaman)
        SELECT u.kod, u.oyuncu_id, (i.oyuncu_id = u.oyuncu_id), d.kisi, CASE WHEN i.oyuncu_id = u.oyuncu_id THEN u.sure END,
               CASE WHEN i.oyuncu_id = u.oyuncu_id THEN u.hata END, COALESCE(u.bitis, u.ayrildi, o.baslangic)
        FROM y_oda_uye u JOIN odalar d USING (kod) JOIN ilk i USING (kod) JOIN y_oda o ON o.kod = u.kod
        ON CONFLICT DO NOTHING`);
      await vt.sorgu(`UPDATE y_oda o SET kazanan = m.oyuncu_id FROM y_mac m WHERE m.kod = o.kod AND m.kazandi AND o.kazanan IS NULL`);
    }
  } catch (e) { console.error('[mac-v1]', e); }
  // Bir kerelik: kazananı belli odalarda "Çık"a basmadan sekmeyi kapatanların eksik kalan yenilgileri yazılır
  try {
    const mac2 = await vt.sorgu<{ ad: string }>("INSERT INTO y_surum (ad) VALUES ('mac_v2') ON CONFLICT DO NOTHING RETURNING ad");
    if (mac2.length) {
      await vt.sorgu(`INSERT INTO y_mac (kod, oyuncu_id, kazandi, kisi, zaman)
        SELECT u.kod, u.oyuncu_id, false, (SELECT count(*) FROM y_oda_uye x WHERE x.kod = u.kod), COALESCE(u.ayrildi, u.bitis, u.son_gorulme)
        FROM y_oda_uye u JOIN y_oda o ON o.kod = u.kod
        WHERE o.kazanan IS NOT NULL AND u.oyuncu_id <> o.kazanan
        ON CONFLICT DO NOTHING`);
    }
  } catch (e) { console.error('[mac-v2]', e); }
  // Bir kerelik: geçmiş karşılaşmalardan hak edilmiş madalyalar (galibiyet sayısı, hızlı, hatasız, kalabalık masa)
  try {
    const md = await vt.sorgu<{ ad: string }>("INSERT INTO y_surum (ad) VALUES ('madalya_v1') ON CONFLICT DO NOTHING RETURNING ad");
    if (md.length) {
      await vt.sorgu(`INSERT INTO y_kazanim (oyuncu_id, kod)
        SELECT m.oyuncu_id, 'madalya:' || e.ad FROM (SELECT oyuncu_id, count(*) AS g FROM y_mac WHERE kazandi GROUP BY oyuncu_id) m
        JOIN (VALUES ('bronz', 10), ('gumus', 50), ('altin', 100)) AS e(ad, esik) ON m.g >= e.esik
        ON CONFLICT DO NOTHING`);
      await vt.sorgu(`INSERT INTO y_kazanim (oyuncu_id, kod)
        SELECT DISTINCT oyuncu_id, 'madalya:hizli' FROM y_mac WHERE kazandi AND sure IS NOT NULL AND sure < 300
        UNION SELECT DISTINCT oyuncu_id, 'madalya:hatasiz' FROM y_mac WHERE kazandi AND sure IS NOT NULL AND hata = 0
        UNION SELECT DISTINCT oyuncu_id, 'madalya:kalabalik' FROM y_mac WHERE kazandi AND kisi >= 4
        ON CONFLICT DO NOTHING`);
    }
  } catch (e) { console.error('[madalya-v1]', e); }
  // Saklama süreleri (gizlilik metniyle aynı): 2 yıl kullanılmayan oyuncular, 7 günden eski odalar
  try {
    await vt.sorgu("DELETE FROM y_oyuncu WHERE son_gorulme < now() - interval '2 years'");
    await vt.sorgu("DELETE FROM y_oda WHERE olusturma < now() - interval '7 days'");
    await vt.sorgu("DELETE FROM y_oturum WHERE son_gorulme < now() - interval '400 days'");
    await vt.sorgu("DELETE FROM y_yonetim_oturum WHERE bitis < now()");
    await vt.sorgu("DELETE FROM y_yonetim_kayit WHERE zaman < now() - interval '2 years'");
  } catch { /* temizlik başarısızsa açılışı engellemesin */ }
  return vt;
}

export function veritabani(): Promise<Veritabani> {
  if (!g.__msVt) g.__msVt = ac().catch((e) => { g.__msVt = null; throw e; });
  return g.__msVt;
}
