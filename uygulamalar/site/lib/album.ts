/**
 * Kübi çıkartma albümü (yalnızca çocuk modu: Mini 4×4 / 6×6).
 * Her farklı çocuk bulmacası 1 çıkartma verir; çıkartmalar sırayla 3 sayfaya yapışır.
 * Bir sayfa dolunca Kübi o sayfanın kostümünü kazanır (ve hemen giyer).
 * Albüm bu cihazda (localStorage) saklanır; hesap ya da sunucu gerekmez.
 * Metinler (adlar dahil): lib/dil/album.ts
 */

export type KostumId = 'bahce' | 'kasif' | 'uzay';
export type SayfaId = 'meyve' | 'hayvan' | 'uzay';

export interface Cikartma { id: string; svg: string }
export interface AlbumSayfasi { id: SayfaId; kostum: KostumId; renk: string; cikartmalar: Cikartma[] }

/** 64×64 düz çizimler (degrade yok). Sabit içerik, kullanıcı girdisi değil. */
/**
 * Albüm şimdilik kapalı (Fatih, 18 Aralık 2026: "gizle"). true yapınca albüm düğmesi,
 * Çözdün'deki çıkartma ve kostümler geri gelir; kod, metinler ve resimler duruyor.
 */
export const ALBUM_ACIK = false;

