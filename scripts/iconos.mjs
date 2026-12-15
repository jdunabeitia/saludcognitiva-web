// Genera los iconos de la web (pestaña, Google, móviles) y la imagen para compartir en redes a partir del logo.
// Uso: node build.mjs && node scripts/iconos.mjs   (necesita Playwright). Los ficheros se guardan en static/ y se publican.
import fs from "node:fs";
import { createRequire } from "node:module";
const { chromium } = createRequire(import.meta.url)("playwright");
const svg = fs.readFileSync("dist/assets/favicon.svg", "utf8");
const b = await chromium.launch(); const p = await b.newPage();
const png = async (size, file, pad = 0, bg = "transparent") => {
  await p.setViewportSize({ width: size, height: size });
  await p.setContent(`<html><body style="margin:0;background:${bg}"><div style="width:${size}px;height:${size}px;display:grid;place-items:center">${svg.replace("<svg ", `<svg width="${size - pad * 2}" height="${size - pad * 2}" `)}</div></body></html>`);
  const buf = await p.screenshot({ omitBackground: bg === "transparent", type: "png" });
  fs.writeFileSync(file, buf); return buf;
};
const ico = [];
for (const s of [16, 32, 48]) ico.push([s, await png(s, `static/assets/icons/favicon-${s}.png`)]);
await png(180, "static/assets/icons/apple-touch-icon.png", 0, "#0d6b63");
await png(192, "static/assets/icons/icon-192.png");
await png(512, "static/assets/icons/icon-512.png");
await png(512, "static/assets/icons/icon-maskable-512.png", 56, "#0d6b63");
// favicon.ico con los PNG dentro (formato ICO con imágenes PNG)
const head = Buffer.alloc(6); head.writeUInt16LE(0, 0); head.writeUInt16LE(1, 2); head.writeUInt16LE(ico.length, 4);
let off = 6 + 16 * ico.length; const dir = [];
for (const [s, buf] of ico) { const e = Buffer.alloc(16); e.writeUInt8(s, 0); e.writeUInt8(s, 1); e.writeUInt16LE(1, 4); e.writeUInt16LE(32, 6); e.writeUInt32LE(buf.length, 8); e.writeUInt32LE(off, 12); off += buf.length; dir.push(e); }
fs.writeFileSync("static/favicon.ico", Buffer.concat([head, ...dir, ...ico.map(x => x[1])]));
// Imagen para compartir (1200 × 630)
await p.setViewportSize({ width: 1200, height: 630 });
const font = fs.readFileSync("static/assets/fonts.css", "utf8").replace(/url\((['"]?)fonts\//g, `url($1file://${process.cwd()}/static/assets/fonts/`);
await p.setContent(`<html><head><style>${font}</style></head><body style="margin:0">
<div style="width:1200px;height:630px;box-sizing:border-box;padding:70px 80px;background:linear-gradient(135deg,#0a4f49,#0d6b63 55%,#13857b);color:#fff;font-family:Outfit,Inter,sans-serif;display:flex;flex-direction:column;justify-content:space-between;position:relative;overflow:hidden">
<div style="position:absolute;right:-200px;top:-260px;width:520px;height:520px;border-radius:50%;background:rgba(255,106,61,.16)"></div>
<div style="display:flex;align-items:center;gap:22px;font-size:40px;font-weight:700">${svg.replace("<svg ", '<svg width="84" height="84" ')}Salud Cognitiva</div>
<div><div style="font-size:66px;font-weight:700;line-height:1.08;max-width:900px">Tu cerebro, explicado con claridad</div>
<div style="font-family:Inter,sans-serif;font-size:30px;margin-top:22px;color:#d7f3ee;max-width:950px">Memoria, atención y bienestar mental · Psicólogos y neuropsicólogos valorados cerca de ti · Gratis y en español</div></div>
<div style="font-family:Inter,sans-serif;font-size:26px;color:#ffb199;font-weight:600">saludcognitiva.es</div></div></body></html>`);
await p.waitForTimeout(300);
fs.writeFileSync("static/assets/og.jpg", await p.screenshot({ type: "jpeg", quality: 86 }));
await b.close();
console.log("Iconos e imagen para compartir generados.");
