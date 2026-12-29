// SİRÂC bildirimini tek telefona gönderir. Dış paket kullanmaz. Kod, deponun gizli kutusundan (SIRAC_BILDIRIM) okunur ve hiçbir zaman ekrana yazılmaz.
import crypto from 'node:crypto';
import { readFileSync } from 'node:fs';
const b = s => Buffer.from(s, 'base64url'), hkdf = (tuz, ikm, bilgi, n) => Buffer.from(crypto.hkdfSync('sha256', ikm, tuz, bilgi, n));
export function sifrele(metin, u, a, tuz = crypto.randomBytes(16)) { // RFC 8291, aes128gcm
  const e = crypto.createECDH('prime256v1'); e.generateKeys(); const up = b(u), ep = e.getPublicKey(), ikm = hkdf(b(a), e.computeSecret(up), Buffer.concat([Buffer.from('WebPush: info\0'), up, ep]), 32);
  const c = crypto.createCipheriv('aes-128-gcm', hkdf(tuz, ikm, 'Content-Encoding: aes128gcm\0', 16), hkdf(tuz, ikm, 'Content-Encoding: nonce\0', 12)), g = Buffer.concat([c.update(Buffer.concat([Buffer.from(metin), Buffer.from([2])])), c.final(), c.getAuthTag()]), bas = Buffer.alloc(21); tuz.copy(bas); bas.writeUInt32BE(4096, 16); bas[20] = ep.length; return Buffer.concat([bas, ep, g]);
}
export function imza(adres, p, d, kim) { const x = b(p), k = crypto.createPrivateKey({ key: { kty: 'EC', crv: 'P-256', x: x.subarray(1, 33).toString('base64url'), y: x.subarray(33).toString('base64url'), d }, format: 'jwk' }), j = o => Buffer.from(JSON.stringify(o)).toString('base64url'), m = j({ typ: 'JWT', alg: 'ES256' }) + '.' + j({ aud: new URL(adres).origin, exp: Math.floor(Date.now() / 1000) + 36000, sub: kim }); return m + '.' + crypto.sign('sha256', Buffer.from(m), { key: k, dsaEncoding: 'ieee-p1363' }).toString('base64url'); }
// hangi saatte hangi bildirim: günde en fazla iki tane (cuma sabahı yerine cuma, kandilde gece yerine kandil)
export function turu(saat, simdi, gece) { const t = new Date(+simdi + 108e5), s = t.getUTCHours(), cuma = t.getUTCDay() === 5, g = t.toISOString().slice(0, 10), kandil = g in gece; if (saat === 's') return !cuma && s >= 6 && s < 13 ? ['s', g] : null; if (saat === 'c') return cuma && s < 16 ? ['c', g] : null; if (saat === 'm') return kandil && s >= 17 ? ['m', g] : null; if (saat === 'g') return !kandil && s >= 20 ? ['g', g] : null; return saat === 'deneme' ? ['g', g] : null; }
const CRON = { '47 5 * * *': 's', '47 7 * * 5': 'c', '47 16 * * *': 'm', '47 19 * * *': 'g' };
if (process.argv[1] && import.meta.url.endsWith(process.argv[1].split('/').pop())) {
  const kod = (process.env.SIRAC_BILDIRIM || '').trim(); if (!kod) { console.log('Bildirim kodu henüz eklenmemiş, gönderilmedi.'); process.exit(0); }
  let k; try { k = JSON.parse(b(kod).toString()); } catch { console.error('Kod okunamadı. Uygulamadan yeniden kopyalayıp yapıştır.'); process.exit(1); }
  const u = new URL(k.e); if (u.protocol !== 'https:' || !/(^|\.)(push\.apple\.com|googleapis\.com|push\.services\.mozilla\.com|notify\.windows\.com)$/.test(u.hostname)) { console.error('Bilinmeyen bildirim adresi.'); process.exit(1); }
  const gece = JSON.parse(readFileSync(new URL('./geceler.json', import.meta.url))), saat = CRON[process.env.CRON] || 'deneme', x = turu(saat, Date.now(), gece);
  if (!x || (saat !== 'deneme' && !String(k.n).includes(x[0]))) { console.log('Bu saatte gönderilecek bildirim yok.'); process.exit(0); }
  const r = await fetch(k.e, { method: 'POST', headers: { TTL: '7200', Urgency: 'normal', 'Content-Encoding': 'aes128gcm', 'Content-Type': 'application/octet-stream', Authorization: `vapid t=${imza(k.e, k.p, k.d, 'https://sametkarakasoglu-wq.github.io/sirac/')}, k=${k.p}` }, body: sifrele(JSON.stringify({ t: x[0], g: x[1] }), k.u, k.a) });
  if (r.ok) console.log('Gönderildi:', x[0]); else { console.error('Gönderilemedi:', r.status, (await r.text()).slice(0, 120), r.status === 410 || r.status === 404 ? 'Kod eskimiş, uygulamadan yeniden kopyala.' : ''); process.exit(1); }
}
