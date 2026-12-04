/**
 * Video hikâye (tarayıcıda): sunucunun ürettiği 8 oyun havası pozu ritme göre oynatılır, üstüne konfeti yağar,
 * arkada kendi ürettiğimiz (telifsiz) kısa bir Ankara oyun havası girişi çalar: darbuka, kaşık ve saz benzeri ezgi.
 * 4 sn, 1080×1920; destekleyen tarayıcıda MP4 (sesli), değilse WebM.
 */
const KARE = 8, FPS = 30;
const BPM = 132, VURUS = 60 / BPM; // sn
const VURUS_SAYISI = 8;
const SURE_MS = Math.round((VURUS_SAYISI * VURUS + 0.55) * 1000);

export function videoDestekleniyor(): boolean {
  return typeof window !== 'undefined' && typeof MediaRecorder !== 'undefined' && !!HTMLCanvasElement.prototype.captureStream;
}

function bicimSec(sesli: boolean): { tur: string; uzanti: string } {
  const adaylar = sesli
    ? ['video/mp4;codecs=avc1.42E01E,mp4a.40.2', 'video/mp4;codecs=avc1.42E01E,opus', 'video/mp4;codecs=avc1,opus', 'video/mp4', 'video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm']
    : ['video/mp4;codecs=avc1.42E01E', 'video/mp4', 'video/webm;codecs=vp9', 'video/webm'];
  for (const tur of adaylar) if (MediaRecorder.isTypeSupported(tur)) return { tur, uzanti: tur.startsWith('video/mp4') ? 'mp4' : 'webm' };
  return { tur: '', uzanti: 'webm' };
}

/** Oyun havası girişini AudioContext üzerinde zamanlar (t0: başlangıç) */
function muzikCal(ctx: AudioContext, cikis: AudioNode, t0: number) {
  const ana = ctx.createGain(); ana.gain.value = 0.55; ana.connect(cikis);
  // Gürültü tamponu (tek, kaşık)
  const gurultu = ctx.createBuffer(1, ctx.sampleRate * 0.3, ctx.sampleRate);
  const g = gurultu.getChannelData(0); for (let i = 0; i < g.length; i++) g[i] = Math.random() * 2 - 1;

  const dum = (t: number, guc = 1) => {
    const o = ctx.createOscillator(), v = ctx.createGain();
    o.frequency.setValueAtTime(150, t); o.frequency.exponentialRampToValueAtTime(52, t + 0.18);
    v.gain.setValueAtTime(0.0001, t); v.gain.exponentialRampToValueAtTime(0.9 * guc, t + 0.005); v.gain.exponentialRampToValueAtTime(0.0001, t + 0.32);
    o.connect(v).connect(ana); o.start(t); o.stop(t + 0.35);
  };
  const tek = (t: number, guc = 0.5) => {
    const k = ctx.createBufferSource(); k.buffer = gurultu;
    const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 3200; f.Q.value = 1.2;
    const v = ctx.createGain(); v.gain.setValueAtTime(guc, t); v.gain.exponentialRampToValueAtTime(0.0001, t + 0.07);
    k.connect(f).connect(v).connect(ana); k.start(t); k.stop(t + 0.08);
    const o = ctx.createOscillator(), ov = ctx.createGain(); o.frequency.value = 820;
    ov.gain.setValueAtTime(guc * 0.35, t); ov.gain.exponentialRampToValueAtTime(0.0001, t + 0.05);
    o.connect(ov).connect(ana); o.start(t); o.stop(t + 0.06);
  };
  const kasik = (t: number) => {
    for (const d of [0, 0.028]) {
      const k = ctx.createBufferSource(); k.buffer = gurultu;
      const f = ctx.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = 5200;
      const v = ctx.createGain(); v.gain.setValueAtTime(0.32, t + d); v.gain.exponentialRampToValueAtTime(0.0001, t + d + 0.03);
      k.connect(f).connect(v).connect(ana); k.start(t + d); k.stop(t + d + 0.04);
    }
  };
  // Saz benzeri tel: iki testere dalga + alçak geçiren süzgeç, hızlı sönüm
  const saz = (t: number, midi: number, uzun = 0.22, guc = 0.18) => {
    const hz = 440 * 2 ** ((midi - 69) / 12);
    const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.setValueAtTime(3800, t); f.frequency.exponentialRampToValueAtTime(900, t + uzun);
    const v = ctx.createGain(); v.gain.setValueAtTime(0.0001, t); v.gain.exponentialRampToValueAtTime(guc, t + 0.006); v.gain.exponentialRampToValueAtTime(0.0001, t + uzun + 0.12);
    f.connect(v).connect(ana);
    for (const ayar of [-6, 7]) { const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = hz; o.detune.value = ayar; o.connect(f); o.start(t); o.stop(t + uzun + 0.15); }
  };

  // Darbuka: düm . tek tek | düm tek . tek  (2/4, sekizlikler)
  for (let v = 0; v < VURUS_SAYISI; v++) {
    const t = t0 + v * VURUS, s = VURUS / 2;
    if (v % 2 === 0) { dum(t); tek(t + s, 0.35); } else { tek(t, 0.5); tek(t + s, 0.4); }
    kasik(t + s * 0.5); kasik(t + s * 1.5);
  }
  // Ezgi (re majör, oynak): 16 sekizlik + bitiş
  const ezgi = [62, 66, 69, 66, 67, 66, 64, 62, 64, 67, 71, 69, 67, 66, 64, 66];
  ezgi.forEach((m, i) => saz(t0 + i * (VURUS / 2), m));
  const son = t0 + VURUS_SAYISI * VURUS;
  dum(son, 1.2); tek(son, 0.6); kasik(son);
  for (const m of [62, 66, 69, 74]) saz(son, m, 0.45, 0.12);
}

