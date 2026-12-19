# MaviSudoku – devir notu (8 Aralık 2026)

Yeni sohbette bu dosyayı ekle ve "buradan devam edelim" de. Depo: github.com/fatihdikmen2689-star/mavisudoku (ana dal `main`).

## Ben kimim, ne istiyorum
- Fatih. MaviSudoku: Next.js sudoku sitesi + Expo mobil uygulama. Amaç reklamla gelir.
- İşleri Claude'a bırakıyorum: yap, kontrol et, commit et, pushla. "Dostum" diye konuşuruz, Türkçe.
- Memurum (657): alan adı, Railway ve diğer hesaplar şimdilik benim üzerimde. AdSense başvurusundan önce kardeşimin işletmesine taşınacak; öncesinde muhasebeci/avukattan yazılı görüş alınacak.

## Projenin tamamı (24 Kasım – 8 Aralık 2026, 93+ commit)

### Kod yapısı (npm workspaces)
- `paketler/motor`: sudoku motoru. Üretici, çözücü, tek çözüm kontrolü, teknik tespiti (tek aday, gizli tekli, işaretleme, çiftler, X-Wing…), açıklamalı ipucu (web ve mobil ortak).
- `uygulamalar/web`: Next.js 16 (proxy.ts = middleware), React 19.
  - `app/`: sayfalar. `app/api/`: uç noktalar. `sunucu/`: veritabanı ve iş mantığı (`sema.sql` şema).
- `uygulamalar/mobil`: Expo uygulaması (sürüm 0.7.1), web ile aynı sunucuyu kullanır.
- `veri/havuz.json`: seviyelere göre hazır bulmaca havuzu.
- Diğer klasörler: `araclar`, `otomasyon`, `dagitim`, `pazarlama` (Reels/gönderi üretimi ve bu not).
- **Veritabanı:** Neon Postgres (`DATABASE_URL`). Yerelde PGlite: `MS_DB=bellek` ya da `PGLITE_DIR`.
- **Testler:** `npm test` (73 test geçiyor). Tip kontrolü: `npx tsc -p uygulamalar/web --noEmit`. Derleme: `npm run build`.

### Sitede neler var
- **Oyun:**
  - 8 seviye: Mini 4×4, Mini 6×6, Kolay, Orta, Zor, Uzman, Usta, Ekstrem.
  - Her bulmaca tek çözümlü, ayrı sayfa (`/bulmaca/[id]`) ve yorumlu.
  - Canlı puan: hata ¼, ipucu ½ hücre ceza; Mini'de ceza yok; puan sıfırın altına inmez.
  - Not modu (N tuşu). Rakam yerleşince komşu notlar otomatik silinir.
  - Hata çakışma vurgusu (turuncu).
  - Açıklamalı ipucu: yöntemi ve yeri gösterir. Açılan ipucundan çıkılamaz, böylece hak boşa harcanmaz. Devam düğmesi yukarıda.
  - Yarım oyuna dönüşte "devam / yeni bulmaca" sorusu.
  - Seviyeye göre hata ve ipucu hakkı. Hata bitince "ikinci şans" ekranı ödüllü reklamla ek hak verir; reklam birimi tanımlanınca açılır, şimdilik kapalı.
- **Günün sudokusu:** Herkes aynı bulmacayı çözer; günlük sıralama, seri ve aylık şampiyon var. Günlük PDF de indirilebilir.
- **Sosyal:**
  - Arkadaşla canlı maç (iki kişi).
  - 2–6 kişilik oda: bağlantı veya kodla katılım, misafirler dahil.
  - Çevrimiçi oyuncular, rastgele rakip, engelleme, arkadaş listesi.
  - Davet bildirimi (Web Push).
  - Mücadele sıralaması ve maskotlu podyum.
- **Üyelik:**
  - Misafir olarak oyna; kayıt olunca ilerleme aktarılır.
  - E-posta + şifre ya da Google ile giriş. Google'da tek dokunuş penceresi var; yeni kişi "Son bir adım" sayfasında doğum yılı ve KVKK onayı verir.
  - Rumuz. Şifremi unuttum / sıfırlama.
  - Profil: istatistik, rozetler, şifre değiştirme, hesap silme, veri dışa aktarma.
  - 18 yaş altına görünürlük kısıtı.
