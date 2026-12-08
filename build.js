// src/template.html + data/*.json → index.html (three.js 포함 단일 파일)
const fs = require('fs'), path = require('path'), esbuild = require('esbuild');
const root = __dirname, rd = f => fs.readFileSync(path.join(root, f), 'utf8');
let html = rd('src/template.html');
const app = html.match(/<script type="module">([\s\S]*?)<\/script>/)[1]
  .replace('__DATA__', () => rd('data/boundaries.json'))
  .replace('__STATS__', () => rd('data/population.json'));
const { outputFiles } = esbuild.buildSync({
  stdin: { contents: app, resolveDir: root, loader: 'js' },
  bundle: true, minify: true, format: 'iife', write: false,
});
const js = outputFiles[0].text.replace(/<\/script/g, '<\/script');
html = html.replace(/<script type="module">[\s\S]*?<\/script>/, () => '<script>' + js + '</script>');
fs.writeFileSync(path.join(root, 'index.html'), html);
console.log('index.html', (html.length / 1024).toFixed(0) + 'KB');
