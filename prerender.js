import puppeteer from 'puppeteer';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const PORT = 54321;
const DIST_DIR = path.resolve(__dirname, 'dist');

const routes = [
  '/',
  '/about',
  '/projects',
  '/interaction',
  '/service',
  '/registration',
  '/donations',
  '/gallery',
  '/contact',
  '/members',
  '/board-of-members'
];

async function prerender() {
  console.log('Starting local server for pre-rendering...');
  const app = express();
  
  // Serve static files, falling back to index.html for SPA routing
  app.use(express.static(DIST_DIR));
  app.use((req, res) => {
    res.sendFile(path.join(DIST_DIR, 'index.html'));
  });

  const server = app.listen(PORT);

  console.log('Launching Puppeteer...');
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();

  for (const route of routes) {
    console.log(`Pre-rendering ${route} ...`);
    await page.goto(`http://localhost:${PORT}${route}`, { waitUntil: 'networkidle0' });
    
    // Wait an extra second for animations to settle
    await new Promise(resolve => setTimeout(resolve, 1000));

    let html = await page.evaluate(() => document.documentElement.outerHTML);
    html = `<!DOCTYPE html>\n<html lang="en">\n${html}\n</html>`;

    // Save to dist
    const routeDir = path.join(DIST_DIR, route === '/' ? '' : route);
    if (!fs.existsSync(routeDir)) {
      fs.mkdirSync(routeDir, { recursive: true });
    }
    
    fs.writeFileSync(path.join(routeDir, 'index.html'), html);
    console.log(`Saved ${routeDir}/index.html`);
  }

  // Also create a 404.html for GitHub Pages fallback
  fs.copyFileSync(path.join(DIST_DIR, 'index.html'), path.join(DIST_DIR, '404.html'));
  console.log('Saved 404.html fallback');

  await browser.close();
  server.close();
  console.log('Pre-rendering complete!');
}

prerender().catch(err => {
  console.error('Error during pre-rendering:', err);
  process.exit(1);
});
