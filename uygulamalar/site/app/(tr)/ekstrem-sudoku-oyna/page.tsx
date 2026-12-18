import { OynaSayfasi, seviyeMetaVerisi } from '../_seviye/sayfa.tsx';

export const revalidate = 300;
export const metadata = seviyeMetaVerisi('ekstrem');
export default function Sayfa() { return <OynaSayfasi seviye="ekstrem" />; }
