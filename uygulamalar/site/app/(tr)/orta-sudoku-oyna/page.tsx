import { OynaSayfasi, seviyeMetaVerisi } from '../_seviye/sayfa.tsx';

export const revalidate = 300;
export const metadata = seviyeMetaVerisi('orta');
export default function Sayfa() { return <OynaSayfasi seviye="orta" />; }
