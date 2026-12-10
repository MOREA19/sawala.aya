import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import pngToIco from "png-to-ico";

const root = process.cwd();
const brandDir = path.join(root, "public", "brand");
const appDir = path.join(root, "src", "app");

const GRADIENT = {
  id: "brandGradient",
  stops: [
    { offset: 0, color: "#0B5A55" },
    { offset: 0.55, color: "#043D3A" },
    { offset: 1, color: "#00130F" },
  ],
};

const INVERSE_GRADIENT = {
  id: "brandGradient",
  stops: [
    { offset: 0, color: "#7FE7DB" },
    { offset: 0.5, color: "#19948B" },
    { offset: 1, color: "#0B5A55" },
  ],
};

const S_PATH =
  "M45.5 17.4C41.2 12.3 31.6 11.9 27.6 18.8c-3.8 6.5 2.7 9.9 9.7 11.7 7.5 2 12.4 7 9.3 13.5-3.1 6.6-13.2 6.4-18.1 1.2";

const gradientMarkup = (gradient) => `
    <linearGradient id="${gradient.id}" x1="10" y1="6" x2="54" y2="58" gradientUnits="userSpaceOnUse">
      ${gradient.stops.map((stop) => `<stop offset="${stop.offset}" stop-color="${stop.color}" />`).join("\n      ")}
    </linearGradient>`;

const markMarkup = (gradient, transform = "translate(4 6)") => `
    <g transform="${transform}">
      <path d="${S_PATH}" fill="none" stroke="url(#${gradient.id})" stroke-width="8.4" stroke-linecap="round" stroke-linejoin="round" />
    </g>`;

const lockupSvg = ({ inverse = false } = {}) => {
  const gradient = inverse ? INVERSE_GRADIENT : GRADIENT;
  const wordmark = inverse ? "#FFFFFF" : "#00130F";
  return `<svg width="1040" height="256" viewBox="0 0 260 64" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="sawala-title">
  <title id="sawala-title">sawala aya</title>
  <defs>${gradientMarkup(gradient)}
  </defs>${markMarkup(gradient)}
  <text x="66" y="40" font-family="Agrandir, Segoe UI, Arial, sans-serif" font-size="25" font-weight="500" letter-spacing="4.8" fill="${wordmark}">sawala aya</text>
</svg>
`;
};

const markSvg = ({ inverse = false, background = false } = {}) => {
  const gradient = inverse ? INVERSE_GRADIENT : GRADIENT;
  return `<svg width="512" height="512" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="sawala-mark-title">
  <title id="sawala-mark-title">SAWALA.AYA mark</title>
  <defs>${gradientMarkup(gradient)}
  </defs>
  ${background ? '<rect width="64" height="64" rx="15" fill="#00130F" />' : ""}
  <g transform="translate(1.5 4.5)">
    <path d="${S_PATH}" fill="none" stroke="url(#${gradient.id})" stroke-width="8.4" stroke-linecap="round" stroke-linejoin="round" />
  </g>
</svg>
`;
};

await mkdir(brandDir, { recursive: true });
await mkdir(appDir, { recursive: true });

const logoSvg = lockupSvg();
const logoInverseSvg = lockupSvg({ inverse: true });
const markLightSvg = markSvg();
const appIconSvg = markSvg({ inverse: true, background: true });

await Promise.all([
  writeFile(path.join(brandDir, "logo.svg"), logoSvg),
  writeFile(path.join(brandDir, "logo-inverse.svg"), logoInverseSvg),
  writeFile(path.join(brandDir, "logo-mark.svg"), markLightSvg),
  writeFile(path.join(appDir, "icon.svg"), appIconSvg),
]);

await Promise.all([
  sharp(Buffer.from(logoSvg))
    .resize(1040, 256)
    .png()
    .toFile(path.join(brandDir, "logo.png")),
  sharp(Buffer.from(logoInverseSvg))
    .resize(1040, 256)
    .png()
    .toFile(path.join(brandDir, "logo-inverse.png")),
  sharp(Buffer.from(markLightSvg))
    .resize(512, 512)
    .png()
    .toFile(path.join(brandDir, "logo-mark.png")),
  sharp(Buffer.from(appIconSvg))
    .resize(512, 512)
    .png()
    .toFile(path.join(appDir, "icon.png")),
  sharp(Buffer.from(appIconSvg))
    .resize(180, 180)
    .png()
    .toFile(path.join(appDir, "apple-icon.png")),
]);

const favicon16 = await sharp(Buffer.from(appIconSvg)).resize(16, 16).png().toBuffer();
const favicon32 = await sharp(Buffer.from(appIconSvg)).resize(32, 32).png().toBuffer();
const favicon48 = await sharp(Buffer.from(appIconSvg)).resize(48, 48).png().toBuffer();
const favicon = await pngToIco([favicon16, favicon32, favicon48]);
await writeFile(path.join(appDir, "favicon.ico"), favicon);

console.log("Brand assets generated in public/brand and src/app.");
