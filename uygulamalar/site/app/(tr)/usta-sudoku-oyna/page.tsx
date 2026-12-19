import { yerelMeta } from '../../../sunucu/meta.ts';
import { OynaSayfasi, seviyeMetaVerisi } from '../_seviye/sayfa.tsx';

export const dynamic = 'force-dynamic';
export const generateMetadata = () => yerelMeta(seviyeMetaVerisi('usta'), '/usta-sudoku-oyna');
export default function Sayfa() { return <OynaSayfasi seviye="usta" />; }
