import { YasSayfasi, yasMetaVerisi } from '../../../bilesenler/YasSayfasi.tsx';

export const revalidate = 300;
export const metadata = yasMetaVerisi('4-5');
export default function Sayfa() { return <YasSayfasi dil="tr" yas="4-5" />; }
