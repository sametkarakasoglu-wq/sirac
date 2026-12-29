/* Vakte göre gökyüzü: yıldızlar, kayan yıldız ve güneş ışığı. Fotoğrafın üstünde ayrı, hafif bir katman. */
window.GOK = (() => {
  'use strict';
  const sakin = !!window.SAKIN;
  /* sahneler, fotoğraf parlaklığı, renk teması, yıldız miktarı, güneşin yeri (en, boy, büyüklük) ve rengi */
  const V = [
    { ad: 'İmsak', a: 'Seher vakitlerinde de istiğfar ederlerdi.|Zâriyât 18', s: ['g-imsak', 'bulut'], p: 1.35, t: 'tan', y: .22, g: [.45, .46, .9, '255,160,120', .26] },
    { ad: 'Güneş', a: 'Andolsun kuşluk vaktine.|Duhâ 1', s: ['g-gunes', 'safak'], p: 1.25, t: '', y: 0, g: [.48, .40, 1, '255,206,120', .34] },
    { ad: 'Öğle', a: 'Gündüzün güneş dönüp gecenin karanlığı bastırıncaya kadar (belli vakitlerde) namaz kıl; bir de sabah namazını.|İsrâ 78', s: ['g-ogle', 'suleymaniye'], p: 1.26, t: 'gun', y: 0, g: [.72, .40, 1, '235,244,255', .16] },
    { ad: 'İkindi', a: 'Güneşin doğuşundan önce de, batışından önce de Rabbini hamd ile tesbih et.|Kâf 39', s: ['g-ikindi', 'bulutisik'], p: 1.35, t: 'kahve', y: 0, g: [.51, .36, 1, '255,190,90', .32] },
    { ad: 'Akşam', a: 'İbret almak veya şükretmek dileyen kimseler için gece ile gündüzü birbiri ardınca getiren de O’dur.|Furkân 62', s: ['g-aksam', 'g-alaca'], p: 1.40, t: 'aksam', y: .12, g: [.45, .66, 1, '255,130,60', .30] },
    { ad: 'Yatsı', a: 'Biz yakın göğü, bir süsle, yıldızlarla süsledik.|Sâffât 6', s: ['yildiz', 'gok'], p: 1.60, t: '', y: 1, g: null }
  ];
  /* yer: katmanın konacağı kutu; calis(): çizim gerekiyor mu */
  function kur(yer, calis) {
    const g = document.createElement('i'), c = document.createElement('canvas'); g.className = 'gkg'; c.className = 'gky'; yer.append(g, c);
    const x = c.getContext('2d'); let i = -1, w = 0, h = 0, q = 1, L = [], K = null, sn = 0, bek = 3500, son = 0, gor = 0, hd = 0, bitti = false;
    const boy = () => { q = Math.min(1.6, devicePixelRatio || 1); w = yer.clientWidth; h = yer.clientHeight; c.width = Math.round(w * q); c.height = Math.round(h * q); };
    const dik = () => { L = Array.from({ length: 96 }, () => { const b = Math.random(); return { x: Math.random(), y: Math.pow(Math.random(), 1.35) * .62, r: .45 + b * b * b * 1.7, f: Math.random() * 6.28, v: .5 + Math.random() * 1.6, p: b > .93, m: Math.random() < .3 ? '255,226,190' : Math.random() < .5 ? '205,222,255' : '255,255,255' }; }); };
    const ciz = n => {
      if (bitti) return; if (!yer.isConnected) { bitti = true; return; } requestAnimationFrame(ciz);
      if (document.hidden || n - son < 31 || !calis()) return; const dt = Math.min(80, n - son); son = n;
      gor += (hd - gor) * Math.min(1, dt / 900); if (gor < .004 && hd === 0) { if (sn) { x.clearRect(0, 0, c.width, c.height); sn = 0; } return; } sn = 1;
      if (!w || c.width !== Math.round(yer.clientWidth * q)) boy(); x.setTransform(q, 0, 0, q, 0, 0); x.clearRect(0, 0, w, h); x.globalCompositeOperation = 'lighter';
      for (const s of L) {
        const a = gor * (1 - s.y / .66) * (.28 + .72 * Math.pow(.5 + .5 * Math.sin(n / 1000 * s.v + s.f), 2)); if (a < .02) continue; const X = s.x * w, Y = s.y * h;
        x.fillStyle = `rgba(${s.m},${a})`; x.beginPath(); x.arc(X, Y, s.r, 0, 6.29); x.fill();
        if (s.p) { const u = 5 + 7 * a, z = x.createRadialGradient(X, Y, 0, X, Y, u); z.addColorStop(0, `rgba(${s.m},${a * .5})`); z.addColorStop(1, `rgba(${s.m},0)`); x.fillStyle = z; x.beginPath(); x.arc(X, Y, u, 0, 6.29); x.fill(); x.strokeStyle = `rgba(${s.m},${a * .42})`; x.lineWidth = .7; x.beginPath(); x.moveTo(X - u, Y); x.lineTo(X + u, Y); x.moveTo(X, Y - u); x.lineTo(X, Y + u); x.stroke(); }
      }
      /* kayan yıldız */
      if (hd > .8) {
        if (!K && (bek -= dt) < 0) { const sag = Math.random() < .5; K = { x: w * (sag ? .15 + Math.random() * .35 : .55 + Math.random() * .35), y: h * (.04 + Math.random() * .14), a: (sag ? .42 : Math.PI - .42) + (Math.random() - .5) * .25, t: 0, s: 850 + Math.random() * 350, u: w * (.55 + Math.random() * .3) }; }
        if (K) {
          K.t += dt; const e = K.t / K.s; if (e >= 1) { K = null; bek = 6500 + Math.random() * 7500; } else {
            const yol = K.u * (1 - Math.pow(1 - e, 1.7)), X = K.x + Math.cos(K.a) * yol, Y = K.y + Math.sin(K.a) * yol, ky = Math.min(yol, 120) * (1 - e * .35), A = Math.sin(Math.PI * Math.min(1, e * 1.05)) * .95, X0 = X - Math.cos(K.a) * ky, Y0 = Y - Math.sin(K.a) * ky, z = x.createLinearGradient(X0, Y0, X, Y);
            z.addColorStop(0, 'rgba(180,205,255,0)'); z.addColorStop(.7, `rgba(215,228,255,${A * .45})`); z.addColorStop(1, `rgba(255,252,240,${A})`); x.strokeStyle = z; x.lineWidth = 1.7; x.lineCap = 'round'; x.beginPath(); x.moveTo(X0, Y0); x.lineTo(X, Y); x.stroke();
            const b = x.createRadialGradient(X, Y, 0, X, Y, 11); b.addColorStop(0, `rgba(255,250,235,${A})`); b.addColorStop(.3, `rgba(220,232,255,${A * .4})`); b.addColorStop(1, 'rgba(200,220,255,0)'); x.fillStyle = b; x.beginPath(); x.arc(X, Y, 11, 0, 6.29); x.fill();
          }
        }
      } else K = null;
    };
    dik(); requestAnimationFrame(ciz);
    return {
      sec(k) {
        if (k === i) return; i = k; const v = V[k], u = v && v.g; hd = v ? v.y : 0; bek = 2200;
        g.style.opacity = 0; setTimeout(() => { if (i !== k) return; if (!u) return; g.style.setProperty('--gx', u[0] * 100 + '%'); g.style.setProperty('--gy', u[1] * 100 + '%'); g.style.setProperty('--gb', u[2]); g.style.setProperty('--gc', u[3]); g.style.opacity = u[4]; }, sakin ? 0 : 900);
        if (sakin && v && v.y) { boy(); gor = hd; x.setTransform(q, 0, 0, q, 0, 0); x.clearRect(0, 0, w, h); for (const s of L) { x.fillStyle = `rgba(${s.m},${hd * (1 - s.y / .66) * .7})`; x.beginPath(); x.arc(s.x * w, s.y * h, s.r, 0, 6.29); x.fill(); } bitti = true; }
      },
      kapat() { bitti = true; g.remove(); c.remove(); }
    };
  }
  return { V, kur };
})();
