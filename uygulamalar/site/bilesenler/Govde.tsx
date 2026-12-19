/** Bütün dillerde aynı sayfa gövdesi: üst menü, hesap, alt bilgi, çerez bandı (Türkçe ve yabancı kök düzenler kullanır) */
import { Ust } from './Ust.tsx';
import { Alt } from './Alt.tsx';
import { CerezBandi } from './CerezBandi.tsx';
import { Olcum } from './Olcum.tsx';
import { KarsilasmayaDon } from './KarsilasmayaDon.tsx';
import { KisiMenusu } from './Kisi.tsx';
import { HataBildirPenceresi } from './HataBildir.tsx';
import { DilSaglayici } from './Dil.tsx';
import { ADSENSE_ISTEMCI, ANALYTICS_KIMLIK, ONAY_BETIGI } from '../lib/icerik/reklam.ts';
import { DIL } from '../lib/dil/ayar.ts';
import { arayuz } from '../lib/dil/arayuz.ts';
import { sozluk } from '../lib/dil/sozluk/index.ts';
import { dilAl } from '../sunucu/dil.ts';

export async function Govde({ children }: { children: React.ReactNode }) {
  const dil = await dilAl();
  return (
    <html lang={DIL[dil].hreflang}>
      <head>
        {(ADSENSE_ISTEMCI || ANALYTICS_KIMLIK) && <script dangerouslySetInnerHTML={{ __html: ONAY_BETIGI }} />}
        {ANALYTICS_KIMLIK && <script async src={`https://www.googletagmanager.com/gtag/js?id=${ANALYTICS_KIMLIK}`} />}
        {ANALYTICS_KIMLIK && <script dangerouslySetInnerHTML={{ __html: `gtag('js',new Date());gtag('config','${ANALYTICS_KIMLIK}');` }} />}
        {ADSENSE_ISTEMCI && <script async src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_ISTEMCI}`} crossOrigin="anonymous" />}
      </head>
      <body>
        <DilSaglayici dil={dil} sozluk={sozluk(dil)}>
          <a href="#icerik" className="atla">{arayuz(dil).genel.icerigeGec}</a>
          <Ust />
          <KarsilasmayaDon />
          <div id="icerik">{children}</div>
          <Alt />
          <KisiMenusu />
          <HataBildirPenceresi />
          <CerezBandi dil={dil} />
          <Olcum />
        </DilSaglayici>
      </body>
    </html>
  );
}
