import { YasSayfasi, yasMetaVerisi } from '../../../bilesenler/YasSayfasi.tsx';

export const revalidate = 300;
export const metadata = yasMetaVerisi('8-10');
export default function Sayfa() { return <YasSayfasi dil="tr" yas="8-10" />; }
