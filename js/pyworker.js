// Python runner (Web Worker). Loads Pyodide from this app's own copy, falling back to the jsDelivr CDN.
// input() works by replay: when the program asks for more input than it has been given, the run stops
// and reports what it is waiting for; the page asks the user and runs the program again with one more value.
let py = null, loading = null;
// Own copy first (standalone install, works offline), then jsDelivr (npm mirror, then Pyodide's CDN path).
// (a worker started from a Blob, as in the single-file build, has no own copy: CDN only)
const OWN = (() => { try { const u = new URL('../pyodide/', self.location.href); return /^https?:$/.test(u.protocol) ? [u.href] : []; } catch (e) { return []; } })();
const BASES = [...OWN, 'https://cdn.jsdelivr.net/npm/pyodide@0.29.5/', 'https://cdn.jsdelivr.net/pyodide/v0.29.5/full/'];
const TURTLE = `
# Minimal turtle for the browser: records lines, fills and dots so the page can draw them as SVG.
# Covers the turtle subprograms listed in the Pearson 1CP2 Programming Language Subset (version 6).
import math as _m
_segs = []; _fills = []; _dots = []; _texts = []; _all = []
_state = {'mode': 'standard', 'bg': 'white', 'size': None}
def _col(a):
    if len(a) == 1: a = a[0]
    if isinstance(a, (tuple, list)):
        r, g, b = a
        if max(r, g, b) <= 1: r, g, b = r * 255, g * 255, b * 255
        return 'rgb(%d,%d,%d)' % (r, g, b)
    return str(a)
class Turtle:
    def __init__(self, *a, **k):
        self._x = 0.0; self._y = 0.0; self._h = 90.0 if _state['mode'] == 'logo' else 0.0
        self._pen = True; self._pc = 'black'; self._fc = 'black'; self._w = 1; self._vis = True; self._poly = None
        _all.append(self)
    def _to(self, x, y):
        if self._pen: _segs.append([self._x, self._y, x, y, self._pc, self._w])
        self._x, self._y = float(x), float(y)
        if self._poly is not None: self._poly.append([self._x, self._y])
    def forward(self, d):
        a = _m.radians(self._h); self._to(self._x + d * _m.cos(a), self._y + d * _m.sin(a))
    fd = forward
    def back(self, d): self.forward(-d)
    bk = backward = back
    def left(self, a): self._h = (self._h + a) % 360
    lt = left
    def right(self, a): self._h = (self._h - a) % 360
    rt = right
    def setheading(self, a): self._h = (90 - a) % 360 if _state['mode'] == 'logo' else a % 360
    seth = setheading
    def heading(self): return (90 - self._h) % 360 if _state['mode'] == 'logo' else self._h
    def setposition(self, x, y=None):
        if y is None: x, y = x
        self._to(x, y)
    setpos = goto = setposition
    def setx(self, x): self._to(x, self._y)
    def sety(self, y): self._to(self._x, y)
    def position(self): return (self._x, self._y)
    pos = position
    def xcor(self): return self._x
    def ycor(self): return self._y
    def home(self): self._to(0, 0); self.setheading(0)
    def reset(self):
        self._pen = False; self.home(); self._pen = True; self._pc = 'black'; self._w = 1
    def penup(self): self._pen = False
    pu = up = penup
    def pendown(self): self._pen = True
    pd = down = pendown
    def isdown(self): return self._pen
    def pencolor(self, *a):
        if not a: return self._pc
        self._pc = _col(a)
    def fillcolor(self, *a):
        if not a: return self._fc
        self._fc = _col(a)
    def color(self, *a):
        if len(a) == 2 and not isinstance(a[0], (int, float)): self._pc = _col((a[0],)); self._fc = _col((a[1],))
        elif a: self._pc = self._fc = _col(a)
    def pensize(self, w=None):
        if w is None: return self._w
        self._w = w
    width = pensize
    def speed(self, s=None): pass
    def hideturtle(self): self._vis = False
    ht = hideturtle
    def showturtle(self): self._vis = True
    st = showturtle
    def isvisible(self): return self._vis
    def begin_fill(self): self._poly = [[self._x, self._y]]
    def end_fill(self):
        if self._poly and len(self._poly) > 2: _fills.append([self._poly, self._fc])
        self._poly = None
    def circle(self, radius, extent=None, steps=None):
        if extent is None: extent = 360
        n = steps or max(12, int(abs(extent) / 6))
        w = extent / n; w2 = w / 2; l = 2 * radius * _m.sin(_m.radians(w2))
        if radius < 0: l, w, w2 = -l, -w, -w2
        self.left(w2)
        for i in range(n): self.forward(l); self.left(w)
        self.left(-w2)
    def dot(self, size=None, *c):
        _dots.append([self._x, self._y, size or max(self._w + 4, self._w * 2), _col(c) if c else self._pc])
    def write(self, arg, move=False, align='left', font=None):
        _texts.append([self._x, self._y, str(arg), self._pc, align])
    def clear(self): pass
    def shape(self, *a): pass
    def getscreen(self): return _screen
class _Screen:
    def setup(self, width=None, height=None, *a, **k): _state['size'] = [width, height]
    def bgcolor(self, *a):
        if a: _state['bg'] = _col(a)
        return _state['bg']
    def screensize(self, w=None, h=None, bg=None):
        if bg: _state['bg'] = bg
    def mode(self, m=None): return mode(m)
    def title(self, *a): pass
    def tracer(self, *a, **k): pass
    def update(self): pass
    def mainloop(self): pass
    done = exitonclick = mainloop
_screen = _Screen()
def Screen(): return _screen
def mode(m=None):
    if m is None: return _state['mode']
    _state['mode'] = m
def screensize(w=None, h=None, bg=None):
    if bg: _state['bg'] = bg
def bgcolor(*a): return _screen.bgcolor(*a)
def setup(*a, **k): _screen.setup(*a, **k)
def done(): pass
mainloop = exitonclick = done
def tracer(*a, **k): pass
def update(): pass
def title(*a): pass
def colormode(*a): return 1.0
Pen = RawTurtle = Turtle
_default = None
def _d():
    global _default
    if _default is None: _default = Turtle()
    return _default
for _n in ['forward','fd','back','bk','backward','left','lt','right','rt','setheading','seth','heading','setposition','setpos','goto','setx','sety','position','pos','xcor','ycor','home','reset','penup','pu','up','pendown','pd','down','isdown','pencolor','fillcolor','color','pensize','width','speed','hideturtle','ht','showturtle','st','begin_fill','end_fill','circle','dot','write','clear','shape']:
    globals()[_n] = (lambda n: lambda *a, **k: getattr(_d(), n)(*a, **k))(_n)
def _export():
    if not (_segs or _fills or _dots or _texts or _all): return None
    return {'segs': _segs[:20000], 'fills': _fills[:2000], 'dots': _dots[:2000], 'texts': _texts[:500], 'bg': _state['bg'],
            'turtles': [[t._x, t._y, t._h, t._pc] for t in _all if t._vis][:20]}
`;
const HARNESS = `
import sys, io, os, builtins, random, traceback, shutil
class _NeedInput(BaseException): pass
class _TooMuch(BaseException): pass
class _Out(io.StringIO):
    def write(self, s):
        if self.tell() > 200000: raise _TooMuch()
        return super().write(s)
def _friendly(e, fname, lmap):
    tb = [f for f in traceback.extract_tb(e.__traceback__) if f.filename == fname]
    line = tb[-1].lineno if tb else getattr(e, 'lineno', None)
    if lmap and line: line = lmap[line - 1] if line - 1 < len(lmap) else None
    name = type(e).__name__
    msg = str(e)
    return {'type': name, 'msg': msg, 'line': line}
def _run(code, inputs, files, check, seed, fname, lmap):
    d = '/home/pyodide/run'
    os.chdir('/')
    shutil.rmtree(d, ignore_errors=True)
    os.makedirs(d, exist_ok=True)
    for k in os.listdir(d):
        try: os.remove(os.path.join(d, k))
        except Exception: shutil.rmtree(os.path.join(d, k), ignore_errors=True)
    os.chdir(d)
    for k, v in (files or {}).items():
        with open(k, 'w') as f: f.write(v)
    feed = list(inputs); out = _Out(); res = {'needInput': False, 'err': None, 'checkErr': None}
    def _inp(prompt=''):
        out.write(str(prompt))
        if not feed: raise _NeedInput(str(prompt))
        v = feed.pop(0); out.write(v + '\\n'); return v
    ns = {'__name__': '__main__'}
    random.seed(seed)
    sys.modules.pop('turtle', None)
    old_in, old_out, old_err = builtins.input, sys.stdout, sys.stderr
    builtins.input = _inp; sys.stdout = out; sys.stderr = out
    try:
        exec(compile(code, fname, 'exec'), ns)
        if check:
            ns['__out__'] = out.getvalue(); ns['__code__'] = code
            try:
                exec(compile(check, 'check', 'exec'), ns)
            except AssertionError as e:
                res['checkErr'] = str(e) or 'A hidden check failed'
            except BaseException as e:
                res['checkErr'] = type(e).__name__ + ': ' + str(e)
    except _NeedInput as e:
        res['needInput'] = True
    except _TooMuch:
        res['err'] = {'type': 'TooMuchOutput', 'msg': 'Over 200,000 characters printed. Is there an infinite loop?', 'line': None}
    except SyntaxError as e:
        ln = e.lineno
        if lmap and ln: ln = lmap[ln - 1] if ln - 1 < len(lmap) else None
        res['err'] = {'type': 'SyntaxError', 'msg': e.msg, 'line': ln}
    except SystemExit:
        pass
    except BaseException as e:
        res['err'] = _friendly(e, fname, lmap)
    finally:
        builtins.input, sys.stdout, sys.stderr = old_in, old_out, old_err
    written = {}
    for k in os.listdir(d):
        try:
            with open(k) as f: written[k] = f.read()[:20000]
        except Exception: pass
    res['out'] = out.getvalue(); res['files'] = written
    t = sys.modules.get('turtle')
    res['turtle'] = t._export() if t is not None and hasattr(t, '_export') else None
    return res
`;
async function load() {
  let lastErr;
  for (const base of BASES) {
    try {
      importScripts(base + 'pyodide.js');
      py = await loadPyodide({ indexURL: base, stdout: () => {}, stderr: () => {} });
      py.FS.mkdirTree('/home/pyodide/shim'); py.FS.writeFile('/home/pyodide/shim/turtle.py', TURTLE);
      py.runPython("import sys; sys.path.insert(0, '/home/pyodide/shim')");
      py.runPython(HARNESS);
      self.postMessage({ type: 'ready', base });
      return;
    } catch (e) { lastErr = e; }
  }
  throw lastErr || new Error('Could not load Python');
}
self.onmessage = async ev => {
  const m = ev.data;
  try {
    if (!loading) loading = load();
    await loading;
    if (m.type === 'warm') return;
    const fn = py.globals.get('_run');
    const r = fn(m.code, py.toPy(m.inputs || []), py.toPy(m.files || {}), m.check || null, m.seed || 1, m.fname || 'main.py', m.lmap ? py.toPy(m.lmap) : null);
    const res = r.toJs({ dict_converter: Object.fromEntries });
    r.destroy(); fn.destroy();
    self.postMessage({ type: 'result', id: m.id, res });
  } catch (e) {
    self.postMessage({ type: 'fatal', id: m.id, msg: String(e && e.message || e) });
  }
};
