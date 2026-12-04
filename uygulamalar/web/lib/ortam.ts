/**
 * Test sunucusu mu? SITE_URL gerçek alan adını (mavisudoku.com) göstermiyorsa ya da hiç yokken
 * Vercel'de çalışıyorsak test sayılır: arama motorlarına kapalı tutulur.
 */
export function testSunucusu(): boolean {
  const site = process.env.SITE_URL;
  if (!site) return !!process.env.VERCEL;
  return !site.includes('mavisudoku.com');
}
