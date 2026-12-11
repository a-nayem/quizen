/**
 * Rasterises the FINAL Quizen emblem (assets/brand/quizen-emblem.svg, the "overlap fixed" design)
 * into every PNG the app needs. Needs a local Chromium (set CHROME_BIN) - only run when the logo changes.
 *
 *   CHROME_BIN=/path/to/chrome node scripts/make-assets.js
 */
const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFileSync } = require('child_process');

const CHROME = process.env.CHROME_BIN || '/opt/pw-browsers/chromium';
const root = path.join(__dirname, '..');
const brand = path.join(root, 'assets', 'brand');
const out = path.join(root, 'assets');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'qz-assets-'));

const read = (f) => fs.readFileSync(path.join(brand, f), 'utf8');

const RENDER = 1024; // always render big, then crop + downscale (headless windows are shorter than requested)

/** render an svg string, scaled to `scale` of the canvas, onto `bg` ('transparent' allowed), output size x size */
function render({ svg, size, scale = 1, bg = 'transparent', file }) {
  const canvas = RENDER;
  const inner = Math.round(canvas * scale);
  const html = `<!doctype html><html><head><style>
    html,body{margin:0;padding:0;background:${bg};width:${canvas}px;height:${canvas}px;overflow:hidden}
    .w{width:${canvas}px;height:${canvas}px;display:flex;align-items:center;justify-content:center}
    svg{width:${inner}px;height:${inner}px;display:block}
  </style></head><body><div class="w">${svg}</div></body></html>`;
  const htmlPath = path.join(tmp, path.basename(file) + '.html');
  fs.writeFileSync(htmlPath, html);
  const transparent = bg === 'transparent';
  const raw = path.join(tmp, 'raw-' + file);
  execFileSync(
    CHROME,
    [
      '--headless=new',
      '--no-sandbox',
      '--disable-gpu',
      '--hide-scrollbars',
      '--force-device-scale-factor=1',
      `--window-size=${canvas},${canvas + 300}`,
      transparent ? '--default-background-color=00000000' : '--default-background-color=FF0B1020',
      `--screenshot=${raw}`,
      'file://' + htmlPath,
    ],
    { stdio: 'pipe' }
  );
  // crop to the canvas and downscale to the requested size (needs python3 + Pillow)
  execFileSync('python3', [
    '-c',
    `from PIL import Image;im=Image.open(${JSON.stringify(raw)}).convert('RGBA').crop((0,0,${canvas},${canvas}));` +
      `im=im.resize((${size},${size}),Image.LANCZOS);` +
      (transparent ? '' : "bg=Image.new('RGB',im.size,(11,16,32));bg.paste(im,mask=im.split()[3]);im=bg;") +
      `im.save(${JSON.stringify(path.join(out, file))})`,
  ]);
  console.log('wrote', file, `${size}x${size}`);
}

const full = read('quizen-emblem.svg');
const mark = read('quizen-mark.svg');
const bolt = read('quizen-bolt-mono.svg');

// App icon: full emblem filling the square on the brand background colour
render({ svg: full, size: 1024, scale: 1, bg: '#0B1020', file: 'icon.png' });
// Android adaptive icon: emblem inside the 66/108 safe zone, background colour supplied by app.json
render({ svg: full, size: 1024, scale: 0.667, bg: 'transparent', file: 'android-icon-foreground.png' });
render({ svg: bolt, size: 1024, scale: 0.55, bg: 'transparent', file: 'android-icon-monochrome.png' });
// Splash
render({ svg: full, size: 1024, scale: 1, bg: 'transparent', file: 'splash-icon.png' });
// In-app logos
render({ svg: full, size: 512, scale: 1, bg: 'transparent', file: 'logo-full.png' });
render({ svg: mark, size: 256, scale: 1, bg: 'transparent', file: 'logo-mark.png' });
render({ svg: full, size: 96, scale: 1, bg: '#0B1020', file: 'favicon.png' });

fs.rmSync(tmp, { recursive: true, force: true });
