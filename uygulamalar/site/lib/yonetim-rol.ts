/** Yönetim panelindeki roller ve her rolün yetkileri (sunucu ve arayüz aynı tabloyu kullanır) */
export type Rol = 'sahip' | 'yonetici' | 'moderator' | 'izleyici';
export const ROLLER: Rol[] = ['sahip', 'yonetici', 'moderator', 'izleyici'];
export const ROL_AD: Record<Rol, string> = { sahip: 'Sahip', yonetici: 'Yönetici', moderator: 'Moderatör', izleyici: 'İzleyici' };
export const rolMu = (r: unknown): r is Rol => typeof r === 'string' && (ROLLER as string[]).includes(r);

export type Yetki = 'gor' | 'rumuz' | 'sustur' | 'sikayet' | 'sonuc' | 'oda' | 'hesapSil' | 'kayit' | 'yoneticiler';
const H: Rol[] = ['sahip', 'yonetici', 'moderator', 'izleyici'], M: Rol[] = ['sahip', 'yonetici', 'moderator'], Y: Rol[] = ['sahip', 'yonetici'], S: Rol[] = ['sahip'];
export const YETKILER: { id: Yetki; ad: string; roller: Rol[] }[] = [
  { id: 'gor', ad: 'İstatistikleri, oyuncuları ve odaları görme', roller: H },
  { id: 'rumuz', ad: 'Rumuz değiştirme', roller: M },
  { id: 'sustur', ad: 'Sohbette susturma', roller: M },
  { id: 'sikayet', ad: 'Şikâyeti kapatma ve yeniden açma', roller: M },
  { id: 'sonuc', ad: 'Sonucu sıralamadan çıkarma', roller: M },
  { id: 'oda', ad: 'Oda kapatma', roller: M },
  { id: 'hesapSil', ad: 'Oyuncu hesabını silme', roller: Y },
  { id: 'kayit', ad: 'İşlem kaydını görme', roller: Y },
  { id: 'yoneticiler', ad: 'Yönetici ekleme ve rol verme', roller: S },
];
