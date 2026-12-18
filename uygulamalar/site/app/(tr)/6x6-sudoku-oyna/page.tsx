import { OynaSayfasi, seviyeMetaVerisi } from '../_seviye/sayfa.tsx';

export const revalidate = 300;
export const metadata = seviyeMetaVerisi('mini6');
export default function Sayfa() { return <OynaSayfasi seviye="mini6" />; }
