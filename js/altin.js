/* Altın el yazısını telefonda döker: uygulamadaki hazır başlıklarla aynı yöntem (harf kalıbı, pah, ışık). Kişinin adı için kullanılır. */
window.ALTIN = (() => {
  'use strict';
  let yz = null;
  const yazi = () => yz || (yz = (async () => { const f = new FontFace('SiracEl', 'url(yazi/great-vibes.ttf)'); await f.load(); document.fonts.add(f); return true; })().catch(e => { yz = null; throw e; }));
  /* üç kutu bulanıklığı: gauss'a çok yakın ve hızlı */
  const bul = (a, w, h, s) => {
    const r = Math.max(1, Math.round(Math.sqrt(4 * s * s + 1) / 2 - .5)), n = 2 * r + 1; let x = a, y = new Float32Array(a.length);
    for (let t = 0; t < 3; t++) {
      for (let j = 0; j < h; j++) { const o = j * w; let q = 0; for (let i = -r; i <= r; i++) q += x[o + Math.min(w - 1, Math.max(0, i))]; for (let i = 0; i < w; i++) { y[o + i] = q / n; q += x[o + Math.min(w - 1, i + r + 1)] - x[o + Math.max(0, i - r)]; } }
      const z = new Float32Array(a.length);
      for (let i = 0; i < w; i++) { let q = 0; for (let j = -r; j <= r; j++) q += y[Math.min(h - 1, Math.max(0, j)) * w + i]; for (let j = 0; j < h; j++) { z[j * w + i] = q / n; q += y[Math.min(h - 1, j + r + 1) * w + i] - y[Math.max(0, j - r) * w + i]; } }
      x = z;
    }
    return x;
  };
  /* kare pencerede en büyük değer */
  const enb = (a, w, h, r) => {
    const gec = (src, len, adim, say, sat) => { const o = new Float32Array(src.length), q = new Int32Array(len); for (let s = 0; s < say; s++) { const b = s * sat; let i0 = 0, i1 = 0; for (let i = 0; i < len + r; i++) { if (i < len) { const v = src[b + i * adim]; while (i1 > i0 && src[b + q[i1 - 1] * adim] <= v) i1--; q[i1++] = i; } const c = i - r; if (c >= 0) { while (q[i0] < c - r) i0++; o[b + c * adim] = src[b + q[i0] * adim]; } } } return o; };
    return gec(gec(a, w, 1, h, w), h, w, w, 1);
  };
  /* harfin içinde kenara uzaklık */
  const uzak = (m, w, h) => {
    const d = new Float32Array(w * h), K = 1.4142; for (let i = 0; i < d.length; i++) d[i] = m[i] > .5 ? 1e6 : 0;
    for (let j = 1; j < h; j++) for (let i = 1; i < w - 1; i++) { const p = j * w + i; if (d[p]) d[p] = Math.min(d[p], d[p - 1] + 1, d[p - w] + 1, d[p - w - 1] + K, d[p - w + 1] + K); }
    for (let j = h - 2; j >= 0; j--) for (let i = w - 2; i > 0; i--) { const p = j * w + i; if (d[p]) d[p] = Math.min(d[p], d[p + 1] + 1, d[p + w] + 1, d[p + w + 1] + K, d[p + w - 1] + K); }
    return d;
  };
  const st = (a, b, x) => { const q = Math.min(1, Math.max(0, (x - a) / (b - a))); return q * q * (3 - 2 * q); };
  /* satirlar: yazı satırları; boy: ekrandaki harf boyu (px). Döner: {u: resim adresi, w, h} */
  async function dok(satirlar, boy) {
    await yazi(); const enCok = 2100, c = document.createElement('canvas'), x = c.getContext('2d', { willReadFrequently: true }); let F = boy * 5; const yt = () => x.font = `400 ${F}px SiracEl`;
    yt(); let en = Math.max(...satirlar.map(s => x.measureText(s).width)); if (en + F > enCok) { F *= enCok / (en + F); yt(); en = Math.max(...satirlar.map(s => x.measureText(s).width)); }
    const ps = F * .55, lh = F * 1.12; c.width = Math.ceil(en + ps * 2); c.height = Math.ceil(lh * satirlar.length + ps * 1.6); yt(); x.fillStyle = x.strokeStyle = '#fff'; x.lineWidth = F * .018; x.lineJoin = 'round'; x.textBaseline = 'alphabetic';
    satirlar.forEach((s, i) => { const y = ps * .8 + F * .86 + i * lh; x.fillText(s, ps, y); x.strokeText(s, ps, y); });
    let W = c.width, H = c.height; const g = x.getImageData(0, 0, W, H).data; let x0 = W, x1 = 0, y0 = H, y1 = 0;
    for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) if (g[(j * W + i) * 4 + 3] > 30) { if (i < x0) x0 = i; if (i > x1) x1 = i; if (j < y0) y0 = j; if (j > y1) y1 = j; }
    const pd = Math.round(F * .097); x0 = Math.max(0, x0 - pd); y0 = Math.max(0, y0 - pd); x1 = Math.min(W - 1, x1 + pd); y1 = Math.min(H - 1, y1 + pd); const w = x1 - x0 + 1, h = y1 - y0 + 1, a = new Float32Array(w * h);
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) a[j * w + i] = g[((j + y0) * W + i + x0) * 4 + 3] / 255;
    await new Promise(r => setTimeout(r, 0));
    const D = uzak(a, w, h); let dm = 0; for (const v of D) if (v > dm) dm = v; const m = Math.max(3, Math.floor(dm * 2.2) | 1), R = bul(enb(D, w, h, m >> 1), w, h, Math.max(2, m * .34)); let hh = new Float32Array(w * h);
    for (let i = 0; i < hh.length; i++) { const r = Math.max(R[i], 2.5), q = Math.min(1, D[i] / r); R[i] = r; hh[i] = Math.sqrt(Math.max(0, 1 - (1 - q) * (1 - q))) * r * .92; }
    await new Promise(r => setTimeout(r, 0));
    hh = bul(hh, w, h, Math.max(1.1, Math.min(3.2, dm * .1))); const o = x.createImageData(w, h), P = o.data;
    for (let j = 1; j < h - 1; j++) { const gol = 1.06 - .14 * j / h; for (let i = 1; i < w - 1; i++) {
      const p = j * w + i; if (a[p] < .004) continue; const gx = (hh[p - w + 1] + 2 * hh[p + 1] + hh[p + w + 1] - hh[p - w - 1] - 2 * hh[p - 1] - hh[p + w - 1]) / 8, gy = (hh[p + w - 1] + 2 * hh[p + w] + hh[p + w + 1] - hh[p - w - 1] - 2 * hh[p - w] - hh[p - w + 1]) / 8, nz = 1 / Math.sqrt(gx * gx + gy * gy + 1), u = 2 * nz * gy * nz, v = -2 * nz * gx * nz;
      const E = Math.min(1.2, Math.max(0, .24 + .62 * st(-.35, .45, u) + .3 * st(.55, .85, u) - .2 * Math.exp(-(((u - .3) / .1) ** 2)) + .22 * Math.exp(-(((u + .55) / .16) ** 2)) - .1 * v)), sp = Math.exp(-(((u - .72) / .13) ** 2 + ((v + .3) / .26) ** 2)) * .75, k = 1 - .36 * Math.exp(-((D[p] / 2) ** 2));
      for (let t = 0; t < 3; t++) { const kp = [.28, .14, .035][t], or = [.9, .64, .25][t], ac = [1, .91, .64][t]; let C = E < .55 ? kp + (or - kp) * E / .55 : or + (ac - or) * Math.min(1, (E - .55) / .5); C = (C + sp * [1, .96, .84][t]) * k * gol; P[p * 4 + t] = Math.min(1, Math.max(0, C)) * 255; }
      P[p * 4 + 3] = a[p] * 255; } }
    c.width = w; c.height = h; x.putImageData(o, 0, 0); const cw = Math.round(w / F * boy), s = Math.min(1, cw * 3 / w), k = document.createElement('canvas'); k.width = Math.round(w * s); k.height = Math.round(h * s); const y = k.getContext('2d'); y.imageSmoothingQuality = 'high'; y.drawImage(c, 0, 0, k.width, k.height);
    let u = k.toDataURL('image/webp', .86); if (!/^data:image\/webp/.test(u)) u = k.toDataURL('image/png'); return { u, w: cw, h: Math.round(cw * h / w) };
  }
  return { dok };
})();