export const ALBUM: AlbumSayfasi[] = [
  {
    id: 'meyve',
    kostum: 'bahce',
    renk: '#3FAF4A',
    cikartmalar: [
      { id: 'elma', svg: "<path d=\"M32 18c-5-4-13-4-18 1-6 6-6 17-1 26 4 8 10 13 15 12 2 0 3-1 4-1s2 1 4 1c5 1 11-4 15-12 5-9 5-20-1-26-5-5-13-5-18-1Z\" fill=\"#E8343A\"/><path d=\"M50 45c-4 8-10 13-15 12-2 0-3-1-3-1s-1 1-4 1c-5 1-11-4-15-12 6 5 13 7 19 7s13-2 18-7Z\" fill=\"#B81F2B\"/><ellipse cx=\"21\" cy=\"28\" rx=\"4\" ry=\"7\" transform=\"rotate(20 21 28)\" fill=\"rgba(255,255,255,.55)\"/><path d=\"M32 19c0-5 1-9 4-12\" stroke=\"#6B3F1F\" stroke-width=\"3.2\" stroke-linecap=\"round\" fill=\"none\"/><path d=\"M35 12c4-5 11-6 15-4-2 5-9 8-15 4Z\" fill=\"#3FAF4A\"/>" },
      { id: 'muz', svg: "<path d=\"M12 20c-2 14 6 30 22 33 9 2 17-1 21-6-12 3-26-2-33-12-4-5-6-10-6-14Z\" fill=\"#FFD233\"/><path d=\"M55 47c-4 5-12 8-21 6-9-2-15-7-19-14 7 7 16 11 26 11 5 0 10-1 14-3Z\" fill=\"#E9A800\"/><path d=\"M17 24c1 6 5 12 10 16\" stroke=\"rgba(255,255,255,.55)\" stroke-width=\"3.4\" stroke-linecap=\"round\" fill=\"none\"/><path d=\"M10 14l2 7 4-1-2-7Z\" fill=\"#6B4A1F\"/><circle cx=\"55.5\" cy=\"46.5\" r=\"2.6\" fill=\"#5A3A17\"/>" },
      { id: 'uzum', svg: "<path d=\"M32 14c0-4 2-7 5-9\" stroke=\"#6B3F1F\" stroke-width=\"3\" stroke-linecap=\"round\" fill=\"none\"/><path d=\"M34 11c5-4 12-3 15 0-4 4-10 5-15 0Z\" fill=\"#3FAF4A\"/><circle cx=\"22\" cy=\"20\" r=\"6.4\" fill=\"#7E3FB4\"/><path d=\"M16 21a6.4 6.4 0 0 0 12 0\" fill=\"#5E2A8C\"/><circle cx=\"19.8\" cy=\"17.6\" r=\"1.8\" fill=\"rgba(255,255,255,.55)\"/><circle cx=\"32\" cy=\"18\" r=\"6.4\" fill=\"#7E3FB4\"/><path d=\"M26 19a6.4 6.4 0 0 0 12 0\" fill=\"#5E2A8C\"/><circle cx=\"29.8\" cy=\"15.6\" r=\"1.8\" fill=\"rgba(255,255,255,.55)\"/><circle cx=\"42\" cy=\"20\" r=\"6.4\" fill=\"#7E3FB4\"/><path d=\"M36 21a6.4 6.4 0 0 0 12 0\" fill=\"#5E2A8C\"/><circle cx=\"39.8\" cy=\"17.6\" r=\"1.8\" fill=\"rgba(255,255,255,.55)\"/><circle cx=\"17\" cy=\"30\" r=\"6.4\" fill=\"#7E3FB4\"/><path d=\"M11 31a6.4 6.4 0 0 0 12 0\" fill=\"#5E2A8C\"/><circle cx=\"14.8\" cy=\"27.6\" r=\"1.8\" fill=\"rgba(255,255,255,.55)\"/><circle cx=\"27\" cy=\"29\" r=\"6.4\" fill=\"#7E3FB4\"/><path d=\"M21 30a6.4 6.4 0 0 0 12 0\" fill=\"#5E2A8C\"/><circle cx=\"24.8\" cy=\"26.6\" r=\"1.8\" fill=\"rgba(255,255,255,.55)\"/><circle cx=\"37\" cy=\"29\" r=\"6.4\" fill=\"#7E3FB4\"/><path d=\"M31 30a6.4 6.4 0 0 0 12 0\" fill=\"#5E2A8C\"/><circle cx=\"34.8\" cy=\"26.6\" r=\"1.8\" fill=\"rgba(255,255,255,.55)\"/><circle cx=\"47\" cy=\"30\" r=\"6.4\" fill=\"#7E3FB4\"/><path d=\"M41 31a6.4 6.4 0 0 0 12 0\" fill=\"#5E2A8C\"/><circle cx=\"44.8\" cy=\"27.6\" r=\"1.8\" fill=\"rgba(255,255,255,.55)\"/><circle cx=\"22\" cy=\"39\" r=\"6.4\" fill=\"#7E3FB4\"/><path d=\"M16 40a6.4 6.4 0 0 0 12 0\" fill=\"#5E2A8C\"/><circle cx=\"19.8\" cy=\"36.6\" r=\"1.8\" fill=\"rgba(255,255,255,.55)\"/><circle cx=\"32\" cy=\"39\" r=\"6.4\" fill=\"#7E3FB4\"/><path d=\"M26 40a6.4 6.4 0 0 0 12 0\" fill=\"#5E2A8C\"/><circle cx=\"29.8\" cy=\"36.6\" r=\"1.8\" fill=\"rgba(255,255,255,.55)\"/><circle cx=\"42\" cy=\"39\" r=\"6.4\" fill=\"#7E3FB4\"/><path d=\"M36 40a6.4 6.4 0 0 0 12 0\" fill=\"#5E2A8C\"/><circle cx=\"39.8\" cy=\"36.6\" r=\"1.8\" fill=\"rgba(255,255,255,.55)\"/><circle cx=\"27\" cy=\"48\" r=\"6.4\" fill=\"#7E3FB4\"/><path d=\"M21 49a6.4 6.4 0 0 0 12 0\" fill=\"#5E2A8C\"/><circle cx=\"24.8\" cy=\"45.6\" r=\"1.8\" fill=\"rgba(255,255,255,.55)\"/><circle cx=\"37\" cy=\"48\" r=\"6.4\" fill=\"#7E3FB4\"/><path d=\"M31 49a6.4 6.4 0 0 0 12 0\" fill=\"#5E2A8C\"/><circle cx=\"34.8\" cy=\"45.6\" r=\"1.8\" fill=\"rgba(255,255,255,.55)\"/><circle cx=\"32\" cy=\"57\" r=\"6.4\" fill=\"#7E3FB4\"/><path d=\"M26 58a6.4 6.4 0 0 0 12 0\" fill=\"#5E2A8C\"/><circle cx=\"29.8\" cy=\"54.6\" r=\"1.8\" fill=\"rgba(255,255,255,.55)\"/>" },
      { id: 'portakal', svg: "<circle cx=\"32\" cy=\"36\" r=\"22\" fill=\"#FF8A1F\"/><path d=\"M54 36a22 22 0 0 1-44 0c4 9 12 14 22 14s18-5 22-14Z\" fill=\"#E86A00\"/><ellipse cx=\"23\" cy=\"27\" rx=\"5\" ry=\"7.5\" transform=\"rotate(30 23 27)\" fill=\"rgba(255,255,255,.55)\"/><circle cx=\"38\" cy=\"26\" r=\"1.2\" fill=\"#E86A00\"/><circle cx=\"44\" cy=\"34\" r=\"1.2\" fill=\"#E86A00\"/><circle cx=\"36\" cy=\"40\" r=\"1.2\" fill=\"#E86A00\"/><circle cx=\"28\" cy=\"44\" r=\"1.2\" fill=\"#E86A00\"/><circle cx=\"42\" cy=\"44\" r=\"1.2\" fill=\"#E86A00\"/><circle cx=\"20\" cy=\"38\" r=\"1.2\" fill=\"#E86A00\"/><circle cx=\"32\" cy=\"14.5\" r=\"2.4\" fill=\"#5B8F2A\"/><path d=\"M33 14c3-6 10-8 15-6-2 6-9 9-15 6Z\" fill=\"#3FAF4A\"/>" },
      { id: 'armut', svg: "<path d=\"M32 12c-6 0-8 6-9 12-1 5-8 9-9 18-1 9 7 16 18 16s19-7 18-16c-1-9-8-13-9-18-1-6-3-12-9-12Z\" fill=\"#9BCB3C\"/><path d=\"M50 42c1 9-7 16-18 16s-19-7-18-16c3 6 10 10 18 10s15-4 18-10Z\" fill=\"#6FA324\"/><ellipse cx=\"22.5\" cy=\"38\" rx=\"3.6\" ry=\"7\" transform=\"rotate(15 22.5 38)\" fill=\"rgba(255,255,255,.55)\"/><path d=\"M32 13c0-4 1-7 3-9\" stroke=\"#6B3F1F\" stroke-width=\"3\" stroke-linecap=\"round\" fill=\"none\"/><path d=\"M34 9c4-4 10-4 13-2-3 4-8 6-13 2Z\" fill=\"#3FAF4A\"/>" },
      { id: 'cilek', svg: "<path d=\"M32 59c-9-4-20-16-20-30 0-6 5-10 11-10 4 0 7 2 9 2s5-2 9-2c6 0 11 4 11 10 0 14-11 26-20 30Z\" fill=\"#FF3F6C\"/><path d=\"M52 30c-1 13-11 25-20 29-9-4-19-16-20-29 4 10 12 17 20 17s16-7 20-17Z\" fill=\"#D9234F\"/><ellipse cx=\"21\" cy=\"30\" rx=\"3.4\" ry=\"6\" transform=\"rotate(20 21 30)\" fill=\"rgba(255,255,255,.55)\"/><ellipse cx=\"26\" cy=\"28\" rx=\"1.3\" ry=\"1.9\" fill=\"#FFE07A\"/><ellipse cx=\"38\" cy=\"28\" rx=\"1.3\" ry=\"1.9\" fill=\"#FFE07A\"/><ellipse cx=\"32\" cy=\"35\" rx=\"1.3\" ry=\"1.9\" fill=\"#FFE07A\"/><ellipse cx=\"24\" cy=\"39\" rx=\"1.3\" ry=\"1.9\" fill=\"#FFE07A\"/><ellipse cx=\"40\" cy=\"39\" rx=\"1.3\" ry=\"1.9\" fill=\"#FFE07A\"/><ellipse cx=\"32\" cy=\"45\" rx=\"1.3\" ry=\"1.9\" fill=\"#FFE07A\"/><ellipse cx=\"28\" cy=\"51\" rx=\"1.3\" ry=\"1.9\" fill=\"#FFE07A\"/><ellipse cx=\"36\" cy=\"51\" rx=\"1.3\" ry=\"1.9\" fill=\"#FFE07A\"/><path d=\"M32 22l-6-8 6 3 1-9 3 9 7-3-5 8 9 1-9 4H24l-9-4Z\" fill=\"#3FAF4A\"/>" },
      { id: 'kiraz', svg: "<path d=\"M22 42c2-14 8-26 18-34M42 44c-2-14-3-26-2-36\" stroke=\"#5B8F2A\" stroke-width=\"2.6\" stroke-linecap=\"round\" fill=\"none\"/><path d=\"M40 8c6-4 14-2 17 2-5 4-12 4-17-2Z\" fill=\"#3FAF4A\"/><circle cx=\"21\" cy=\"46\" r=\"11\" fill=\"#D7263D\"/><path d=\"M10 46a11 11 0 0 0 22 0c-3 4-7 6-11 6s-8-2-11-6Z\" fill=\"#A4142A\"/><circle cx=\"17\" cy=\"42\" r=\"3\" fill=\"rgba(255,255,255,.55)\"/><circle cx=\"43\" cy=\"47\" r=\"11\" fill=\"#E8343A\"/><path d=\"M32 47a11 11 0 0 0 22 0c-3 4-7 6-11 6s-8-2-11-6Z\" fill=\"#B81F2B\"/><circle cx=\"39\" cy=\"43\" r=\"3\" fill=\"rgba(255,255,255,.55)\"/>" },
      { id: 'karpuz', svg: "<path d=\"M6 24h52a26 26 0 0 1-52 0Z\" fill=\"#2E9E4F\"/><path d=\"M10 24h44a22 22 0 0 1-44 0Z\" fill=\"#F4F8E6\"/><path d=\"M13 24h38a19 19 0 0 1-38 0Z\" fill=\"#FF4F5E\"/><path d=\"M13 24h38a19 19 0 0 1-1 6H14a19 19 0 0 1-1-6Z\" fill=\"#FF7480\"/><ellipse cx=\"22\" cy=\"31\" rx=\"1.4\" ry=\"2.2\" fill=\"#2B1B17\"/><ellipse cx=\"32\" cy=\"34\" rx=\"1.4\" ry=\"2.2\" fill=\"#2B1B17\"/><ellipse cx=\"42\" cy=\"31\" rx=\"1.4\" ry=\"2.2\" fill=\"#2B1B17\"/><ellipse cx=\"27\" cy=\"38\" rx=\"1.4\" ry=\"2.2\" fill=\"#2B1B17\"/><ellipse cx=\"37\" cy=\"38\" rx=\"1.4\" ry=\"2.2\" fill=\"#2B1B17\"/><ellipse cx=\"32\" cy=\"27\" rx=\"1.4\" ry=\"2.2\" fill=\"#2B1B17\"/>" },
    ],
  },
  {
    id: 'hayvan',
    kostum: 'kasif',
    renk: '#F0712C',
    cikartmalar: [
      { id: 'kedi', svg: "<path d=\"M13 30 12 10l14 9ZM51 30l1-20-14 9Z\" fill=\"#F2A65A\"/><path d=\"M15 24l-1-9 7 5ZM49 24l1-9-7 5Z\" fill=\"#FFC9D1\"/><ellipse cx=\"32\" cy=\"36\" rx=\"21\" ry=\"19\" fill=\"#F2A65A\"/><path d=\"M32 22c-3 0-4 4-4 7h8c0-3-1-7-4-7Z\" fill=\"#E0873A\"/><ellipse cx=\"32\" cy=\"44\" rx=\"10\" ry=\"7\" fill=\"#FFF3E4\"/><circle cx=\"24\" cy=\"35\" r=\"3.2\" fill=\"#1D2433\"/><circle cx=\"22.88\" cy=\"33.88\" r=\"1.1199999999999999\" fill=\"#fff\"/><circle cx=\"40\" cy=\"35\" r=\"3.2\" fill=\"#1D2433\"/><circle cx=\"38.88\" cy=\"33.88\" r=\"1.1199999999999999\" fill=\"#fff\"/><path d=\"M30 40h4l-2 2.4Z\" fill=\"#FF6F8A\"/><path d=\"M28 44q2 1.8 4 0\" stroke=\"#1D2433\" stroke-width=\"2.2\" stroke-linecap=\"round\" fill=\"none\"/><path d=\"M10 40l9 1M10 45l9-1M54 40l-9 1M54 45l-9-1\" stroke=\"#C9733A\" stroke-width=\"1.4\" stroke-linecap=\"round\"/><ellipse cx=\"18\" cy=\"42\" rx=\"3.6\" ry=\"2.4\" fill=\"#FF8FA3\" opacity=\".7\"/><ellipse cx=\"46\" cy=\"42\" rx=\"3.6\" ry=\"2.4\" fill=\"#FF8FA3\" opacity=\".7\"/>" },
      { id: 'kopek', svg: "<ellipse cx=\"32\" cy=\"34\" rx=\"19\" ry=\"19\" fill=\"#C68B59\"/><path d=\"M14 22c-6 2-8 14-4 22 3 4 7 2 8-2 1-6 0-14-4-20ZM50 22c6 2 8 14 4 22-3 4-7 2-8-2-1-6 0-14 4-20Z\" fill=\"#7A4E2D\"/><ellipse cx=\"32\" cy=\"43\" rx=\"11\" ry=\"9\" fill=\"#F3E1CC\"/><circle cx=\"25\" cy=\"32\" r=\"3.2\" fill=\"#1D2433\"/><circle cx=\"23.88\" cy=\"30.88\" r=\"1.1199999999999999\" fill=\"#fff\"/><circle cx=\"39\" cy=\"32\" r=\"3.2\" fill=\"#1D2433\"/><circle cx=\"37.88\" cy=\"30.88\" r=\"1.1199999999999999\" fill=\"#fff\"/><ellipse cx=\"32\" cy=\"39\" rx=\"4\" ry=\"3\" fill=\"#2B1B17\"/><path d=\"M28 45q4 3 8 0\" stroke=\"#2B1B17\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M30 46h4v4a2 2 0 0 1-4 0Z\" fill=\"#FF6F8A\"/><ellipse cx=\"20\" cy=\"40\" rx=\"3.6\" ry=\"2.4\" fill=\"#FF8FA3\" opacity=\".7\"/><ellipse cx=\"44\" cy=\"40\" rx=\"3.6\" ry=\"2.4\" fill=\"#FF8FA3\" opacity=\".7\"/>" },
      { id: 'tavsan', svg: "<ellipse cx=\"23\" cy=\"15\" rx=\"5.5\" ry=\"13\" fill=\"#F4F1F6\"/><ellipse cx=\"41\" cy=\"15\" rx=\"5.5\" ry=\"13\" fill=\"#F4F1F6\"/><ellipse cx=\"23\" cy=\"16\" rx=\"2.6\" ry=\"9\" fill=\"#FFC9D1\"/><ellipse cx=\"41\" cy=\"16\" rx=\"2.6\" ry=\"9\" fill=\"#FFC9D1\"/><ellipse cx=\"32\" cy=\"40\" rx=\"18\" ry=\"17\" fill=\"#F4F1F6\"/><path d=\"M50 40a18 17 0 0 1-36 0c4 8 10 12 18 12s14-4 18-12Z\" fill=\"#DCD6E2\"/><circle cx=\"25\" cy=\"38\" r=\"3.2\" fill=\"#1D2433\"/><circle cx=\"23.88\" cy=\"36.88\" r=\"1.1199999999999999\" fill=\"#fff\"/><circle cx=\"39\" cy=\"38\" r=\"3.2\" fill=\"#1D2433\"/><circle cx=\"37.88\" cy=\"36.88\" r=\"1.1199999999999999\" fill=\"#fff\"/><path d=\"M29.5 43h5l-2.5 2.6Z\" fill=\"#FF6F8A\"/><rect x=\"30\" y=\"47\" width=\"4\" height=\"4\" rx=\"1\" fill=\"#fff\" stroke=\"#C9C2D2\" stroke-width=\".8\"/><ellipse cx=\"19\" cy=\"45\" rx=\"3.6\" ry=\"2.4\" fill=\"#FF8FA3\" opacity=\".7\"/><ellipse cx=\"45\" cy=\"45\" rx=\"3.6\" ry=\"2.4\" fill=\"#FF8FA3\" opacity=\".7\"/>" },
      { id: 'ayi', svg: "<circle cx=\"16\" cy=\"18\" r=\"8\" fill=\"#8A5A36\"/><circle cx=\"48\" cy=\"18\" r=\"8\" fill=\"#8A5A36\"/><circle cx=\"16\" cy=\"18\" r=\"4\" fill=\"#D9A877\"/><circle cx=\"48\" cy=\"18\" r=\"4\" fill=\"#D9A877\"/><circle cx=\"32\" cy=\"35\" r=\"21\" fill=\"#8A5A36\"/><path d=\"M53 35a21 21 0 0 1-42 0c5 9 12 14 21 14s16-5 21-14Z\" fill=\"#714728\"/><ellipse cx=\"32\" cy=\"42\" rx=\"10\" ry=\"8\" fill=\"#E4BE92\"/><circle cx=\"24\" cy=\"32\" r=\"3.2\" fill=\"#1D2433\"/><circle cx=\"22.88\" cy=\"30.88\" r=\"1.1199999999999999\" fill=\"#fff\"/><circle cx=\"40\" cy=\"32\" r=\"3.2\" fill=\"#1D2433\"/><circle cx=\"38.88\" cy=\"30.88\" r=\"1.1199999999999999\" fill=\"#fff\"/><ellipse cx=\"32\" cy=\"39\" rx=\"3.6\" ry=\"2.6\" fill=\"#2B1B17\"/><path d=\"M26 44q3 2.7 6 0\" stroke=\"#1D2433\" stroke-width=\"2.2\" stroke-linecap=\"round\" fill=\"none\"/><ellipse cx=\"18\" cy=\"40\" rx=\"3.6\" ry=\"2.4\" fill=\"#FF8FA3\" opacity=\".7\"/><ellipse cx=\"46\" cy=\"40\" rx=\"3.6\" ry=\"2.4\" fill=\"#FF8FA3\" opacity=\".7\"/>" },
      { id: 'panda', svg: "<circle cx=\"15\" cy=\"17\" r=\"8\" fill=\"#22252B\"/><circle cx=\"49\" cy=\"17\" r=\"8\" fill=\"#22252B\"/><circle cx=\"32\" cy=\"35\" r=\"21\" fill=\"#FAFAFA\"/><path d=\"M53 35a21 21 0 0 1-42 0c5 9 12 14 21 14s16-5 21-14Z\" fill=\"#E3E6EC\"/><ellipse cx=\"23\" cy=\"33\" rx=\"6\" ry=\"7.5\" transform=\"rotate(25 23 33)\" fill=\"#22252B\"/><ellipse cx=\"41\" cy=\"33\" rx=\"6\" ry=\"7.5\" transform=\"rotate(-25 41 33)\" fill=\"#22252B\"/><circle cx=\"24\" cy=\"33\" r=\"2.6\" fill=\"#fff\"/><circle cx=\"40\" cy=\"33\" r=\"2.6\" fill=\"#fff\"/><ellipse cx=\"32\" cy=\"41\" rx=\"3.4\" ry=\"2.4\" fill=\"#22252B\"/><path d=\"M26 45q3 2.7 6 0\" stroke=\"#1D2433\" stroke-width=\"2.2\" stroke-linecap=\"round\" fill=\"none\"/><ellipse cx=\"17\" cy=\"42\" rx=\"3.6\" ry=\"2.4\" fill=\"#FF8FA3\" opacity=\".7\"/><ellipse cx=\"47\" cy=\"42\" rx=\"3.6\" ry=\"2.4\" fill=\"#FF8FA3\" opacity=\".7\"/>" },
      { id: 'tilki', svg: "<path d=\"M11 32 8 8l18 12ZM53 32l3-24-18 12Z\" fill=\"#F0712C\"/><path d=\"M13 25l-2-11 9 7ZM51 25l2-11-9 7Z\" fill=\"#3A2A22\"/><path d=\"M10 30c0-10 10-14 22-14s22 4 22 14c0 12-10 24-22 24S10 42 10 30Z\" fill=\"#F0712C\"/><path d=\"M10 32c4 6 12 6 16 4l6 18c-12 0-21-10-22-22ZM54 32c-4 6-12 6-16 4l-6 18c12 0 21-10 22-22Z\" fill=\"#FFF3E6\"/><circle cx=\"24\" cy=\"32\" r=\"3.2\" fill=\"#1D2433\"/><circle cx=\"22.88\" cy=\"30.88\" r=\"1.1199999999999999\" fill=\"#fff\"/><circle cx=\"40\" cy=\"32\" r=\"3.2\" fill=\"#1D2433\"/><circle cx=\"38.88\" cy=\"30.88\" r=\"1.1199999999999999\" fill=\"#fff\"/><ellipse cx=\"32\" cy=\"46\" rx=\"3.6\" ry=\"2.6\" fill=\"#2B1B17\"/><ellipse cx=\"19\" cy=\"39\" rx=\"3.6\" ry=\"2.4\" fill=\"#FF8FA3\" opacity=\".7\"/><ellipse cx=\"45\" cy=\"39\" rx=\"3.6\" ry=\"2.4\" fill=\"#FF8FA3\" opacity=\".7\"/>" },
      { id: 'penguen', svg: "<ellipse cx=\"32\" cy=\"36\" rx=\"20\" ry=\"23\" fill=\"#23304A\"/><path d=\"M12 38c-4 2-6 8-4 12 4-1 6-5 6-9ZM52 38c4 2 6 8 4 12-4-1-6-5-6-9Z\" fill=\"#23304A\"/><path d=\"M32 20c-8 0-13 6-13 12 0 4 2 6 2 9 0 8 5 15 11 15s11-7 11-15c0-3 2-5 2-9 0-6-5-12-13-12Z\" fill=\"#FFFFFF\"/><circle cx=\"26\" cy=\"31\" r=\"3.2\" fill=\"#1D2433\"/><circle cx=\"24.88\" cy=\"29.88\" r=\"1.1199999999999999\" fill=\"#fff\"/><circle cx=\"38\" cy=\"31\" r=\"3.2\" fill=\"#1D2433\"/><circle cx=\"36.88\" cy=\"29.88\" r=\"1.1199999999999999\" fill=\"#fff\"/><path d=\"M28 36h8l-4 5Z\" fill=\"#FF9F1C\"/><ellipse cx=\"25\" cy=\"58\" rx=\"5\" ry=\"2.6\" fill=\"#FF9F1C\"/><ellipse cx=\"39\" cy=\"58\" rx=\"5\" ry=\"2.6\" fill=\"#FF9F1C\"/><ellipse cx=\"21\" cy=\"38\" rx=\"3.6\" ry=\"2.4\" fill=\"#FF8FA3\" opacity=\".7\"/><ellipse cx=\"43\" cy=\"38\" rx=\"3.6\" ry=\"2.4\" fill=\"#FF8FA3\" opacity=\".7\"/>" },
      { id: 'baykus', svg: "<path d=\"M14 20 10 7l12 8ZM50 20l4-13-12 8Z\" fill=\"#8C6239\"/><ellipse cx=\"32\" cy=\"36\" rx=\"21\" ry=\"22\" fill=\"#A8774A\"/><ellipse cx=\"32\" cy=\"45\" rx=\"12\" ry=\"12\" fill=\"#E9D3B4\"/><path d=\"M24.5 42q2.5 2.4 5 0\" stroke=\"#C9A77D\" stroke-width=\"1.4\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M34.5 42q2.5 2.4 5 0\" stroke=\"#C9A77D\" stroke-width=\"1.4\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M29.5 48q2.5 2.4 5 0\" stroke=\"#C9A77D\" stroke-width=\"1.4\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M24.5 53q2.5 2.4 5 0\" stroke=\"#C9A77D\" stroke-width=\"1.4\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M34.5 53q2.5 2.4 5 0\" stroke=\"#C9A77D\" stroke-width=\"1.4\" fill=\"none\" stroke-linecap=\"round\"/><circle cx=\"23\" cy=\"28\" r=\"9\" fill=\"#FFF7E8\"/><circle cx=\"41\" cy=\"28\" r=\"9\" fill=\"#FFF7E8\"/><circle cx=\"23\" cy=\"28\" r=\"4.6\" fill=\"#1D2433\"/><circle cx=\"21.39\" cy=\"26.39\" r=\"1.6099999999999999\" fill=\"#fff\"/><circle cx=\"41\" cy=\"28\" r=\"4.6\" fill=\"#1D2433\"/><circle cx=\"39.39\" cy=\"26.39\" r=\"1.6099999999999999\" fill=\"#fff\"/><path d=\"M29 34h6l-3 5Z\" fill=\"#FF9F1C\"/>" },
    ],
  },
  {
    id: 'uzay',
    kostum: 'uzay',
    renk: '#7B6CF6',
    cikartmalar: [
      { id: 'roket', svg: "<path d=\"M24 50c-2 6 0 10 8 12 8-2 10-6 8-12Z\" fill=\"#FFB238\"/><path d=\"M28 50c-1 4 0 6 4 8 4-2 5-4 4-8Z\" fill=\"#FFE066\"/><path d=\"M22 34 12 44l2 8 10-6ZM42 34l10 10-2 8-10-6Z\" fill=\"#E8343A\"/><path d=\"M32 4c-10 8-12 22-10 46h20c2-24 0-38-10-46Z\" fill=\"#F4F7FB\"/><path d=\"M42 50H22c-1-12-1-22 1-30 1 12 3 22 9 26 6-4 8-14 9-26 2 8 2 18 1 30Z\" fill=\"#D8E1EE\"/><path d=\"M32 4c-5 4-8 9-9 15h18c-1-6-4-11-9-15Z\" fill=\"#E8343A\"/><circle cx=\"32\" cy=\"30\" r=\"6.5\" fill=\"#0066D6\"/><circle cx=\"32\" cy=\"30\" r=\"4.2\" fill=\"#7FC1FF\"/><circle cx=\"30.4\" cy=\"28.4\" r=\"1.4\" fill=\"#fff\"/>" },
      { id: 'gezegen', svg: "<circle cx=\"32\" cy=\"32\" r=\"17\" fill=\"#FFA94D\"/><path d=\"M49 32a17 17 0 0 1-34 0c4 7 10 10 17 10s13-3 17-10Z\" fill=\"#F07C2C\"/><path d=\"M17 27c6-2 24-2 30 0M16 35c6 2 26 2 32 0\" stroke=\"#F7C68A\" stroke-width=\"2.4\" stroke-linecap=\"round\" fill=\"none\"/><ellipse cx=\"25\" cy=\"24\" rx=\"4\" ry=\"2.6\" transform=\"rotate(-25 25 24)\" fill=\"rgba(255,255,255,.55)\"/><path d=\"M6 38c-3 4 10 6 26 2s28-12 26-16c-1-2-5-3-10-2\" stroke=\"#7B6CF6\" stroke-width=\"4\" stroke-linecap=\"round\" fill=\"none\"/><path d=\"M16 21c-6 1-10 3-10 5\" stroke=\"#7B6CF6\" stroke-width=\"4\" stroke-linecap=\"round\" fill=\"none\"/>" },
      { id: 'yildiz', svg: "<path d=\"M32 5l8 16 18 3-13 12 3 18-16-8-16 8 3-18L6 24l18-3Z\" fill=\"#FFD233\" stroke=\"#F5B400\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><circle cx=\"26\" cy=\"30\" r=\"2.8\" fill=\"#1D2433\"/><circle cx=\"25.02\" cy=\"29.02\" r=\"0.9799999999999999\" fill=\"#fff\"/><circle cx=\"38\" cy=\"30\" r=\"2.8\" fill=\"#1D2433\"/><circle cx=\"37.02\" cy=\"29.02\" r=\"0.9799999999999999\" fill=\"#fff\"/><path d=\"M26 36q3 2.7 6 0\" stroke=\"#1D2433\" stroke-width=\"2.2\" stroke-linecap=\"round\" fill=\"none\"/><ellipse cx=\"22\" cy=\"36\" rx=\"3.6\" ry=\"2.4\" fill=\"#FF8FA3\" opacity=\".7\"/><ellipse cx=\"42\" cy=\"36\" rx=\"3.6\" ry=\"2.4\" fill=\"#FF8FA3\" opacity=\".7\"/>" },
      { id: 'ay', svg: "<path d=\"M40 6a26 26 0 1 0 18 40A22 22 0 0 1 40 6Z\" fill=\"#FFE8A3\"/><path d=\"M58 46a26 26 0 0 1-48-6c6 10 16 15 28 14 8-1 14-4 20-8Z\" fill=\"#F5CD6B\"/><circle cx=\"22\" cy=\"22\" r=\"3\" fill=\"#F5CD6B\"/><circle cx=\"16\" cy=\"38\" r=\"2\" fill=\"#F5CD6B\"/><path d=\"M22 32q3 2 6 0M32 34q3 2 6 0\" stroke=\"#7A5A1E\" stroke-width=\"2\" stroke-linecap=\"round\" fill=\"none\"/><path d=\"M25.6 40q2.4 2.16 4.8 0\" stroke=\"#1D2433\" stroke-width=\"2.2\" stroke-linecap=\"round\" fill=\"none\"/><ellipse cx=\"20\" cy=\"38\" rx=\"3.6\" ry=\"2.4\" fill=\"#FF8FA3\" opacity=\".7\"/><text x=\"48\" y=\"18\" font-family=\"Inter,sans-serif\" font-weight=\"800\" font-size=\"10\" fill=\"#7B6CF6\">z</text><text x=\"54\" y=\"10\" font-family=\"Inter,sans-serif\" font-weight=\"800\" font-size=\"7\" fill=\"#7B6CF6\">z</text>" },
      { id: 'uzayli', svg: "<path d=\"M22 14 16 4M42 14l6-10\" stroke=\"#55C271\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><circle cx=\"16\" cy=\"4\" r=\"3.4\" fill=\"#FFD233\"/><circle cx=\"48\" cy=\"4\" r=\"3.4\" fill=\"#FFD233\"/><path d=\"M32 10c-13 0-20 9-20 20 0 14 10 26 20 26s20-12 20-26c0-11-7-20-20-20Z\" fill=\"#6BD686\"/><path d=\"M52 30c0 14-10 26-20 26S12 44 12 30c3 12 11 18 20 18s17-6 20-18Z\" fill=\"#48B864\"/><ellipse cx=\"24\" cy=\"31\" rx=\"6.2\" ry=\"7.6\" transform=\"rotate(-15 24 31)\" fill=\"#1D2433\"/><ellipse cx=\"40\" cy=\"31\" rx=\"6.2\" ry=\"7.6\" transform=\"rotate(15 40 31)\" fill=\"#1D2433\"/><circle cx=\"22\" cy=\"28\" r=\"2.2\" fill=\"#fff\"/><circle cx=\"38\" cy=\"28\" r=\"2.2\" fill=\"#fff\"/><path d=\"M24 44q4 3.6 8 0\" stroke=\"#1D2433\" stroke-width=\"2.2\" stroke-linecap=\"round\" fill=\"none\"/>" },
      { id: 'ufo', svg: "<path d=\"M22 30a10 10 0 0 1 20 0Z\" fill=\"#9ED8FF\"/><ellipse cx=\"29\" cy=\"24\" rx=\"2.6\" ry=\"3.6\" fill=\"rgba(255,255,255,.55)\"/><ellipse cx=\"32\" cy=\"34\" rx=\"26\" ry=\"9\" fill=\"#A7B3C7\"/><ellipse cx=\"32\" cy=\"31\" rx=\"20\" ry=\"5\" fill=\"#C9D3E2\"/><path d=\"M58 34c-2 5-13 9-26 9S8 39 6 34c4 3 14 5 26 5s22-2 26-5Z\" fill=\"#7E8BA3\"/><circle cx=\"16\" cy=\"36\" r=\"2.4\" fill=\"#FFD233\"/><circle cx=\"26\" cy=\"38\" r=\"2.4\" fill=\"#FF5A5F\"/><circle cx=\"38\" cy=\"38\" r=\"2.4\" fill=\"#4AD6A5\"/><circle cx=\"48\" cy=\"36\" r=\"2.4\" fill=\"#FFD233\"/><path d=\"M22 46l-6 12h32l-6-12Z\" fill=\"#FFE066\" opacity=\".45\"/>" },
      { id: 'dunya', svg: "<circle cx=\"32\" cy=\"32\" r=\"24\" fill=\"#3D8BFF\"/><path d=\"M18 18c5 1 8 4 7 9-1 4-6 4-7 8s3 8 1 11c-4-2-8-8-9-14 1-6 4-11 8-14ZM36 10c6 1 12 5 15 10-4 0-6 3-9 2-3-1-2-5-6-6-3-1-2-5 0-6ZM40 34c4-2 10 0 12 3-1 7-5 12-10 15-1-4 1-7-1-10-2-2-3-6-1-8Z\" fill=\"#4CC96B\"/><path d=\"M56 32a24 24 0 0 1-48 0c5 10 14 16 24 16s19-6 24-16Z\" fill=\"#000\" opacity=\".12\"/><ellipse cx=\"22\" cy=\"20\" rx=\"5\" ry=\"3\" transform=\"rotate(-35 22 20)\" fill=\"rgba(255,255,255,.55)\"/>" },
      { id: 'kuyruklu', svg: "<path d=\"M8 56 34 30M4 46l26-22M18 60l22-24\" stroke=\"#9ED8FF\" stroke-width=\"5\" stroke-linecap=\"round\" opacity=\".8\"/><path d=\"M8 56 34 30M18 60l22-24\" stroke=\"#FFFFFF\" stroke-width=\"1.6\" stroke-linecap=\"round\" opacity=\".8\"/><path d=\"M44 8l5 10 11 2-8 7 2 11-10-5-10 5 2-11-8-7 11-2Z\" fill=\"#FFD233\" stroke=\"#F5B400\" stroke-width=\"2\" stroke-linejoin=\"round\"/>" },
    ],
  },
];