- **Paylaşım:** Sonuç ekranında "Instagram'da paylaş" (hikâye görseli), WhatsApp paylaşımı. Hikâye görseli maç sonunda kazanana da kaybedene de, oda sonucunda da çıkar.
- **İçerik:**
  - 6 taktik yazısı + 8 rehber (`/taktikler`).
  - Sudoku kuralları sayfası.
  - Çocuklar için yazdırılabilir PDF (4×4, 6×6, büyük 9×9; cevap anahtarlı, PDF başına 6 bulmaca).
  - Hakkımızda, iletişim, gizlilik (KVKK), kullanım koşulları, çerez onayı.
- **Yönetim paneli (`/yonetim`, YONETICILER=fatihben):** üyeler, askıya alma, yorum denetimi, hata kayıtları.
- **Reklam yerleşimi hazır:**
  - Oyun sayfasında solda 160 genişliğinde dar dikey alan, sağda 300'lük sütun, tahtanın altında da yer.
  - `app/ads.txt` var.
  - Reklam kimlikleri girilmedikçe görünmez.
- **Tasarım:** Mavi/lacivert marka, maskot Kare (çeşitli halleri: selam, mutlu, düşünüyor, kutlama, taç…). Karanlık mod, telefon düzenleri.

### Yayına alma geçmişi
- Önce Vercel'de çalıştı. Sonra Railway'e taşındı (Hobby plan, aylık ücret kendi kartımdan).
- mavisudoku.com Hostinger'dan alındı. Railway'e bağlandı, www de eklendi.

### Instagram geçmişi
- @mavisudoku işletme hesabı açıldı. Profil fotoğrafı daireyi dolduran logo; biyografi yazıldı; site bağlantısı eklendi.
- 3 Reels videosu üretildi (animasyon + müzik + efekt), sonra maskot Kare'nin seslendirmesi ve ağız hareketi eklendi.

## Güvenlik kuralları (her zaman)
- Şifre, tek kullanımlık kod, kart, API gizli anahtarını Claude yazmaz; ben girerim (sohbette versem bile).
- Sohbete yazdığım Instagram şifresi ve Neon veritabanı bilgileri kullanılmaz.
- .env ve gizli bilgiler commit edilmez.
- Satın alma, kullanıcı verisi silme, OAuth/izin verme ve şart kabulü öncesi bana sorulur.
- Commit sonu:
  ```
  Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
  ```
- Push: `git -c push.negotiate=true push -q origin main`