interface Parca { x: number; y: number; hiz: number; don: number; dHiz: number; renk: string; b: number; daire: boolean; salin: number }

export async function videoUret(api: string, ilerleme: (oran: number) => void): Promise<{ dosya: File; adres: string }> {
  // 1) Pozları al (4'erli paralel)
  const kareler: ImageBitmap[] = [];
  let gelen = 0;
  const al = async (k: number) => {
    const r = await fetch(`${api}${api.includes('?') ? '&' : '?'}kare=${k}`, { cache: 'no-store' });
    if (!r.ok) throw new Error((await r.json().catch(() => ({}))).hata ?? 'Görsel hazırlanamadı.');
    kareler[k] = await createImageBitmap(await r.blob());
    ilerleme((++gelen / KARE) * 0.4);
  };
  for (let k = 0; k < KARE; k += 4) await Promise.all([k, k + 1, k + 2, k + 3].filter((x) => x < KARE).map(al));

  // 2) Ses
  let ses: AudioContext | null = null, sesHedef: MediaStreamAudioDestinationNode | null = null;
  try {
    ses = new AudioContext();
    if (ses.state === 'suspended') await ses.resume();
    sesHedef = ses.createMediaStreamDestination();
  } catch { ses = null; }

  // 3) Tuval ve kayıt
  const tuval = document.createElement('canvas');
  tuval.width = 1080; tuval.height = 1920;
  const c = tuval.getContext('2d')!;
  const goruntu = tuval.captureStream(FPS);
  const akis = new MediaStream([...goruntu.getVideoTracks(), ...(sesHedef ? sesHedef.stream.getAudioTracks() : [])]);
  const { tur, uzanti } = bicimSec(!!sesHedef);
  const kayit = new MediaRecorder(akis, { ...(tur ? { mimeType: tur } : {}), videoBitsPerSecond: 6_000_000, audioBitsPerSecond: 128_000 });
  const parcalar: Blob[] = [];
  kayit.ondataavailable = (e) => { if (e.data.size) parcalar.push(e.data); };
  const bitti = new Promise<void>((tamam) => { kayit.onstop = () => tamam(); });

  const renkler = ['#FFC24B', '#7FB2FF', '#F28C28', '#FF6B8B', '#6FE3A2', '#FFFFFF'];
  const konfeti: Parca[] = Array.from({ length: 120 }, (_, i) => ({
    x: Math.random() * 1080, y: -Math.random() * 1900, hiz: 4 + Math.random() * 6, don: Math.random() * 6, dHiz: (Math.random() - 0.5) * 0.3,
    renk: renkler[i % renkler.length], b: 10 + Math.random() * 16, daire: i % 3 === 0, salin: Math.random() * 6,
  }));

  kayit.start(250);
  const bas = performance.now();
  if (ses && sesHedef) muzikCal(ses, sesHedef, ses.currentTime + 0.03);
  await new Promise<void>((tamam) => {
    const ciz = () => {
      const t = performance.now() - bas;
      // Poz ritme bağlı: her vuruşta bir sonraki poz; vuruşun son %25'inde kısa geçiş
      const konum = Math.min(t / 1000 / VURUS, VURUS_SAYISI - 0.01);
      const a = Math.floor(konum) % KARE, b = (a + 1) % KARE;
      const oran = Math.max(0, (konum % 1 - 0.75) / 0.25);
      c.globalAlpha = 1; c.drawImage(kareler[a], 0, 0);
      if (oran > 0) { c.globalAlpha = oran; c.drawImage(kareler[b], 0, 0); }
      c.globalAlpha = 1;
      // Konfeti: düşer, salınır, döner; vuruşlarda hafif hızlanır
      const nabiz = 1 + Math.max(0, 1 - (konum % 1) * 4) * 0.8;
      for (const p of konfeti) {
        p.y += p.hiz * nabiz; p.don += p.dHiz * nabiz; p.x += Math.sin(t / 350 + p.salin) * 1.6;
        if (p.y > 1940) { p.y = -30; p.x = Math.random() * 1080; }
        c.save(); c.translate(p.x, p.y); c.rotate(p.don); c.fillStyle = p.renk;
        if (p.daire) { c.beginPath(); c.arc(0, 0, p.b / 2.4, 0, Math.PI * 2); c.fill(); } else c.fillRect(-p.b / 2, -p.b / 5, p.b, p.b / 2.5);
        c.restore();
      }
      ilerleme(0.4 + Math.min(1, t / SURE_MS) * 0.6);
      if (t < SURE_MS) requestAnimationFrame(ciz); else tamam();
    };
    requestAnimationFrame(ciz);
  });
  kayit.stop();
  await bitti;
  akis.getTracks().forEach((t) => t.stop());
  await ses?.close().catch(() => null);
  kareler.forEach((k) => k.close());
  const blob = new Blob(parcalar, { type: tur.split(';')[0] || 'video/webm' });
  return { dosya: new File([blob], `mavisudoku-hikaye.${uzanti}`, { type: blob.type }), adres: URL.createObjectURL(blob) };
}