export const SAYFA_BOYU = 8;
export const TOPLAM = ALBUM.length * SAYFA_BOYU;
export const KOSTUMLER: KostumId[] = ALBUM.map((s) => s.kostum);

/** i. çıkartma (0'dan) ve sayfası */
export function cikartmaBul(i: number): { cikartma: Cikartma; sayfa: AlbumSayfasi; sayfaNo: number; sira: number } {
  const sayfaNo = Math.floor(i / SAYFA_BOYU);
  const sayfa = ALBUM[sayfaNo];
  return { cikartma: sayfa.cikartmalar[i % SAYFA_BOYU], sayfa, sayfaNo, sira: i % SAYFA_BOYU };
}

export interface AlbumDurum {
  /** Çıkartma kazandıran bulmacaların kimlikleri (sırası çıkartma sırasıdır, en çok TOPLAM) */
  cozulen: string[];
  /** Kübi'nin giydiği kostüm */
  kostum: KostumId | null;
  /** Albüm açılmadan önce kazanılan yeni çıkartma sayısı */
  yeni: number;
}

const ANAHTAR = 'mavisudoku:album';
const OLAY = 'mavisudoku:album';
const BOS: AlbumDurum = { cozulen: [], kostum: null, yeni: 0 };

export function albumOku(): AlbumDurum {
  try {
    const v = JSON.parse(localStorage.getItem(ANAHTAR) || 'null') as Partial<AlbumDurum> | null;
    if (!v || typeof v !== 'object') return { ...BOS };
    const cozulen = Array.isArray(v.cozulen) ? v.cozulen.filter((x): x is string => typeof x === 'string').slice(0, TOPLAM) : [];
    const kazanilan = kazanilanKostumler(cozulen.length);
    const kostum = v.kostum && kazanilan.includes(v.kostum) ? v.kostum : null;
    const yeni = Math.max(0, Math.min(Number(v.yeni) || 0, cozulen.length));
    return { cozulen, kostum, yeni };
  } catch {
    return { ...BOS };
  }
}

