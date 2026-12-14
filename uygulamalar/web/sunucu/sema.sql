-- MaviSudoku veritabanı şeması (PostgreSQL 14+; geliştirmede PGlite ile aynı SQL)
-- Her başlangıçta güvenle yeniden çalıştırılabilir.

CREATE TABLE IF NOT EXISTS kullanicilar (
  id            SERIAL PRIMARY KEY,
  eposta        TEXT NOT NULL UNIQUE,
  sifre_ozet    TEXT NOT NULL,
  ad            TEXT NOT NULL,
  soyad         TEXT NOT NULL,
  rumuz         TEXT NOT NULL UNIQUE,
  dogum_yili    INTEGER NOT NULL,
  gorunen       TEXT NOT NULL DEFAULT 'rumuz' CHECK (gorunen IN ('rumuz', 'adsoyad')),
  yas_goster    BOOLEAN NOT NULL DEFAULT FALSE,
  pazarlama     BOOLEAN NOT NULL DEFAULT FALSE,
  kvkk_onay     TIMESTAMPTZ NOT NULL,
  olusturma     TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS oturumlar (
  token_ozet    TEXT PRIMARY KEY,
  kullanici_id  INTEGER NOT NULL REFERENCES kullanicilar(id) ON DELETE CASCADE,
  olusturma     TIMESTAMPTZ NOT NULL DEFAULT now(),
  bitis         TIMESTAMPTZ NOT NULL
);

CREATE TABLE IF NOT EXISTS misafirler (
  id            SERIAL PRIMARY KEY,
  token_ozet    TEXT NOT NULL UNIQUE,
  ad            TEXT NOT NULL UNIQUE,
  ip_ozet       TEXT,
  aktarilan_kullanici INTEGER REFERENCES kullanicilar(id) ON DELETE SET NULL,
  olusturma     TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS misafirler_ip_gun ON misafirler (ip_ozet, olusturma);

CREATE TABLE IF NOT EXISTS bulmacalar (
  id            SERIAL PRIMARY KEY,
  seviye        TEXT NOT NULL,
  bulmaca       TEXT NOT NULL UNIQUE,
  cozum         TEXT NOT NULL,
  ipucu         INTEGER NOT NULL,
  tohum         BIGINT,
  oynanma       INTEGER NOT NULL DEFAULT 0,
  cozulme       INTEGER NOT NULL DEFAULT 0,
  olusturma     TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS bulmacalar_seviye ON bulmacalar (seviye, oynanma DESC, id);

-- Bir oyuncu (üye ya da misafir) bir bulmacayı yalnızca bir kez oynar.
CREATE TABLE IF NOT EXISTS oyunlar (
  id            BIGSERIAL PRIMARY KEY,
  bulmaca_id    INTEGER NOT NULL REFERENCES bulmacalar(id),
  kullanici_id  INTEGER REFERENCES kullanicilar(id) ON DELETE CASCADE,
  misafir_id    INTEGER REFERENCES misafirler(id) ON DELETE CASCADE,
  baslangic     TIMESTAMPTZ NOT NULL DEFAULT now(),
  bitis         TIMESTAMPTZ,
  sure          INTEGER,
  hata          INTEGER,
  ipucu         INTEGER,
  puan          INTEGER,
  siralamada    BOOLEAN NOT NULL DEFAULT FALSE,
  CHECK ((kullanici_id IS NULL) <> (misafir_id IS NULL))
);
CREATE UNIQUE INDEX IF NOT EXISTS oyunlar_uye_tek ON oyunlar (bulmaca_id, kullanici_id) WHERE kullanici_id IS NOT NULL;
CREATE UNIQUE INDEX IF NOT EXISTS oyunlar_misafir_tek ON oyunlar (bulmaca_id, misafir_id) WHERE misafir_id IS NOT NULL;
CREATE INDEX IF NOT EXISTS oyunlar_siralama ON oyunlar (bulmaca_id, puan DESC, sure) WHERE siralamada;
CREATE INDEX IF NOT EXISTS oyunlar_uye ON oyunlar (kullanici_id, bitis);
CREATE INDEX IF NOT EXISTS oyunlar_misafir ON oyunlar (misafir_id, bitis);

CREATE TABLE IF NOT EXISTS yorumlar (
  id            SERIAL PRIMARY KEY,
  bulmaca_id    INTEGER NOT NULL REFERENCES bulmacalar(id),
  kullanici_id  INTEGER NOT NULL REFERENCES kullanicilar(id) ON DELETE CASCADE,
  metin         TEXT NOT NULL,
  durum         TEXT NOT NULL DEFAULT 'yayinda' CHECK (durum IN ('yayinda', 'onay-bekliyor', 'gizli')),
  begeni        INTEGER NOT NULL DEFAULT 0,
  olusturma     TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS yorumlar_bulmaca ON yorumlar (bulmaca_id, olusturma DESC);

CREATE TABLE IF NOT EXISTS gunluk (
  tarih         DATE PRIMARY KEY,
  bulmaca_id    INTEGER NOT NULL UNIQUE REFERENCES bulmacalar(id)
);

-- Arkadaşınla oyna: iki üye aynı bulmacayı aynı anda çözer, ilk bitiren kazanır
CREATE TABLE IF NOT EXISTS maclar (
  id            SERIAL PRIMARY KEY,
  davet_eden    INTEGER NOT NULL REFERENCES kullanicilar(id) ON DELETE CASCADE,
  davet_edilen  INTEGER NOT NULL REFERENCES kullanicilar(id) ON DELETE CASCADE,
  seviye        TEXT NOT NULL,
  durum         TEXT NOT NULL DEFAULT 'bekliyor' CHECK (durum IN ('bekliyor', 'reddedildi', 'iptal', 'suresi-doldu', 'basladi')),
  bulmaca_id    INTEGER REFERENCES bulmacalar(id),
  baslangic     TIMESTAMPTZ,
  olusturma     TIMESTAMPTZ NOT NULL DEFAULT now(),
  yanit         TIMESTAMPTZ,
  CHECK (davet_eden <> davet_edilen)
);
CREATE UNIQUE INDEX IF NOT EXISTS maclar_tek_davet ON maclar (LEAST(davet_eden, davet_edilen), GREATEST(davet_eden, davet_edilen)) WHERE durum = 'bekliyor';
CREATE INDEX IF NOT EXISTS maclar_edilen ON maclar (davet_edilen, durum);
CREATE INDEX IF NOT EXISTS maclar_eden ON maclar (davet_eden, durum);

CREATE TABLE IF NOT EXISTS mac_ilerleme (
  mac_id        INTEGER NOT NULL REFERENCES maclar(id) ON DELETE CASCADE,
  kullanici_id  INTEGER NOT NULL REFERENCES kullanicilar(id) ON DELETE CASCADE,
  dogru         INTEGER NOT NULL DEFAULT 0,
  hata          INTEGER NOT NULL DEFAULT 0,
  guncelleme    TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (mac_id, kullanici_id)
);

-- Şifre sıfırlama: e-postayla gönderilen tek kullanımlık jeton (yalnızca özeti saklanır), 1 saat geçerli
CREATE TABLE IF NOT EXISTS sifre_sifirlama (
  token_ozet    TEXT PRIMARY KEY,
  kullanici_id  INTEGER NOT NULL REFERENCES kullanicilar(id) ON DELETE CASCADE,
  ip_ozet       TEXT NOT NULL,
  bitis         TIMESTAMPTZ NOT NULL,
  kullanildi    BOOLEAN NOT NULL DEFAULT FALSE,
  olusturma     TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS sifre_sifirlama_kullanici ON sifre_sifirlama (kullanici_id, olusturma);

-- Yasal kayıtlar: 13–17 yaş veli onayı, ticari ileti izninin verildiği/geri alındığı tarih
ALTER TABLE kullanicilar ADD COLUMN IF NOT EXISTS veli_onay BOOLEAN NOT NULL DEFAULT FALSE;
ALTER TABLE kullanicilar ADD COLUMN IF NOT EXISTS pazarlama_tarih TIMESTAMPTZ;

-- Başarısız giriş denemeleri: kaba kuvvet koruması (IP ve hesap başına); süresi dolanlar temizlik işinde silinir
CREATE TABLE IF NOT EXISTS giris_denemeleri (
  anahtar text PRIMARY KEY,
  sayi int NOT NULL,
  bitis timestamptz NOT NULL
);

-- Tarayıcıdan ve sunucudan gelen hata kayıtları (hata takibi); 30 gün sonra silinir
CREATE TABLE IF NOT EXISTS hata_kayitlari (
  id bigserial PRIMARY KEY,
  kaynak text NOT NULL,
  mesaj text NOT NULL,
  ayrinti text,
  adres text,
  tarayici text,
  sayi int NOT NULL DEFAULT 1,
  ilk timestamptz NOT NULL DEFAULT now(),
  son timestamptz NOT NULL DEFAULT now(),
  imza text NOT NULL UNIQUE
);

-- Çevrimiçi oyuncular: açık sekmeden dakikada bir "nabız" gelir
CREATE TABLE IF NOT EXISTS cevrimici (
  kullanici_id INTEGER PRIMARY KEY REFERENCES kullanicilar(id) ON DELETE CASCADE,
  son TIMESTAMPTZ NOT NULL DEFAULT now()
);
-- NULL: otomatik (18 yaş ve üstü görünür, altı gizli); TRUE/FALSE: oyuncunun seçimi
ALTER TABLE kullanicilar ADD COLUMN IF NOT EXISTS cevrimici_gorun BOOLEAN;

-- Engellenen oyuncular davet gönderemez, birbirlerini listede görmez
CREATE TABLE IF NOT EXISTS engeller (
  engelleyen INTEGER NOT NULL REFERENCES kullanicilar(id) ON DELETE CASCADE,
  engellenen INTEGER NOT NULL REFERENCES kullanicilar(id) ON DELETE CASCADE,
  tarih TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (engelleyen, engellenen)
);

-- Rastgele rakip kuyruğu: aynı seviyeyi bekleyen iki oyuncu eşleşir
CREATE TABLE IF NOT EXISTS eslesme_kuyrugu (
  kullanici_id INTEGER PRIMARY KEY REFERENCES kullanicilar(id) ON DELETE CASCADE,
  seviye TEXT NOT NULL,
  giris TIMESTAMPTZ NOT NULL DEFAULT now(),
  son TIMESTAMPTZ NOT NULL DEFAULT now(),
  mac_id INTEGER REFERENCES maclar(id) ON DELETE SET NULL
);

-- Arkadaş listesi (tek yönlü "kayıtlı kişiler"; karşı tarafın onayı gerekmez, yalnızca davet kolaylığı)
CREATE TABLE IF NOT EXISTS arkadaslar (
  kullanici_id INTEGER NOT NULL REFERENCES kullanicilar(id) ON DELETE CASCADE,
  arkadas_id   INTEGER NOT NULL REFERENCES kullanicilar(id) ON DELETE CASCADE,
  tarih TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (kullanici_id, arkadas_id),
  CHECK (kullanici_id <> arkadas_id)
);

-- Tarayıcı bildirim abonelikleri (Web Push). Bildirimler içeriksiz gönderilir; metni tarayıcı sunucudan çeker.
CREATE TABLE IF NOT EXISTS bildirim_abonelikleri (
  uc_nokta TEXT PRIMARY KEY,
  kullanici_id INTEGER NOT NULL REFERENCES kullanicilar(id) ON DELETE CASCADE,
  tarih TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS bildirim_kullanici ON bildirim_abonelikleri (kullanici_id);

-- Sunucu ayarları (ör. kendiliğinden üretilen bildirim anahtarları)
CREATE TABLE IF NOT EXISTS ayarlar (
  anahtar TEXT PRIMARY KEY,
  deger TEXT NOT NULL
);

-- Çerezsiz, kişisel veri tutmayan ölçüm: günlük sayaçlar
CREATE TABLE IF NOT EXISTS olaylar (
  gun DATE NOT NULL,
  tur TEXT NOT NULL,
  yol TEXT NOT NULL DEFAULT '',
  sayi INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (gun, tur, yol)
);
-- Günlük tekil ziyaretçi: günlük değişen gizli tuzla tek yönlü özet; 2 günden eskisi silinir, sayısı olaylar'a yazılır
CREATE TABLE IF NOT EXISTS gunluk_ziyaretci (
  gun DATE NOT NULL,
  iz TEXT NOT NULL,
  PRIMARY KEY (gun, iz)
);

-- Yönetim: askıya alma (NULL = etkin), çözümün sıralama durumu yedeği, yönetici işlem günlüğü
ALTER TABLE kullanicilar ADD COLUMN IF NOT EXISTS askida TIMESTAMPTZ;
ALTER TABLE kullanicilar ADD COLUMN IF NOT EXISTS askida_neden TEXT;
ALTER TABLE oyunlar ADD COLUMN IF NOT EXISTS siralama_yedek BOOLEAN;
ALTER TABLE oyunlar ADD COLUMN IF NOT EXISTS yonetici_cikardi BOOLEAN NOT NULL DEFAULT FALSE;
CREATE TABLE IF NOT EXISTS yonetim_kayitlari (
  id SERIAL PRIMARY KEY,
  yonetici_id INTEGER REFERENCES kullanicilar(id) ON DELETE SET NULL,
  islem TEXT NOT NULL,
  hedef TEXT NOT NULL,
  ayrinti TEXT,
  tarih TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Çok oyunculu oda (2–6 kişi, bağlantıyla katılım, kazanan puana göre)
CREATE TABLE IF NOT EXISTS odalar (
  id          SERIAL PRIMARY KEY,
  kod         TEXT NOT NULL UNIQUE,
  seviye      TEXT NOT NULL,
  kapasite    INTEGER NOT NULL CHECK (kapasite BETWEEN 2 AND 6),
  durum       TEXT NOT NULL DEFAULT 'bekliyor' CHECK (durum IN ('bekliyor', 'basladi', 'iptal')),
  bulmaca_id  INTEGER REFERENCES bulmacalar(id),
  baslangic   TIMESTAMPTZ,
  olusturma   TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS oda_oyunculari (
  id            SERIAL PRIMARY KEY,
  oda_id        INTEGER NOT NULL REFERENCES odalar(id) ON DELETE CASCADE,
  kullanici_id  INTEGER REFERENCES kullanicilar(id) ON DELETE CASCADE,
  misafir_id    INTEGER REFERENCES misafirler(id) ON DELETE CASCADE,
  ad            TEXT NOT NULL,
  kurucu        BOOLEAN NOT NULL DEFAULT FALSE,
  dogru         INTEGER NOT NULL DEFAULT 0,
  hata          INTEGER NOT NULL DEFAULT 0,
  canli_puan    INTEGER NOT NULL DEFAULT 0,
  katilma       TIMESTAMPTZ NOT NULL DEFAULT now(),
  CHECK ((kullanici_id IS NULL) <> (misafir_id IS NULL))
);
CREATE UNIQUE INDEX IF NOT EXISTS oda_oyuncu_uye ON oda_oyunculari (oda_id, kullanici_id) WHERE kullanici_id IS NOT NULL;
CREATE UNIQUE INDEX IF NOT EXISTS oda_oyuncu_misafir ON oda_oyunculari (oda_id, misafir_id) WHERE misafir_id IS NOT NULL;
-- Oyun sırasında "Oyundan çık" diyen oyuncu (maçı/odayı bırakmış sayılır)
ALTER TABLE oda_oyunculari ADD COLUMN IF NOT EXISTS ayrildi TIMESTAMPTZ;
ALTER TABLE mac_ilerleme ADD COLUMN IF NOT EXISTS ayrildi TIMESTAMPTZ;

-- Google ile giriş: hesabın Google kimliği (sub) ve Google'dan gelip kaydı tamamlanmamış kişiler
ALTER TABLE kullanicilar ADD COLUMN IF NOT EXISTS google_id TEXT;
CREATE UNIQUE INDEX IF NOT EXISTS kullanicilar_google ON kullanicilar (google_id) WHERE google_id IS NOT NULL;
CREATE TABLE IF NOT EXISTS google_bekleyen (
  token_ozet    TEXT PRIMARY KEY,
  google_id     TEXT NOT NULL,
  eposta        TEXT NOT NULL,
  ad            TEXT NOT NULL DEFAULT '',
  soyad         TEXT NOT NULL DEFAULT '',
  bitis         TIMESTAMPTZ NOT NULL
);
