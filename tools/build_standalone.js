// Builds dist/standalone.html: the whole app in one file (scripts, styles, fonts and icon inlined, the
// Python worker started from a Blob, Pyodide loaded from jsDelivr). Used by the Streamlit wrapper,
// which cannot serve the separate JavaScript files with the right content type.
const fs = require('fs'), path = require('path');
const R = path.join(__dirname, '..'), rd = f => fs.readFileSync(path.join(R, f));
let html = rd('index.html').toString();
const safe = s => s.replace(/<\/script/gi, '<\\/script').replace(/<!--/g, '<\\!--');
html = html.replace(/<script src="([^"]+)"><\/script>/g, (m, src) => {
  let pre = '';
  if (src === 'js/runner.js') pre = '<script>window.__PYWORKER_SRC__ = ' + safe(JSON.stringify(rd('js/pyworker.js').toString())) + ';</script>\n';
  return pre + '<script>/* ' + src + ' */\n' + safe(rd(src).toString()) + '\n</script>';
});
html = html.replace(/url\((fonts\/[^)]+\.woff2)\)/g, (m, f) => 'url(data:font/woff2;base64,' + rd(f).toString('base64') + ')');
const icon = 'data:image/png;base64,' + rd('icons/icon-192.png').toString('base64');
html = html.replace('<link rel="manifest" href="manifest.webmanifest">', '')
  .replace('<link rel="icon" href="icons/icon-192.png">', `<link rel="icon" href="${icon}">`)
  .replace('<link rel="apple-touch-icon" href="icons/apple-touch-icon.png">', '');
if (/src="(js|data)\/|url\(fonts\//.test(html)) throw new Error('a local file reference was left in the bundle');
fs.mkdirSync(path.join(R, 'dist'), { recursive: true });
fs.writeFileSync(path.join(R, 'dist/standalone.html'), html);
console.log('wrote dist/standalone.html', Math.round(html.length / 1024) + ' KB');