function yaz(d: AlbumDurum) {
  try { localStorage.setItem(ANAHTAR, JSON.stringify(d)); } catch { /* gizli sekme vb. */ }
  try { window.dispatchEvent(new Event(OLAY)); } catch { /* yok */ }
}

/** Albüm değişince (bu sekmede ya da başka sekmede) çağrılır */
export function albumDinle(f: () => void): () => void {
  const depo = (e: StorageEvent) => { if (e.key === ANAHTAR) f(); };
  window.addEventListener(OLAY, f);
  window.addEventListener('storage', depo);
  return () => { window.removeEventListener(OLAY, f); window.removeEventListener('storage', depo); };
}

export const kazanilanKostumler = (n: number): KostumId[] => ALBUM.filter((_, i) => n >= (i + 1) * SAYFA_BOYU).map((s) => s.kostum);

export interface Kazanim {
  /** Kazanılan çıkartmanın sırası (0'dan) */
  i: number;
  /** Bu çıkartmayla sayfa doldu mu */
  sayfaDoldu: boolean;
}

/** Çözülen çocuk bulmacası için çıkartma ver. Aynı bulmaca ya da dolu albüm: null. */
export function cikartmaKazan(kimlik: string): Kazanim | null {
  const d = albumOku();
  if (d.cozulen.includes(kimlik) || d.cozulen.length >= TOPLAM) return null;
  const i = d.cozulen.length;
  const sayfaDoldu = (i + 1) % SAYFA_BOYU === 0;
  const kostum = sayfaDoldu ? ALBUM[Math.floor(i / SAYFA_BOYU)].kostum : d.kostum;
  yaz({ cozulen: [...d.cozulen, kimlik], kostum, yeni: d.yeni + 1 });
  return { i, sayfaDoldu };
}

export function albumGoruldu() {
  const d = albumOku();
  if (d.yeni) yaz({ ...d, yeni: 0 });
}

export function kostumSec(k: KostumId | null) {
  const d = albumOku();
  if (k && !kazanilanKostumler(d.cozulen.length).includes(k)) return;
  yaz({ ...d, kostum: k });
}
