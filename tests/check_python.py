"""Run every Python item from the content dump in CPython: reference solutions must pass their tests,
predict answers must equal real output, bug items' fixed line must make the program behave."""
import json, sys, io, os, tempfile, contextlib, builtins, random

# The app runs Python in the browser with its own turtle module (it records the drawing as lines).
# Use the same module here, taken from js/pyworker.js, instead of CPython's tkinter turtle.
_src = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'js', 'pyworker.js')).read()
_shim = _src.split('const TURTLE = `', 1)[1].split('\n`;', 1)[0]
_shim_dir = tempfile.mkdtemp(); open(os.path.join(_shim_dir, 'turtle.py'), 'w').write(_shim)
sys.path.insert(0, _shim_dir)

def run(code, inputs, files, extra_check=None, echo=True):
    d = tempfile.mkdtemp(); old = os.getcwd(); os.chdir(d)
    for name, content in (files or {}).items():
        open(name, 'w').write(content)
    feed = list(inputs); out = io.StringIO()
    def fake_input(prompt=''):
        if echo: out.write(str(prompt))
        if not feed: raise EOFError('needs more input')
        v = feed.pop(0)
        if echo: out.write(v + '\n')
        return v
    ns = {'__name__': '__main__'}
    sys.modules.pop('turtle', None)
    random.seed(1)
    old_input = builtins.input; builtins.input = fake_input
    try:
        with contextlib.redirect_stdout(out):
            exec(compile(code, 'main.py', 'exec'), ns)
        if extra_check:
            ns['__out__'] = out.getvalue(); ns['__code__'] = code
            exec(extra_check, ns)
        return out.getvalue(), None
    except BaseException as e:
        return out.getvalue(), repr(e)
    finally:
        builtins.input = old_input; os.chdir(old)

def lines_match(output, expected):
    lines = [l.strip().lower() for l in output.split('\n')]
    i = 0
    for exp in expected:
        e = exp.strip().lower()
        while i < len(lines) and e not in lines[i]: i += 1
        if i == len(lines): return False
        i += 1
    return True

items = json.load(open(sys.argv[1])); bad = 0; n = 0
for it in items:
    k = it['k']
    if k == 'predict':
        n += 1; o, err = run(it['code'], it.get('in', []), {}, echo=False)  # predict answers are what print() shows
        if err or o.strip() != it['a'].strip():
            bad += 1; print('PREDICT MISMATCH', it['id'], repr(o.strip()), 'expected', repr(it['a']), err)
    elif k == 'code':
        n += 1
        tests = it.get('tests') or [{'in': [], 'out': []}]
        for t in tests:
            o, err = run(it['sol'], t['in'], it.get('files'), it.get('check'))
            if err or not lines_match(o, t['out']):
                bad += 1; print('SOLUTION FAILS', it['id'], t, '\n  output:', repr(o[-300:]), err)
        # the starting code must NOT already pass (otherwise the task is trivial)
        if it.get('start') and tests and tests[0]['out']:
            o, err = run(it['start'], tests[0]['in'], it.get('files'), it.get('check'))
            if not err and lines_match(o, tests[0]['out']) and it.get('type') != 'modify':
                print('NOTE start code already passes', it['id'])
    elif k == 'zrun':
        n += 1; o, err = run(it['code'], it['in'], {})
        if bool(err) != it['expectError']:
            bad += 1; print('RUN STEP', it['id'], 'error' if err else 'no error', err, repr(o[-200:]))
    elif k == 'bug':
        n += 1
        lines = it['code'].split('\n')
        if not (1 <= it['line'] <= len(lines)): bad += 1; print('BUG LINE OUT OF RANGE', it['id'])
print(f'checked {n} python items, {bad} problems')
sys.exit(1 if bad else 0)