## Altyapı (çalışıyor)
- **Site:** https://mavisudoku.com (Railway Hobby, EU West, port 8080). www ve *.up.railway.app → mavisudoku.com'a 308 (proxy.ts).
- **Railway değişkenleri:** YONETICILER=fatihben, DATABASE_URL (Neon), SITE_URL=https://mavisudoku.com, NEXT_PUBLIC_INSTAGRAM=mavisudoku, GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET.
- **Harcama sınırı:** compute sert $15, uyarı $8.
- **DNS:** Hostinger (alan adı Hostinger'dan alındı).
- **Google ile giriş:** Google Cloud projesi "MaviSudoku" (id `mavisudoku`), OAuth uygulaması yayında (In production), Web istemcisi "MaviSudoku Web". Dönüş adresi https://mavisudoku.com/api/google/donus. Tek dokunuşla giriş de açık.
- **Google Search Console:** mavisudoku.com alan mülkü doğrulandı (TXT kaydı DNS'te, silinmemeli), sitemap.xml gönderildi, ana sayfa için dizine ekleme istendi.
- **Bing Webmaster:** Search Console'dan aktarıldı, sitemap gönderildi.
- **IndexNow:** anahtar dosyası `uygulamalar/site/public/94da08a223bb77c177d4a778f7f94e18.txt` (kökte yayında). Yayından sonra elle: `cd uygulamalar/site && npm run indexnow` (canlı site haritasında son 7 günde değişenler; `-- --tumu`, `-- --gun 2`, `-- /en/easy-sudoku`, `-- --dene`). Bing + Yandex.
- **Site haritası lastmod:** `lib/icerik/sayfa-tarihleri.ts` git geçmişinden üretilir. Sayfa metni değişince commit'ten sonra `npm run tarihler` çalıştırıp çıkan dosyayı da commit'leyin; yoksa lastmod eski kalır. Blog yazılarında yazının `tarih` alanı kullanılır.

## Son yapılan SEO (commit 974caeb)
- Paylaşım görselleri (`opengraph-image.tsx`: site, seviye, yazı).
- Ana sayfada SSS bölümü ve yapılandırılmış veri (`lib/seo.ts`).
- Kanonik adresler, giriş/kayıt sayfalarında noindex.
- Seviye başlıkları ("Kolay sudoku oyna" vb.).
- 8 yeni rehber yazısı (`lib/rehberler.ts`; toplam 14 yazı).

## SEO 2. tur (8 Aralık 2026, abf7729 → e1fc210)
- **Google durumu:** ana sayfa dizinde ("mavisudoku" aramasında çıkıyor). Site haritası 48 adres. Favicon eklendi (`public/favicon.ico`, 96 px PNG), birkaç günde sonuçlarda görünür.
- `/gunluk` artık yönlendirme değil, kendi sayfası (kanonik /gunluk). Bulmaca görünümü `bilesenler/BulmacaGorunumu.tsx`.
- **Anahtar kelime araştırması (OpenSEO, proje "MaviSudoku", Türkiye/tr):** sudoku oyna 135 bin/ay (KD 22), sudoku çöz 22 bin, sudoku nasıl oynanır 12 bin (KD 9), sudoku pdf 4.400 (KD 0), sudoku kitabı 3.600, kazık sudoku 1.600, 1. sınıf sudoku 1.300, sudoku çözücü 880 (KD 0). Rakipler: sudoku.com, sudokus.biz, mynet, yazarokur.
- **Yapılanlar:** başlıklara "sudoku çöz"; ana sayfa tanıtım metni; seviye başlıkları; "nasıl oynanır" yazısına örnek çözüm; tüm seviyeler için PDF (`/api/yazdir?seviye=kolay|orta|zor|uzman|usta`); `/1-sinif-sudoku`, `/2-sinif-sudoku`, `/3-sinif-sudoku` (`lib/siniflar.ts`); açıklamalı `/sudoku-cozucu`.
- **Search Console dizin isteği:** /, /gunluk, /sudoku-cozucu, /2-sinif-sudoku, /3-sinif-sudoku gönderildi; günlük kota doldu, /1-sinif-sudoku ve /yazdirilabilir ertesi gün tekrar istenecek.
- **3. tur (9707021):** seviye sayfalarında H1 seviye adı + açıklama metni (`SEVIYE_ICERIK`, lib/seo.ts); bulmaca yüklenirken yer tutucu (CLS 0,73 → 0); tahta ARIA rolleri, metin içi bağlantılar altı çizili, rozet kontrastı. Lighthouse: erişilebilirlik/iyi uygulamalar/SEO 100.
- **Sayaç hatası (3be147b, e4240f9):** yarım bulmacada sayaç 60:00'dan başlıyordu; düzeltildi ve cihazdaki bozuk kayıtlar `kayitliSureyiOnar` ile onarılıyor (web + mobil).
- **Yönetim paneli (23871d9):** Özet'e anlık durum, haftalık karşılaştırma ve 30 günlük grafik; yeni sekmeler Trafik (kaynak, cihaz, giriş sayfası; 7/30/90 gün) ve Oyun analizi (huni, seviye analizi, bağlılık). Çerezsiz; kaynak/cihaz/giriş 8 Aralık'tan itibaren ölçülüyor (`sunucu/analiz.ts`, `olcum.ts`). Paylaşılan linklere `?k=instagram`, `?k=whatsapp` eklenirse ayrı görünür. Google Analytics şimdilik kurulmadı (KVKK, hesap taşıma sonrası AdSense ile birlikte).
- **Hatırlatma:** 9 Aralık 10:00'da Search Console dizin istekleri tekrarlanacak (bu sohbete gelir).
- **Sırada:** kazık sudoku (yeni oyun türü), dış bağlantılar (DonanımHaber, Reddit, öğretmen grupları).

## Instagram (@mavisudoku, işletme hesabı)
- **Yayında:** Reels 1 "Günün sudokusu" (Kare'nin seslendirmesiyle) ve "Kaydırmayı bırak, çözmeye başla" slogan gönderisi.
- **Bana kalan:** slogan gönderisini telefondan profile sabitlemek. Web'den sabitlenemiyor.
- **Dosyalar bilgisayarımda:** `C:\Users\Fatih\Videos\MaviSudoku\` (videolar), `...\gonderiler\` (gönderi görselleri ve hikaye-cozum.png).
- **Paylaşım yöntemi:** Claude, Claude uygulamasının tarayıcı panelinde instagram.com → + → Gönderi ekranını açar. Dosyayı ben "Bilgisayardan seç" ile seçerim (Claude seçemiyor). Dosyayı önce İndirilenler'e "PAYLAS-…" adıyla koymak işi kolaylaştırır. Kırpma "Orijinal"; açıklama ve paylaş Claude'da. Gönderi başına en fazla 5 etiket.
- **Kalan plan (eski sohbette hatırlatma kurulu, 10 dk önce gelir):**

  | Gün | İçerik | Saat |
  |---|---|---|
  | Çarşamba 9 Ara | Reels 2 "Arkadaşlarla yarış" (…-2-arkadaslarla-yaris-sesli.mp4) | 20:00 |
  | Perşembe 10 Ara | Reels 3 "İpucu" (…-3-ipucu-sesli.mp4) | 20:00 |
  | Cuma 11 Ara | "Bunu çözebilir misin?" (yeni4-bulmaca-1.png) | 20:00 |
  | Cumartesi 12 Ara | Çözüm hikâyesi (hikaye-cozum.png, telefondan) + "Hangi seviye sudokucusun?" (yeni2-seviye-1.png) | 12:00 |
  | Pazar 13 Ara | "Bilmediğin 4 şey" kaydırmalı gönderi (yeni3-biliyor-1..5.png) + haftalık rapor | 20:00 |

- **Yedekte:** post1-tanitim (3 sayfa), post3-nasil (4 sayfa), post4-ipucu (6 sayfa).
- **Görünüm:** lacivert zemin, sarı/turuncu vurgu, maskot Kare. Gönderiler marka görünümünde kalır, içerik Reels'ten farklı olur (slogan, etkileşim, bilgi).
- **Üretim kodu:** `pazarlama/reels` (HTML + Playwright + ffmpeg; `cek.py reelN`), `pazarlama/gonderiler` (`uret2.py` + `cek.py`).
- **Seslendirme:** ElevenLabs, ses "Alex – Energetic and Friendly" (`qHjcDL87pelA6RkUz0Ij`), model eleven_multilingual_v2. Ücretsiz plan, ayda 10.000 karakter, 779 kullanıldı. Ağız hareketi `anlatim.py` ile sesten hesaplanıyor.

## Duyurma planı (metinler eski sohbette hazır)
- DonanımHaber ve Reddit r/Turkey tanıtım metinleri: ben kendi hesabımdan, "kendi yaptığım site" diyerek paylaşacağım. Ekşi Sözlük'te reklam yasak.
- WhatsApp: öğretmen/veli grubu mesajı (yazdırılabilir sudoku) ve arkadaş grubu mesajı.
- Product Hunt sona bırakıldı.

## Bekleyen işler
1. Neon veritabanı şifresini yenile, Railway'deki DATABASE_URL'i güncelle; Vercel'i kapat.
2. Instagram şifresini değiştir ve iki adımlı doğrulamayı aç (ben).
3. E-posta servisi (Brevo/Resend + DNS); KVKK veri sorumlusu bilgileri.
4. Test verilerini temizlemek (onay gerekir).
5. AdSense başvurusu (hesap taşındıktan sonra), `ads.txt`, ödüllü reklam birimi. Hata sınırındaki "ikinci şans" ekranı hazır, birim tanımlanınca çalışır.
6. Mobil uygulama: Google ile giriş ve mağaza derlemeleri.
7. Instagram otomatik paylaşım ajanı (Meta uygulaması) – sonraya.
