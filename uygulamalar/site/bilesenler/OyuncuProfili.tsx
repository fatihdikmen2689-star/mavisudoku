'use client';
import { Ç, useÇ } from './Dil.tsx';
/** Başkasının profili: unvan, sıra rozeti, sayılar, aranızdaki mücadeleler ve kazanılmış rozetler. E-posta ve ayarlar yoktur. */
import { useCallback, useEffect, useState } from 'react';
import { Bag as Link } from './Dil.tsx';
import type { AcikProfil } from '../sunucu/arkadas.ts';
import { SEVIYE } from '../lib/seviye.ts';
import { sureMetni } from '../lib/tarih.ts';
import { Avatar, DURUM_AD, arkadasIslem, kisiAc } from './Kisi.tsx';
import { Amblem, amblemTuru } from './Amblem.tsx';
import { MadalyaRafi, MadalyaRozeti } from './Mucadele.tsx';

const AYLAR = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
const kisa = (iso: string) => { const t = new Date(iso); return `${t.getDate()} ${AYLAR[t.getMonth()].slice(0, 3)}`; };

export function OyuncuProfili({ rumuz }: { rumuz: string }) {
  const ç = useÇ();
  const [p, setP] = useState<AcikProfil | null | undefined>(undefined);
  const [benUye, setBenUye] = useState(false);
  const [mesaj, setMesaj] = useState('');
  const yukle = useCallback(() => fetch(`/api/oyuncu?rumuz=${encodeURIComponent(rumuz)}`, { cache: 'no-store' }).then((x) => x.json()).then((x) => { setP(x.profil ?? null); setBenUye(!!x.benUye); }).catch(() => setP(null)), [rumuz]);
  useEffect(() => {
    void yukle();
    window.addEventListener('ms:kisi-degisti', yukle);
    return () => window.removeEventListener('ms:kisi-degisti', yukle);
  }, [yukle]);

  if (p === undefined) return <p className="kucuk"><Ç>Yükleniyor…</Ç></p>;
  if (p === null) return <p className="kucuk"><Ç>Bu oyuncu bulunamadı.</Ç> <Link href="/sudoku-siralamasi"><Ç>Sıralamaya dön</Ç></Link></p>;
  if (p.iliski === 'ben') return <p className="kucuk"><Ç>Bu senin profilin.</Ç> <Link href="/profil"><Ç>Profiline git</Ç></Link></p>;

  const t = new Date(p.uyelik);
  const ekle = async () => { const r = await arkadasIslem('istek', p.rumuz); setMesaj(r.hata ?? ç('Arkadaşlık isteği gönderildi.')); };
  const kabul = async () => { const r = await arkadasIslem('yanitla', p.rumuz, { kabul: true }); setMesaj(r.hata ?? ç('Artık arkadaşsınız.')); };
  const misafir = !p.uye;
  const ara = p.aramizda;

  return (
    <div className="profil oyuncu-genis">
      <section className="kart profil-kahraman og-kahraman">
        <Avatar rumuz={p.rumuz} renk={p.renk} durum={p.durum} boyut={72} tur={amblemTuru(p.unvan.id, p.siraRozeti?.rozet.id)} />
        <div className="profil-kahraman-metin">
          <h2 className="h3 profil-ad">{p.rumuz}<MadalyaRozeti idler={p.madalyalar.map((m) => m.id)} /></h2>
          <div className="profil-haplar">
            <span className="hap" style={{ background: p.unvan.renk, paddingLeft: 7 }}><Amblem tur={amblemTuru(p.unvan.id)} boyut={16} /><Ç>{p.unvan.ad}</Ç></span>
            {p.siraRozeti && <span className="hap hap-acik" style={{ paddingLeft: 7 }} title={ç('Tüm zamanlar sıralamasında {0}.', p.siraRozeti.sira)}><Amblem tur={amblemTuru(null, p.siraRozeti.rozet.id)} boyut={16} /><Ç>{p.siraRozeti.rozet.ad}</Ç> · #{p.siraRozeti.sira}</span>}
          </div>
          <p className="kucuk"><Ç>{AYLAR[t.getMonth()]}</Ç> {t.getFullYear()}<Ç>&apos;ten beri oyuncu</Ç>{p.durum ? ` · ${DURUM_AD[p.durum]}` : ''}</p>
        </div>
        <button type="button" className="profil-noktalar" aria-label={ç('Daha fazla: engelle, bildir')} onClick={() => kisiAc(p.rumuz)}>•••</button>
      </section>

      {!misafir && (
        <div className="profil-eylemler">
          {p.iliski === 'yok' && <button type="button" className="dugme" disabled={!benUye} onClick={() => void ekle()}><Ç>Arkadaş olarak ekle</Ç></button>}
          {p.iliski === 'geldi' && <button type="button" className="dugme" onClick={() => void kabul()}><Ç>İsteği kabul et</Ç></button>}
          {p.iliski === 'gonderildi' && <span className="dugme dugme-gri" aria-disabled="true"><Ç>İstek gönderildi</Ç></span>}
          {p.iliski === 'arkadas' && <span className="dugme dugme-gri" aria-disabled="true"><Ç>✓ Arkadaşsınız</Ç></span>}
          {p.iliski !== 'engelledin' && <button type="button" className="dugme dugme-gri kirmizi-yazi" disabled={!benUye} onClick={() => kisiAc(p.rumuz, true)}><Ç>Mücadeleye davet et</Ç></button>}
          {p.iliski === 'engelledin' && <button type="button" className="dugme dugme-gri" onClick={() => kisiAc(p.rumuz)}><Ç>Engelledin · yönet</Ç></button>}
        </div>
      )}
      {!benUye && !misafir && <p className="kucuk og-not"><Ç>Arkadaş eklemek ve davet göndermek için</Ç> <Link href="/giris?kayit=1"><Ç>ücretsiz kaydol</Ç></Link>.</p>}
      {mesaj && <p role="status" className="kucuk og-not"><Ç>{mesaj}</Ç></p>}

      <dl className="profil-sayilar profil-sayilar-3">
        <div><dt><Ç>Toplam puan</Ç></dt><dd>{p.puan.toLocaleString('tr-TR')}</dd></div>
        <div><dt><Ç>Çözülen</Ç></dt><dd>{p.cozulen.toLocaleString('tr-TR')}</dd></div>
        <div><dt><Ç>Oda galibiyeti</Ç></dt><dd><Ç>{p.mucadele.kazanilan}</Ç></dd>{p.mucadele.oynanan > 0 && <small><Ç>{p.mucadele.oynanan}</Ç> odada</small>}</div>
      </dl>

      {ara && (
        <section className="kart profil-kart og-ara" aria-labelledby="ara-b">
          <div className="profil-baslik"><h3 id="ara-b"><Ç>Aranızdaki mücadeleler</Ç></h3><span className="kucuk">{ara.sen + ara.o} <Ç>maç</Ç></span></div>
          <div className="skor-buyuk"><span><small><Ç>Sen</Ç></small><b><Ç>{ara.sen}</Ç></b></span><i>–</i><span><small>{p.rumuz}</small><b><Ç>{ara.o}</Ç></b></span></div>
          <ul className="mac-liste">
            {ara.son.slice(0, 3).map((m, i) => (
              <li key={i}>
                <span className={`mac-sonuc ${m.kazanan === 'sen' ? 'kazandin' : m.kazanan === 'o' ? 'kaybettin' : ''}`}>{m.kazanan === 'sen' ? ç('Kazandın') : m.kazanan === 'o' ? 'Kaybettin' : m.kazanan ? ç('Başkası kazandı') : 'Bitmedi'}</span>
                <span className="kucuk">{SEVIYE[m.seviye as keyof typeof SEVIYE]?.ad ?? m.seviye} · {kisa(m.tarih)}</span>
                <b className="sayi">{m.benim != null ? sureMetni(m.benim) : '–'} / {m.onun != null ? sureMetni(m.onun) : '–'}</b>
              </li>
            ))}
          </ul>
        </section>
      )}

      <MadalyaRafi madalyalar={p.madalyalar} mac={p.mac} />

      {p.rozetler.length > 0 && (
        <section className="kart profil-kart og-rozet" aria-labelledby="rz-b">
          <div className="profil-baslik"><h3 id="rz-b"><Ç>Kazandığı rozetler</Ç></h3><span className="kucuk"><Ç>{p.rozetler.length}</Ç></span></div>
          <ul className="rozet-izgara">
            {p.rozetler.map((r) => <li key={r.id} className="var" title={r.aciklama}><span className="rozet-simge" aria-hidden="true"><Ç>{r.simge}</Ç></span><b><Ç>{r.ad}</Ç></b></li>)}
          </ul>
        </section>
      )}

      <p className="kucuk profil-gizlilik"><Ç>E-posta, ad soyad ve ayarlar başkasına görünmez.</Ç></p>
    </div>
  );
}
