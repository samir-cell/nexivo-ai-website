/**
 * Generates the Open Graph image (1200x630) and the Apple touch icon (180x180)
 * from HTML, using the locally installed Chrome browser via Playwright.
 *
 * Run with: npm run images
 * Requires: Chrome installed on the machine (channel: "chrome").
 */
import { chromium } from "@playwright/test";
import { mkdirSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";

const root = resolve(process.cwd());
const publicDir = join(root, "public");
mkdirSync(publicDir, { recursive: true });

const manrope = readFileSync(
  join(root, "node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2"),
).toString("base64");
const inter = readFileSync(
  join(root, "node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2"),
).toString("base64");

const fontFaces = `
  @font-face { font-family: "Manrope"; font-style: normal; font-weight: 200 800; src: url(data:font/woff2;base64,${manrope}) format("woff2-variations"); }
  @font-face { font-family: "Inter"; font-style: normal; font-weight: 100 900; src: url(data:font/woff2;base64,${inter}) format("woff2-variations"); }
`;

const markSvg = (size, light = false) => `
  <svg width="${size}" height="${size}" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M9 10.5h6.2a5.3 5.3 0 0 1 5.3 5.3v.7" stroke="${light ? "#171717" : "#F5A6B8"}" stroke-width="2.1" stroke-linecap="round"/>
    <path d="M20.5 16.5v.7a5.3 5.3 0 0 1-5.3 5.3H9" stroke="${light ? "#171717" : "#FAFAF8"}" stroke-width="2.1" stroke-linecap="round"/>
    <circle cx="8" cy="10.5" r="2.7" fill="${light ? "#EC8FA7" : "#F5A6B8"}"/>
    <circle cx="20.5" cy="21" r="2.7" fill="${light ? "#171717" : "#FAFAF8"}"/>
    <circle cx="8" cy="22.5" r="2.7" fill="${light ? "#EC8FA7" : "#F5A6B8"}"/>
  </svg>`;

const ogHtml = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<style>
  ${fontFaces}
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { width: 1200px; height: 630px; overflow: hidden; }
  body { position: relative; background: #FAFAF8; color: #171717; font-family: "Inter", sans-serif; }
  .grid { position: absolute; inset: 0; background-image: radial-gradient(rgba(23,23,23,.15) 1.3px, transparent 1.4px); background-size: 26px 26px; -webkit-mask-image: radial-gradient(ellipse 70% 95% at 88% 45%, #000 15%, transparent 78%); mask-image: radial-gradient(ellipse 70% 95% at 88% 45%, #000 15%, transparent 78%); }
  .glow { position: absolute; width: 520px; height: 520px; right: -120px; top: -180px; border-radius: 999px; background: #F5A6B8; opacity: .22; filter: blur(90px); }
  .wrap { position: absolute; inset: 0; padding: 58px 72px 56px; display: flex; flex-direction: column; justify-content: space-between; }
  .top { display: flex; align-items: center; justify-content: space-between; }
  .brand { display: flex; align-items: center; gap: 14px; }
  .brand-mark { width: 52px; height: 52px; border-radius: 16px; background: #171717; display: flex; align-items: center; justify-content: center; }
  .brand-name { font-family: "Manrope", sans-serif; font-weight: 800; font-size: 34px; letter-spacing: -0.045em; line-height: 1; }
  .brand-ai { background: #F5A6B8; font-family: "Inter", sans-serif; font-weight: 700; font-size: 15px; letter-spacing: .12em; padding: 5px 9px; border-radius: 7px; margin-left: 7px; vertical-align: 5px; }
  .tag { border: 1px solid #E6E6E3; background: rgba(255,255,255,.8); border-radius: 999px; padding: 11px 18px; font-size: 17px; font-weight: 600; display: flex; align-items: center; gap: 10px; }
  .dot { width: 9px; height: 9px; border-radius: 999px; background: #F5A6B8; }
  .middle { max-width: 820px; }
  .eyebrow { display: flex; align-items: center; gap: 11px; font-size: 15px; font-weight: 700; letter-spacing: .16em; text-transform: uppercase; color: #666; margin-bottom: 22px; }
  h1 { font-family: "Manrope", sans-serif; font-weight: 800; font-size: 84px; line-height: 0.98; letter-spacing: -0.052em; }
  .underline { position: relative; display: inline-block; }
  .underline svg { position: absolute; left: 0; bottom: -12px; width: 100%; height: 15px; }
  .sub { margin-top: 30px; font-size: 23px; line-height: 1.5; color: #555; max-width: 620px; }
  .bottom { display: flex; align-items: flex-end; justify-content: space-between; }
  .cta { display: inline-flex; align-items: center; gap: 12px; background: #F5A6B8; color: #171717; border-radius: 999px; padding: 17px 28px; font-weight: 700; font-size: 21px; box-shadow: 0 16px 34px -18px rgba(236,143,167,.95); }
  .domain { font-size: 19px; color: #666; font-weight: 600; letter-spacing: .01em; }
  .nodes { position: absolute; right: 74px; bottom: 160px; display: flex; align-items: center; gap: 0; }
  .node { width: 64px; height: 64px; border-radius: 20px; display: flex; align-items: center; justify-content: center; box-shadow: 0 20px 40px -22px rgba(23,23,23,.35); }
  .node.a { background: #fff; border: 1px solid #E6E6E3; transform: rotate(-5deg); }
  .node.b { background: #171717; color: #fff; transform: translateY(22px) rotate(3deg); margin-left: -8px; }
  .node.c { background: #F5A6B8; transform: translateY(-6px) rotate(6deg); margin-left: -8px; }
  .link { width: 26px; height: 2px; background: rgba(23,23,23,.22); transform: rotate(18deg); }
</style>
</head>
<body>
  <div class="grid"></div>
  <div class="glow"></div>
  <div class="wrap">
    <div class="top">
      <div class="brand">
        <div class="brand-mark">${markSvg(34)}</div>
        <div class="brand-name">Nexivo <span class="brand-ai">AI</span></div>
      </div>
      <div class="tag"><span class="dot"></span>AI automation · Pune, India</div>
    </div>
    <div class="middle">
      <div class="eyebrow"><span class="dot"></span>Practical AI automation</div>
      <h1>Automate Routine Work.<br/><span class="underline">Focus on What Matters.
        <svg viewBox="0 0 360 14" preserveAspectRatio="none"><path d="M4 10C82 3 154 4 228 7c50 2 86 3 128 0" fill="none" stroke="#6558E8" stroke-width="6" stroke-linecap="round"/></svg>
      </span></h1>
      <p class="sub">Practical AI automation for growing businesses.</p>
    </div>
    <div class="bottom">
      <div class="cta">Discuss Your Business <span style="font-size:24px;line-height:1">→</span></div>
      <div class="domain">nexivoai.com</div>
    </div>
  </div>
  <div class="nodes">
    <div class="node a"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#171717" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/></svg></div>
    <div class="link"></div>
    <div class="node b"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#FAFAF8" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg></div>
    <div class="link"></div>
    <div class="node c"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#171717" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg></div>
  </div>
</body>
</html>`;

const iconHtml = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { width: 180px; height: 180px; overflow: hidden; background: #171717; }
  .wrap { width: 180px; height: 180px; display: flex; align-items: center; justify-content: center; }
</style>
</head>
<body><div class="wrap">${markSvg(112)}</div></body>
</html>`;

const browser = await chromium.launch({ channel: "chrome", headless: true });

try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  await page.setContent(ogHtml, { waitUntil: "load" });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: join(publicDir, "og-image.png"), type: "png" });
  console.log("Created public/og-image.png (1200x630)");

  const iconPage = await browser.newPage({ viewport: { width: 180, height: 180 }, deviceScaleFactor: 1 });
  await iconPage.setContent(iconHtml, { waitUntil: "load" });
  await iconPage.screenshot({ path: join(publicDir, "apple-touch-icon.png"), type: "png" });
  console.log("Created public/apple-touch-icon.png (180x180)");
} finally {
  await browser.close();
}
