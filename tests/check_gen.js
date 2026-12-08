// Runs every generator many times and sanity-checks the answers with independent methods.
global.window = {};
for (const f of ['c1','c2','c3','c4','c5','c6']) require('../data/' + f + '.js');
require('../js/gen.js');
const G = window.GEN, U = window.GEN_UTIL; let bad = 0;
const used = new Set(); for (const id in window.C) for (const it of window.C[id].items) if (it.k === 'gen') used.add(it.g);
for (const g of used) if (!G[g]) { bad++; console.log('MISSING generator', g); }
for (const g of Object.keys(G)) for (let i = 0; i < 400; i++) {
  const r = G[g]();
  if (!r.q || !r.a || !r.a.length || r.a.some(x => x === '' || /NaN|undefined/.test(x)) || /NaN|undefined/.test(r.q + r.why)) { bad++; console.log('BAD', g, r); break; }
  if (r.o && (r.ai < 0 || r.ai >= r.o.length)) { bad++; console.log('BAD mcq', g, r); break; }
  // independent re-checks
  const m = r.q.match(/\*\*([01 ]{8,9})\*\*/);
  if (g === 'bin2den' && parseInt(m[1].replace(/ /g,''),2) !== +r.a[0]) { bad++; console.log('bin2den', r); }
  if (g === 'twos2den') { const b = parseInt(m[1].replace(/ /g,''),2); if ((b > 127 ? b - 256 : b) !== +r.a[0]) { bad++; console.log('twos', r); } }
  if (g === 'sm2den') { const s = m[1].replace(/ /g,''); const v = parseInt(s.slice(1),2) * (s[0]==='1'?-1:1); if (v !== +r.a[0]) { bad++; console.log('sm', r); } }
}
// known examples from the learn text
if (U.railfence('WEAREDISCOVERED', 3) !== 'WECRERDSOEEAIVD') { bad++; console.log('railfence wrong'); }
if (U.rle('AAAABBBCCD') !== '4A3B2C1D') { bad++; console.log('rle wrong'); }
if (U.caesar('HELLO', 3) !== 'KHOOR') { bad++; console.log('caesar wrong'); }
console.log('generators used by content:', used.size, 'defined:', Object.keys(G).length, bad ? bad + ' problems' : 'OK');
process.exit(bad ? 1 : 0);
