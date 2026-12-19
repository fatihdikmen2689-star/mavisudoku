import { yerelMeta } from '../../../sunucu/meta.ts';
import { OynaSayfasi, seviyeMetaVerisi } from '../_seviye/sayfa.tsx';

export const revalidate = 300;
export const generateMetadata = () => yerelMeta(seviyeMetaVerisi('usta'), '/usta-sudoku-oyna');
export default function Sayfa() { return <OynaSayfasi seviye="usta" />; }
