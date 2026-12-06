import { build } from 'esbuild';
import { readFile, writeFile } from 'node:fs/promises';

const bundle = await build({
  entryPoints: ['offline/main.tsx'],
  outfile: 'offline.js',
  bundle: true,
  minify: true,
  platform: 'browser',
  target: ['es2020', 'safari15'],
  define: { 'process.env.NODE_ENV': '"production"' },
  tsconfig: 'tsconfig.json',
  write: false,
  legalComments: 'inline',
});
const css = await readFile('src/app/globals.css', 'utf8');
const js = bundle.outputFiles[0].text.replace(/<\/script/gi, '<\\/script');
await writeFile('public/matzpen-offline.html', `<!doctype html>
<html lang="he" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex">
  <title>מצפן יעלה ויבוא · בלי אינטרנט</title>
  <style>${css}</style>
</head>
<body>
  <main class="site-shell" id="app"></main>
  <noscript>פתח את הקובץ בדפדפן שתומך ב־JavaScript כדי להשתמש במצפן.</noscript>
  <script>${js}</script>
</body>
</html>`);
