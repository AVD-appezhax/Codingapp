// Question generators: endless fresh practice for calculation-style skills.
// Each returns {q, a:[accepted answers], why, [o, ai] for multiple choice, [num, tol] for numeric, [svg]}.
(function () {
  const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = arr => arr[Math.floor(Math.random() * arr.length)];
  const bin = (n, w = 8) => (n >>> 0).toString(2).padStart(w, '0').slice(-w);
  const hex = n => n.toString(16).toUpperCase();
  const sp = s => s.replace(/(.{4})(?=.)/g, '$1 '); // 10110011 -> 1011 0011
  const WORDS = ['BINARY', 'PYTHON', 'MEMORY', 'SECRET', 'ROUTER', 'BYTE', 'LOGIC', 'CACHE', 'PIXEL', 'SWITCH', 'ARRAY', 'ALGORITHM', 'NETWORK', 'COMPILER', 'PACKET', 'SERVER', 'CIPHER', 'STRING', 'MODEM', 'DEBUG'];
  const ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const shiftCh = (c, k) => ABC[(ABC.indexOf(c) + k + 26 * 4) % 26];
  const caesar = (w, k) => [...w].map(c => shiftCh(c, k)).join('');

  function twos(n) { return bin(n < 0 ? 256 + n : n); }
  function sm(n) { return (n < 0 ? '1' : '0') + bin(Math.abs(n), 7); }

  // Logic expressions as [text, fn]. Pearson style: AND, OR, NOT, brackets.
  const EXPR2 = [
    ['A AND B', (A, B) => A & B], ['A OR B', (A, B) => A | B], ['NOT A AND B', (A, B) => (1 - A) & B],
    ['NOT (A OR B)', (A, B) => 1 - (A | B)], ['NOT (A AND B)', (A, B) => 1 - (A & B)], ['A OR NOT B', (A, B) => A | (1 - B)]
  ];
  const EXPR3 = [
    ['(A AND B) OR C', (A, B, C) => (A & B) | C], ['A AND (B OR C)', (A, B, C) => A & (B | C)],
    ['NOT A OR (B AND C)', (A, B, C) => (1 - A) | (B & C)], ['(A OR B) AND NOT C', (A, B, C) => (A | B) & (1 - C)],
    ['NOT (A AND B) AND C', (A, B, C) => (1 - (A & B)) & C], ['(A AND NOT B) OR (B AND C)', (A, B, C) => (A & (1 - B)) | (B & C)]
  ];

  function pigpenSvg(word) {
    // Key used here (always shown with the question, as in the exam):
    // #-grid A-I, dotted #-grid J-R, X S-V (top,left,right,bottom), dotted X W-Z.
    const S = 26, out = [];
    [...word].forEach((ch, idx) => {
      const i = ABC.indexOf(ch), x0 = idx * (S + 8) + 4, y0 = 4, p = [];
      const L = (x1, y1, x2, y2) => p.push(`<line x1="${x0 + x1}" y1="${y0 + y1}" x2="${x0 + x2}" y2="${y0 + y2}"/>`);
      let dot = false;
      if (i < 18) {
        const j = i % 9, r = Math.floor(j / 3), c = j % 3; dot = i >= 9;
        if (r > 0) L(0, 0, S, 0); if (r < 2) L(0, S, S, S); if (c > 0) L(0, 0, 0, S); if (c < 2) L(S, 0, S, S);
      } else {
        const j = (i - 18) % 4; dot = i >= 22; const m = S / 2;
        if (j === 0) { L(0, 0, m, S * 0.75); L(m, S * 0.75, S, 0); }       // V opening up (top cell)
        if (j === 1) { L(0, 0, S * 0.75, m); L(S * 0.75, m, 0, S); }       // left cell: >
        if (j === 2) { L(S, 0, S * 0.25, m); L(S * 0.25, m, S, S); }       // right cell: <
        if (j === 3) { L(0, S, m, S * 0.25); L(m, S * 0.25, S, S); }       // bottom cell: ^
      }
      if (dot) p.push(`<circle cx="${x0 + S / 2}" cy="${y0 + S / 2}" r="2.6" class="dot"/>`);
      out.push(p.join(''));
    });
    const w = word.length * (S + 8) + 8;
    return `<svg class="pigpen" viewBox="0 0 ${w} ${S + 8}" width="${w * 1.4}" height="${(S + 8) * 1.4}" role="img" aria-label="Pigpen symbols">${out.join('')}</svg>`;
  }
  function pigpenKeySvg() {
    // Draw the four key grids with letters.
    const g = [], cell = 22;
    const T = (x, y, t) => g.push(`<text x="${x}" y="${y}">${t}</text>`);
    const ln = (a, b, c, d) => g.push(`<line x1="${a}" y1="${b}" x2="${c}" y2="${d}"/>`);
    [0, 1].forEach(k => {
      const ox = 6 + k * 80, oy = 6;
      ln(ox + cell, oy, ox + cell, oy + 3 * cell); ln(ox + 2 * cell, oy, ox + 2 * cell, oy + 3 * cell);
      ln(ox, oy + cell, ox + 3 * cell, oy + cell); ln(ox, oy + 2 * cell, ox + 3 * cell, oy + 2 * cell);
      for (let j = 0; j < 9; j++) T(ox + (j % 3) * cell + 7, oy + Math.floor(j / 3) * cell + 15 + (k ? -3 : 0), ABC[k * 9 + j] + (k ? '·' : ''));
    });
    [0, 1].forEach(k => {
      const ox = 170 + k * 80, oy = 6, s = 3 * cell;
      ln(ox, oy, ox + s, oy + s); ln(ox + s, oy, ox, oy + s);
      const L = ABC.slice(18 + k * 4, 22 + k * 4), d = k ? '·' : '';
      T(ox + s / 2 - 5, oy + 16, L[0] + d); T(ox + 6, oy + s / 2 + 5, L[1] + d); T(ox + s - 18, oy + s / 2 + 5, L[2] + d); T(ox + s / 2 - 5, oy + s - 6, L[3] + d);
    });
    return `<svg class="pigpen key" viewBox="0 0 330 78" width="330" height="78" role="img" aria-label="Pigpen key">${g.join('')}</svg>`;
  }

  function railfence(text, rails) {
    const rows = Array.from({ length: rails }, () => []); let r = 0, d = 1;
    for (const ch of text) { rows[r].push(ch); if (rails > 1) { if (r === 0) d = 1; else if (r === rails - 1) d = -1; r += d; } }
    return rows.map(x => x.join('')).join('');
  }
  function rle(s) { let o = '', i = 0; while (i < s.length) { let j = i; while (j < s.length && s[j] === s[i]) j++; o += (j - i) + s[i]; i = j; } return o; }

  // Small Python trace generators (answers computed here, not hand-written). 1CP2 Paper 1 shows code in Python.
  function traceLoop() {
    const a = R(1, 3), b = R(a + 2, a + 5), k = R(2, 4), start = R(0, 5), op = pick(['+', '*']);
    if (op === '+') {
      let t = start; for (let i = a; i <= b; i++) t += i * k;
      return { q: `What does this program display?`, code: `total = ${start}\nfor i in range(${a}, ${b + 1}):\n    total = total + i * ${k}\nprint(total)`, a: [String(t)], why: `range(${a}, ${b + 1}) gives ${a} to ${b} (it stops before ${b + 1}). Sum of i × ${k} = ${t - start}, plus the starting value ${start}.` };
    }
    let x = start || 1; for (let i = a; i <= b; i++) x = i % 3 === 0 ? x : x * 2;
    return { q: `What does this program display?`, code: `total = ${start || 1}\nfor i in range(${a}, ${b + 1}):\n    if i % 3 == 0:\n        total = total * 1\n    else:\n        total = total * 2\nprint(total)`, a: [String(x)], why: `total doubles for every i from ${a} to ${b} that is not a multiple of 3.` };
  }
  function traceWhile() {
    const v = pick([['// 2', n => Math.floor(n / 2), 1], ['- 3', n => n - 3, 0]]);
    const n0 = v[2] ? R(20, 100) : R(10, 30), lim = v[2] ? 1 : R(0, 4);
    let n = n0, c = 0;
    while (n > lim) { n = v[1](n); c++; }
    return { q: 'What two values are displayed? (give them on separate lines or separated by a space)', code: `n = ${n0}\ncount = 0\nwhile n > ${lim}:\n    n = n ${v[0]}\n    count = count + 1\nprint(count)\nprint(n)`, a: [c + '\n' + n, c + ' ' + n], why: `The loop runs ${c} time${c === 1 ? '' : 's'}, stopping when n is no longer greater than ${lim}; n ends at ${n}.` };
  }

  const G = {
    bin2den() { const n = R(1, 255); return { q: `Convert the 8-bit binary number **${sp(bin(n))}** to denary.`, a: [String(n)], why: `Place values 128 64 32 16 8 4 2 1. Add the columns with a 1: ${[128, 64, 32, 16, 8, 4, 2, 1].filter(v => n & v).join(' + ')} = ${n}.` }; },
    den2bin() { const n = R(1, 255); return { q: `Convert denary **${n}** to an 8-bit binary number.`, a: [bin(n)], why: `${n} = ${[128, 64, 32, 16, 8, 4, 2, 1].filter(v => n & v).join(' + ')} → ${sp(bin(n))}. Always give all 8 bits.`, bits: 8 }; },
    bin2hex() { const n = R(1, 255); return { q: `Convert **${sp(bin(n))}** to hexadecimal.`, a: [hex(n), hex(n).padStart(2, '0')], why: `Split into nibbles: ${bin(n).slice(0, 4)} = ${hex(n >> 4)}, ${bin(n).slice(4)} = ${hex(n & 15)}.` }; },
    hex2bin() { const n = R(16, 255); return { q: `Convert hexadecimal **${hex(n)}** to 8-bit binary.`, a: [bin(n)], why: `Each hex digit is one nibble: ${hex(n >> 4)} = ${bin(n >> 4, 4)}, ${hex(n & 15)} = ${bin(n & 15, 4)}.`, bits: 8 }; },
    den2hex() { const n = R(16, 255); return { q: `Convert denary **${n}** to hexadecimal.`, a: [hex(n)], why: `${n} ÷ 16 = ${n >> 4} remainder ${n & 15} → ${hex(n >> 4)}${hex(n & 15)}.` }; },
    ascii() {
      const c = R(0, 25), ch = ABC[c], mode = R(0, 2);
      if (mode === 0) return { q: `In ASCII, 'A' is 65 in denary. What is the denary code for '${ch}'?`, a: [String(65 + c)], why: `Letters are consecutive: '${ch}' is ${c} after 'A', so 65 + ${c} = ${65 + c}.` };
      if (mode === 1) return { q: `'A' is 1000001 in 7-bit ASCII. Give the 7-bit ASCII code for '${ch}'.`, a: [bin(65 + c, 7)], why: `65 + ${c} = ${65 + c} = ${bin(65 + c, 7)}. 7-bit ASCII uses 7 bits: 6 bits is not enough.`, bits: 7 };
      return { q: `In ASCII, 'a' is 97. Which character has the code ${97 + c}?`, a: [ABC[c].toLowerCase()], why: `${97 + c} − 97 = ${c}, so it is the letter ${c} places after 'a'.`, cs: 1 };
    },
    binAdd() { let a = R(10, 140), b = R(10, 255 - a); return { q: `Add these 8-bit binary numbers. Give the 8-bit result.\n\`\`\`\n  ${sp(bin(a))}\n+ ${sp(bin(b))}\n\`\`\``, a: [bin(a + b)], why: `${a} + ${b} = ${a + b} = ${sp(bin(a + b))}. Rules: 1+1 = 0 carry 1; 1+1+1 = 1 carry 1.`, bits: 8 }; },
    binAddOverflow() { let a = R(130, 250), b = R(256 - a + 1, 255); return { q: `Add these two 8-bit numbers. What 8 bits are stored in the 8-bit register? (Then think: what has happened?)\n\`\`\`\n  ${sp(bin(a))}\n+ ${sp(bin(b))}\n\`\`\``, a: [bin(a + b)], why: `${a} + ${b} = ${a + b}, which needs 9 bits (${bin(a + b, 9)}). Only the lower 8 bits fit: **overflow**, the result is too large for the number of bits available, so the stored value (${(a + b) & 255}) is wrong.`, bits: 8 }; },
    den2sm() { const n = -R(1, 127); return { q: `Represent **${n}** in 8-bit sign and magnitude.`, a: [sm(n)], why: `Sign bit 1 for negative, then ${-n} in 7 bits: ${bin(-n, 7)} → ${sp(sm(n))}.`, bits: 8 }; },
    sm2den() { const n = R(-127, 127) || -5; return { q: `**${sp(sm(n))}** is an 8-bit sign and magnitude number. Give its denary value.`, a: [String(n)], why: `First bit is the sign (${n < 0 ? '1 = negative' : '0 = positive'}) and is NOT a place value. The remaining 7 bits ${bin(Math.abs(n), 7)} = ${Math.abs(n)}.` }; },
    den2twos() { const n = -R(1, 128); return { q: `Represent **${n}** as an 8-bit two's complement number.`, a: [twos(n)], why: `+${-n} = ${bin(-n)}. Flip the bits and add 1 → ${sp(twos(n))}. Check: −128 + ${256 + n - 128} = ${n}.`, bits: 8 }; },
    twos2den() { const n = R(-128, 127) || -1; return { q: `**${sp(twos(n))}** is an 8-bit two's complement number. Give its denary value.`, a: [String(n)], why: `The leftmost column is worth −128. ${n < 0 ? `−128 + ${n + 128} = ${n}` : `It is 0, so the value is positive: ${n}`}.` }; },
    shiftLogical() {
      const n = R(1, 255), k = R(1, 3), left = R(0, 1);
      const r = left ? (n << k) & 255 : n >> k;
      return { q: `Perform a **logical ${left ? 'left' : 'right'} shift of ${k}** on ${sp(bin(n))}. Give the 8-bit result.`, a: [bin(r)], why: `Move every bit ${k} place${k > 1 ? 's' : ''} ${left ? 'left; bits falling off the left are lost' : 'right; bits falling off the right are lost'}, and 0s fill the gaps. ${left ? `Effect: multiplies by ${2 ** k} unless 1s fall off the end` : `Effect: integer division by ${2 ** k}`}.`, bits: 8 };
    },
    shiftArith() {
      const n = -R(2, 120), k = R(1, 2), r = n >> k;
      return { q: `${sp(twos(n))} is a two's complement number (${n}). Perform an **arithmetic right shift of ${k}**. Give the 8-bit result.`, a: [twos(r)], why: `Arithmetic right shift copies the sign bit into the gaps so the number stays negative: ${sp(twos(r))} = ${r} (÷${2 ** k}, rounding down). A logical shift would put 0s in and make it positive: a common exam slip.`, bits: 8 };
    },
    caesarEnc() { const w = pick(WORDS), k = R(1, 25); return { q: `Encrypt **${w}** with a Caesar cipher, shift **+${k}**.`, a: [caesar(w, k)], why: `Each letter moves ${k} places forward, wrapping Z → A: ${caesar(w, k)}.` }; },
    caesarDec() { const w = pick(WORDS), k = R(1, 25); return { q: `**${caesar(w, k)}** was encrypted with a Caesar cipher, shift +${k}. Decrypt it.`, a: [w], why: `Shift each letter ${k} places back (or ${26 - k} forward): ${w}.` }; },
    vigenere() {
      const w = pick(WORDS.filter(x => x.length <= 7)), key = pick(['KEY', 'CODE', 'LEMON', 'BIT', 'DATA']);
      const out = [...w].map((c, i) => shiftCh(c, ABC.indexOf(key[i % key.length]))).join('');
      return { q: `Encrypt **${w}** with the Vigenère cipher using the keyword **${key}** (A = shift 0, B = 1 … Z = 25).`, a: [out], why: `Repeat the key under the word: ${[...w].map((c, i) => key[i % key.length]).join('')}. Shifts ${[...w].map((c, i) => ABC.indexOf(key[i % key.length])).join(' ')} → ${out}.` };
    },
    railfence() { const w = pick(WORDS.filter(x => x.length >= 6)) + pick(['', 'S']), k = R(2, 3); return { q: `Encrypt **${w}** using the Rail Fence cipher with **${k} rails**.`, a: [railfence(w, k)], why: `Write it in a zigzag over ${k} rails, then read each rail left to right: ${railfence(w, k)}.` }; },
    pigpen() { const w = pick(WORDS.filter(x => x.length <= 6)); return { q: `Use the key to decrypt this Pigpen message.`, svg: pigpenKeySvg() + '<br>' + pigpenSvg(w), a: [w], why: `Each symbol is the shape of the letter's cell; a dot means the second grid. The message is ${w}. (Pigpen keys vary; the exam always gives you the one to use.)` }; },
    rleEncode() {
      const chars = pick(['WB', 'RGB', 'XO', 'AB']); let s = '', last = '';
      for (let i = 0; i < R(3, 5); i++) { let c; do c = pick([...chars]); while (c === last); last = c; s += c.repeat(R(1, 6)); }
      return { q: `Encode **${s}** using RLE in the format count then character (e.g. AAAB → 3A1B).`, a: [rle(s)], why: `Count each run in order: ${rle(s)}. Original ${s.length} characters, encoded ${rle(s).length}.` };
    },
    rleDecode() {
      const chars = pick(['WB', 'XO', 'RG']); let s = '', last = '';
      for (let i = 0; i < R(3, 4); i++) { let c; do c = pick([...chars]); while (c === last); last = c; s += c.repeat(R(2, 7)); }
      return { q: `Decode the RLE data **${rle(s)}** (count then character).`, a: [s], why: `Expand each pair: ${rle(s).match(/\d+\D/g).join(' ')} → ${s}.` };
    },
    imageSize() {
      const w = pick([8, 16, 20, 32, 40, 64, 100, 120]), h = pick([8, 10, 16, 20, 32, 50, 64]), d = pick([1, 2, 4, 8, 16, 24]);
      const bits = w * h * d, unit = R(0, 1);
      return unit ? { q: `An image is ${w} × ${h} pixels with a colour depth of ${d} bit${d > 1 ? 's' : ''}. Calculate the file size in **bytes** (ignore metadata).`, a: [String(bits / 8)], num: bits / 8, tol: 0.001, why: `${w} × ${h} × ${d} = ${bits} bits ÷ 8 = ${bits / 8} bytes. The ÷8 is the step most often missed (2025 report).` }
        : { q: `An image is ${w} × ${h} pixels with a colour depth of ${d} bit${d > 1 ? 's' : ''}. Calculate the file size in **bits**.`, a: [String(bits)], num: bits, tol: 0, why: `width × height × colour depth = ${w} × ${h} × ${d} = ${bits} bits.` };
    },
    imageSizeMiB() {
      const w = pick([1024, 2048, 1920, 4096]), h = pick([768, 1024, 1080, 2048]), d = pick([8, 16, 24, 32]);
      const mib = w * h * d / 8 / 1024 / 1024;
      return { q: `A photo is ${w} × ${h} pixels with ${d}-bit colour depth. Calculate its size in **mebibytes (MiB)**, to 2 decimal places.`, a: [mib.toFixed(2)], num: mib, tol: 0.006, why: `${w} × ${h} × ${d} = ${w * h * d} bits → ÷ 8 = ${w * h * d / 8} bytes → ÷ 1024 ÷ 1024 = ${mib.toFixed(2)} MiB. Use 1024, not 1000, for MiB.` };
    },
    soundSize() {
      const rate = pick([8000, 11025, 22050, 44100, 48000]), depth = pick([8, 16, 24]), secs = pick([2, 5, 10, 30, 60]), ch = pick([1, 2]);
      const bytes = rate * depth * secs * ch / 8, kib = bytes / 1024;
      return { q: `A ${ch === 1 ? 'mono' : 'stereo'} sound is recorded for ${secs} s at ${rate} Hz with a bit depth of ${depth}. Calculate the file size in **KiB** to 2 decimal places.`, a: [kib.toFixed(2)], num: kib, tol: 0.006, why: `sample rate × bit depth × seconds × channels = ${rate} × ${depth} × ${secs} × ${ch} = ${rate * depth * secs * ch} bits ÷ 8 = ${bytes} bytes ÷ 1024 = ${kib.toFixed(2)} KiB.` };
    },
    units() {
      const v = [
        () => { const n = pick([2, 3, 4, 5, 8]); return { q: `How many **bytes** are in ${n} KiB?`, a: [String(n * 1024)], num: n * 1024, tol: 0, why: `1 KiB = 1024 bytes, so ${n} × 1024 = ${n * 1024}.` }; },
        () => { const n = pick([2, 3, 4, 5, 8]); return { q: `How many **nibbles** are in ${n} bytes?`, a: [String(n * 2)], num: n * 2, tol: 0, why: `A nibble is 4 bits, so there are 2 in every byte: ${n} × 2 = ${n * 2}.` }; },
        () => { const n = pick([1, 2, 3]); return { q: `How many **bytes** are in ${n} TiB? Give the answer as a power of 1024 times ${n}, e.g. 2 × 1024^3`, a: [`${n} × 1024^4`, `${n}×1024^4`, `${n} x 1024^4`, `${n}*1024**4`, `${n} * 1024 ** 4`, String(n * 1024 ** 4)].concat(n === 1 ? ['1024^4'] : []), why: `1 TiB = 1024 GiB = 1024² MiB = 1024³ KiB = 1024⁴ bytes, so ${n} × 1024⁴ bytes. A common error is using 1024³ (that is GiB).` }; },
        () => { const n = pick([1, 2, 3, 4]); return { q: `How many **bits** are in ${n} MiB?`, a: [String(n * 8 * 1024 * 1024)], num: n * 8 * 1024 * 1024, tol: 0, why: `${n} × 1024 × 1024 bytes × 8 = ${n * 8 * 1024 * 1024} bits.` }; },
        () => { const n = pick([3, 5, 6, 10]); return { q: `Convert ${n * 1024 * 1024} bytes to **MiB**.`, a: [String(n)], num: n, tol: 0, why: `÷ 1024 = KiB, ÷ 1024 again = MiB: ${n}.` }; },
        () => { const n = pick([2, 4, 8]); return { q: `How many **MiB** are in ${n} GiB?`, a: [String(n * 1024)], num: n * 1024, tol: 0, why: `1 GiB = 1024 MiB.` }; },
        () => { const n = pick([16, 24, 40, 64]); return { q: `How many **bytes** is ${n} bits?`, a: [String(n / 8)], num: n / 8, tol: 0, why: `8 bits = 1 byte.` }; }
      ];
      return pick(v)();
    },
    transferTime() {
      const mb = pick([20, 50, 100, 250, 400, 600]), speed = pick([8, 10, 20, 25, 40, 50, 100]);
      const t = mb * 8 / speed;
      return { q: `How many seconds does it take to transfer a ${mb} MB file over a ${speed} Mbps connection? (1 MB = 10⁶ bytes; give the answer to 1 d.p. if needed)`, a: [String(+t.toFixed(1))], num: t, tol: 0.051, why: `${mb} × 10⁶ × 8 = ${mb * 8} × 10⁶ bits ÷ ${speed} × 10⁶ bits per second = ${+t.toFixed(2)} s. Speed is in BITS per second: multiply bytes by 8 first.` };
    },
    truthRow() {
      const three = R(0, 1), e = pick(three ? EXPR3 : EXPR2), A = R(0, 1), B = R(0, 1), C = R(0, 1);
      const r = three ? e[1](A, B, C) : e[1](A, B);
      return { q: `P = ${e[0]}. What is P when A = ${A}, B = ${B}${three ? `, C = ${C}` : ''}?`, a: [String(r)], o: ['0', '1'], ai: r, why: `Work out brackets first, then NOT, then AND, then OR. Result: ${r}.` };
    },
    truthTable() {
      const three = R(0, 1), e = pick(three ? EXPR3 : EXPR2), rows = [];
      for (let i = 0; i < (three ? 8 : 4); i++) { const A = three ? i >> 2 & 1 : i >> 1 & 1, B = three ? i >> 1 & 1 : i & 1, C = i & 1; rows.push(three ? e[1](A, B, C) : e[1](A, B)); }
      const head = three ? 'A B C' : 'A B', ins = rows.map((_, i) => three ? `${i >> 2 & 1} ${i >> 1 & 1} ${i & 1}` : `${i >> 1 & 1} ${i & 1}`);
      return { q: `Complete the output column of the truth table for **P = ${e[0]}**. Inputs are in the standard order:\n\`\`\`\n${head}\n${ins.join('\n')}\n\`\`\`\nType the ${rows.length} outputs top to bottom as one string, e.g. 0110.`, a: [rows.join('')], why: `Outputs: ${rows.join('')}. Fill each row by working out the bracket first.`, bits: rows.length };
    },
    logicStatement() {
      const sc = pick([
        ['An alarm (P) sounds when the door is open (A) AND either the system is armed (B) OR the panic button is pressed (C).', 'P = A AND (B OR C)', ['P = (A AND B) OR C', 'P = A OR (B AND C)', 'P = A AND B AND C']],
        ['A fan (P) turns on when it is hot (A) AND the window is NOT open (B).', 'P = A AND NOT B', ['P = NOT (A AND B)', 'P = A OR NOT B', 'P = NOT A AND B']],
        ['A light (P) is on if the switch is pressed (A) OR it is dark (B) AND someone is moving (C).', 'P = A OR (B AND C)', ['P = (A OR B) AND C', 'P = A AND B AND C', 'P = A OR B OR C']],
        ['A car will start (P) if the key is in (A) AND the brake is pressed (B), AND the seatbelt is NOT unfastened (C).', 'P = A AND B AND NOT C', ['P = A AND B AND C', 'P = (A OR B) AND NOT C', 'P = NOT (A AND B AND C)']],
        ['A door unlocks (P) when a valid card is shown (A) OR the correct PIN is entered (B), but NOT if the building is in lockdown (C).', 'P = (A OR B) AND NOT C', ['P = A OR (B AND NOT C)', 'P = (A AND B) OR NOT C', 'P = NOT (A OR B) AND C']]
      ]);
      const opts = [sc[1], ...sc[2]].sort(() => Math.random() - 0.5);
      return { q: sc[0] + ' Which logic statement is correct?', o: opts, ai: opts.indexOf(sc[1]), a: [sc[1]], why: `${sc[1]}. Brackets show which condition groups together; "but NOT" is AND NOT.` };
    },
    bubblePass() {
      const a = []; while (a.length < R(5, 6)) { const v = R(1, 30); if (!a.includes(v)) a.push(v); }
      const b = a.slice(); let sw = 0; for (let i = 0; i < b.length - 1; i++) if (b[i] > b[i + 1]) { [b[i], b[i + 1]] = [b[i + 1], b[i]]; sw++; }
      return { q: `Bubble sort into ascending order: **${a.join(' ')}**. Give the list after the FIRST pass (numbers separated by spaces).`, a: [b.join(' ')], why: `Compare each adjacent pair left to right, swapping if the left is bigger (${sw} swap${sw === 1 ? '' : 's'}). The largest value ends in its final place: ${b.join(' ')}.` };
    },
    binarySteps() {
      const a = []; let v = R(1, 6); while (a.length < R(9, 12)) { a.push(v); v += R(2, 9); }
      const findIt = R(0, 3) > 0, t = findIt ? pick(a) : a[R(1, a.length - 2)] + 1;
      let lo = 0, hi = a.length - 1; const seen = [];
      while (lo <= hi) { const m = Math.floor((lo + hi) / 2); seen.push(a[m]); if (a[m] === t) break; if (t < a[m]) hi = m - 1; else lo = m + 1; }
      return { q: `Binary search for **${t}** in:\n\`\`\`\n${a.join(', ')}\n\`\`\`\nIndexes start at 0. mid = (low + high) DIV 2. If the item is smaller, high = mid − 1; if bigger, low = mid + 1.\nList, in order, the values that are compared with ${t} (separated by spaces).`, a: [seen.join(' ')], why: `Values checked: ${seen.join(' → ')}${findIt ? ' (found)' : '; low passes high so it is not in the list'}.` };
    },
    traceLoop, traceWhile
  };
  window.GEN = G;
  window.GEN_UTIL = { railfence, rle, caesar, bin, twos, sm };
})();
