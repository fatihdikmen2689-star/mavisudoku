# MaviSudoku sitesi: çok dilli çalışma kuralları

Site 7 dilde yayında: Türkçe kökte (`/`), diğerleri `/en /es /pt /it /de /fr`. Türkçe sayfalar (`app/(tr)/`) bütün dillerde **aynı** çizilir; yalnız metinler o dildedir.

- **Yeni metin, sayfa ya da blog yazısı eklerken** Türkçesini yaz, sonra `npm run ceviri` çalıştır (ANTHROPIC_API_KEY ile): eksik metinler 6 dile çevrilip `lib/dil/sozluk/<dil>.json` dosyalarına yazılır, çevrilen blog yazısı her dilde adres alır (`lib/dil/sozluk/adresler.json`). JSON'ları commit et. Çeviri yapılamazsa `npm run ceviri:kontrol` eksikleri listeler; derleme (prebuild) da aynısını dener ama hiç durmaz.
- Metinler sözlükte Türkçe hâliyle anahtarlanır. JSX'te `<Ç>…</Ç>` (bilesenler/Dil.tsx), istemcide `const ç = useÇ()`, sunucuda `const ç = await cevirmen()` (sunucu/dil.ts). Değişken yeri `{0}`: `ç('{0} gün', n)`.
- Bağlantılar Türkçe adresle yazılır; `Bag` (Link yerine) ve `useYerel()` adresi sayfanın diline çevirir. Yabancı adresler `lib/dil/yollar.ts`'teki tablolardadır; bir sayfanın yabancı adresi değişirse 301 yönlendirme ekle.
- Bilerek çevrilmeyen metinler (yalnız Türkçede görünen bölümler, adlar, CSS) `lib/dil/sozluk/cevrilmez.json`'dadır.
- Çevrilmemiş sayfa yabancı dilde açılmaz, site haritasına ve hreflang'e girmez. Başlık ve açıklamalar o dilde aranan kelimeyle yazılır (`lib/dil/meta.ts`, `lib/dil/icerik/<dil>.ts`).
- Yönetim paneli (`/yonetim`) yalnız Türkçedir.
