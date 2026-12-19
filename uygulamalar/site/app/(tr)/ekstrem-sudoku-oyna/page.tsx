import { yerelMeta } from '../../../sunucu/meta.ts';
import { OynaSayfasi, seviyeMetaVerisi } from '../_seviye/sayfa.tsx';

export const dynamic = 'force-dynamic';
export const generateMetadata = () => yerelMeta(seviyeMetaVerisi('ekstrem'), '/ekstrem-sudoku-oyna');
export default function Sayfa() { return <OynaSayfasi seviye="ekstrem" />; }
