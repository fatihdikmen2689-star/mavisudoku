/** Son hataları terminalde listeler: DATABASE_URL=... node uygulamalar/web/sunucu/hatalari-goster.ts */
import { veritabani } from './db.ts';
import { sonHatalar } from './hata-kaydi.ts';

const liste = await sonHatalar(await veritabani(), Number(process.argv[2]) || 30);
if (!liste.length) console.log('Kayıtlı hata yok.');
for (const h of liste) console.log(`${new Date(h.son).toLocaleString('tr-TR')}  ×${h.sayi}  [${h.kaynak}] ${h.adres ?? ''}  ${h.mesaj}`);
process.exit(0);
