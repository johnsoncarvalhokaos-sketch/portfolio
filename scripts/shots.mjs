// Sobe o dev server, salva screenshots de página inteira em shots/ nas larguras 1440 e 390, e derruba o servidor.
import { spawn } from 'node:child_process';
import { mkdir } from 'node:fs/promises';
import { chromium } from 'playwright';

const PORT = 4329;
const BASE = `http://localhost:${PORT}`;
const PAGES = ['/', '/cases/pfcs', '/archive'];
const WIDTHS = [1440, 390];

const server = spawn('npx', ['astro', 'dev', '--port', String(PORT)], { stdio: 'pipe', detached: true });
const stop = () => { try { process.kill(-server.pid); } catch {} };
process.on('exit', stop);

async function waitForServer() {
  for (let i = 0; i < 60; i++) {
    try { if ((await fetch(BASE)).ok) return; } catch {}
    await new Promise((r) => setTimeout(r, 500));
  }
  throw new Error(`dev server não respondeu em ${BASE}`);
}

try {
  await waitForServer();
  await mkdir('shots', { recursive: true });
  const browser = await chromium.launch();
  for (const width of WIDTHS) {
    const page = await browser.newPage({ viewport: { width, height: 900 }, deviceScaleFactor: 2 });
    for (const path of PAGES) {
      await page.goto(BASE + path, { waitUntil: 'networkidle' });
      const name = (path === '/' ? 'home' : path.slice(1).replaceAll('/', '-')) + `-${width}.png`;
      await page.screenshot({ path: `shots/${name}`, fullPage: true });
      console.log(`shots/${name}`);
    }
    await page.close();
  }
  await browser.close();
} finally {
  stop();
}
