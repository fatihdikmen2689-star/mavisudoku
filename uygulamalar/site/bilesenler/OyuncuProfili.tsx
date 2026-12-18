'use client';
/** Başkasının profili: unvan, sıra rozeti, sayılar, aranızdaki mücadeleler ve kazanılmış rozetler. E-posta ve ayarlar yoktur. */
import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import type { AcikProfil } from '../sunucu/arkadas.ts';
import { SEVIYE } from '../lib/seviye.ts';
import { sureMetni } from '../lib/tarih.ts';
import { Avatar, DURUM_AD, arkadasIslem, kisiAc } from './Kisi.tsx';
import { Amblem, amblemTuru } from './Amblem.tsx';
import { MadalyaRafi, MadalyaRozeti } from './Mucadele.tsx';

const AYLAR = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
const kisa = (iso: string) => { const t = new Date(iso); return `${t.getDate()} ${AYLAR[t.getMonth()].slice(0, 3)}`; };

export function OyuncuProfili({ rumuz }: { rumuz: string }) {
  const [p, setP] = useState<AcikProfil | null | undefined>(undefined);
  const [benUye, setBenUye] = useState(false);
  const [mesaj, setMesaj] = useState('');
  const yukle = useCallback(() => fetch(`/api/oyuncu?rumuz=${encodeURIComponent(rumuz)}`, { cache: 'no-store' }).then((x) => x.json()).then((x) => { setP(x.profil ?? null); setBenUye(!!x.benUye); }).catch(() => setP(null)), [rumuz]);
  useEffect(() => {
    void yukle();
    window.addEventListener('ms:kisi-degisti', yukle);
    return () => window.removeEventListener('ms:kisi-degisti', yukle);
  }, [yukle]);

  if (p === undefined) return <p className="kucuk">Yükleniyor…</p>;
  if (p === null) return <p className="kucuk">Bu oyuncu bulunamadı. <Link href="/sudoku-siralamasi">Sıralamaya dön</Link></p>;
  if (p.iliski === 'ben') return <p className="kucuk">Bu senin profilin. <Link href="/profil">Profiline git</Link></p>;

  const t = new Date(p.uyelik);
  const ekle = async () => { const r = await arkadasIslem('istek', p.rumuz); setMesaj(r.hata ?? 'Arkadaşlık isteği gönderildi.'); };
  const kabul = async () => { const r = await arkadasIslem('yanitla', p.rumuz, { kabul: true }); setMesaj(r.hata ?? 'Artık arkadaşsınız.'); };
  const misafir = !p.uye;
  const ara = p.aramizda;

  return (
    <div className="profil oyuncu-genis">
      <section className="kart profil-kahraman og-kahraman">
        <Avatar rumuz={p.rumuz} renk={p.renk} durum={p.durum} boyut={72} tur={amblemTuru(p.unvan.id, p.siraRozeti?.rozet.id)} />
        <div className="profil-kahraman-metin">
          <h2 className="h3 profil-ad">{p.rumuz}<MadalyaRozeti idler={p.madalyalar.map((m) => m.id)} /></h2>
          <div className="profil-haplar">
            <span className="hap" style={{ background: p.unvan.renk, paddingLeft: 7 }}><Amblem tur={amblemTuru(p.unvan.id)} boyut={16} />{p.unvan.ad}</span>
            {p.siraRozeti && <span className="hap hap-acik" style={{ paddingLeft: 7 }} title={`Tüm zamanlar sıralamasında ${p.siraRozeti.sira}.`}><Amblem tur={amblemTuru(null, p.siraRozeti.rozet.id)} boyut={16} />{p.siraRozeti.rozet.ad} · #{p.siraRozeti.sira}</span>}
          </div>
          <p className="kucuk">{AYLAR[t.getMonth()]} {t.getFullYear()}&apos;ten beri oyuncu{p.durum ? ` · ${DURUM_AD[p.durum]}` : ''}</p>
        </div>
        <button type="button" className="profil-noktalar" aria-label="Daha fazla: engelle, bildir" onClick={() => kisiAc(p.rumuz)}>•••</button>
      </section>

      {!misafir && (
        <div className="profil-eylemler">
          {p.iliski === 'yok' && <button type="button" className="dugme" disabled={!benUye} onClick={() => void ekle()}>Arkadaş olarak ekle</button>}
          {p.iliski === 'geldi' && <button type="button" className="dugme" onClick={() => void kabul()}>İsteği kabul et</button>}
          {p.iliski === 'gonderildi' && <span className="dugme dugme-gri" aria-disabled="true">İstek gönderildi</span>}
          {p.iliski === 'arkadas' && <span className="dugme dugme-gri" aria-disabled="true">✓ Arkadaşsınız</span>}
          {p.iliski !== 'engelledin' && <button type="button" className="dugme dugme-gri kirmizi-yazi" disabled={!benUye} onClick={() => kisiAc(p.rumuz, true)}>Mücadeleye davet et</button>}
          {p.iliski === 'engelledin' && <button type="button" className="dugme dugme-gri" onClick={() => kisiAc(p.rumuz)}>Engelledin · yönet</button>}
        </div>
      )}
      {!benUye && !misafir && <p className="kucuk og-not">Arkadaş eklemek ve davet göndermek için <Link href="/giris?kayit=1">ücretsiz kaydol</Link>.</p>}
      {mesaj && <p role="status" className="kucuk og-not">{mesaj}</p>}

      <dl className="profil-sayilar profil-sayilar-3">
        <div><dt>Toplam puan</dt><dd>{p.puan.toLocaleString('tr-TR')}</dd></div>
        <div><dt>Çözülen</dt><dd>{p.cozulen.toLocaleString('tr-TR')}</dd></div>
        <div><dt>Oda galibiyeti</dt><dd>{p.mucadele.kazanilan}</dd>{p.mucadele.oynanan > 0 && <small>{p.mucadele.oynanan} odada</small>}</div>
      </dl>

      {ara && (
        <section className="kart profil-kart og-ara" aria-labelledby="ara-b">
          <div className="profil-baslik"><h3 id="ara-b">Aranızdaki mücadeleler</h3><span className="kucuk">{ara.sen + ara.o} maç</span></div>
          <div className="skor-buyuk"><span><small>Sen</small><b>{ara.sen}</b></span><i>–</i><span><small>{p.rumuz}</small><b>{ara.o}</b></span></div>
          <ul className="mac-liste">
            {ara.son.slice(0, 3).map((m, i) => (
              <li key={i}>
                <span className={`mac-sonuc ${m.kazanan === 'sen' ? 'kazandin' : m.kazanan === 'o' ? 'kaybettin' : ''}`}>{m.kazanan === 'sen' ? 'Kazandın' : m.kazanan === 'o' ? 'Kaybettin' : m.kazanan ? 'Başkası kazandı' : 'Bitmedi'}</span>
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
          <div className="profil-baslik"><h3 id="rz-b">Kazandığı rozetler</h3><span className="kucuk">{p.rozetler.length}</span></div>
          <ul className="rozet-izgara">
            {p.rozetler.map((r) => <li key={r.id} className="var" title={r.aciklama}><span className="rozet-simge" aria-hidden="true">{r.simge}</span><b>{r.ad}</b></li>)}
          </ul>
        </section>
      )}

      <p className="kucuk profil-gizlilik">E-posta, ad soyad ve ayarlar başkasına görünmez.</p>
    </div>
  );
}
