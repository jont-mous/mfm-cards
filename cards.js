// Cards for practising words and short conversations.
// This file holds the layout, buttons, sounds and progress screens only. It contains no lessons:
// the page that loads it passes in the content. It sends nothing to any server, and what the
// person has done is kept in their own browser.

(() => {
  const TRIES = 2; // tries at each question
  const css = `.k{--bg:var(--surface-2,#fff);--alt:#8882;--mu:var(--text-secondary,#555);--ln:var(--border,#ccc);--hi:color-mix(in srgb,#008585 70%,currentColor);--ok:var(--text-success,#3B6D11);--no:var(--text-danger,#A32D2D);line-height:1.4;background:var(--bg);border:1px solid var(--ln)}.k *{box-sizing:border-box;margin:0}.k :where(button,a){font:inherit;color:inherit;background:none;border:0;border-radius:0;padding:0;min-height:44px;cursor:pointer;box-shadow:none;text-align:left}.k button:disabled{opacity:.35}.k :focus-visible{outline:2px solid var(--hi)}.f{display:flex;align-items:center;gap:10px}.x{flex:1;min-width:0}.k .ic,.hb,.nb,.rp{display:flex;align-items:center;justify-content:center;gap:6px}.k .ic{width:44px;flex:none}.hd{padding:0 4px;gap:2px}.k .bk{gap:2px;padding:0 10px 0 8px;color:var(--mu)}.bd{padding:2px 12px 10px;display:grid;gap:8px;align-content:start}.mn{min-height:270px}.ft{padding:0 12px 10px}.k .main{width:100%;min-height:46px;background:#006060;color:#fff;font-weight:700;text-align:center}.k .sec{display:block;border:1px solid var(--ln);padding:8px 6px;font-size:15px;font-weight:600;text-align:center;text-decoration:none}.g{display:grid;grid-template-columns:1fr 1fr;gap:8px}.g>:only-child{grid-column:1/3}.k .opt{width:100%;min-height:46px;display:flex;align-items:center;padding:4px 12px;line-height:1.25;border:1px solid var(--ln)}.k .opt:disabled{opacity:1}.k .dim:disabled{opacity:.45}.k .y,.k .n{border:2px solid;color:var(--ok);font-weight:700}.k .n{color:var(--no)}.mu,.py{color:var(--mu);font-size:14px;font-weight:400}.py{display:block}.h{font-weight:700;font-size:17px}.ok{color:var(--ok)}.no{color:var(--no)}.z{line-height:1.2}.z rt{font-size:12px;line-height:1.3}.z ruby{margin-right:3px}.t1{color:var(--text-tint-red,#A32D2D)}.t2{color:var(--text-tint-orange,#854F0B)}.t3{color:var(--text-tint-green,#3B6D11)}.t4{color:var(--text-tint-blue,#185FA5)}.np rt,.np .py,.ne .e{display:none}.w{padding:1px 0;border-bottom:1px solid var(--ln)}.w .z{width:136px}.k .al{text-decoration:underline;min-height:0;padding:8px}.k .lg .z{line-height:1.1;font-size:18px!important}.k .lg .w{padding:0}.lg .ct{display:none}.k .lg .w .ic{min-height:34px}.k .lg .w .ic{min-height:36px}.k .lg .mu{line-height:1.2}.bx{background:var(--alt);padding:6px 0 6px 12px}.sp{display:flex;gap:6px;padding:0 12px 4px}.sp>*{flex:1;border-top:3px solid var(--ln);font-size:13px;color:var(--mu)}.k .sp>button{min-height:32px}.k .sp>:disabled{opacity:1}.sp .p{border-color:var(--hi)}.sp .c{border-color:var(--hi);color:inherit;font-weight:700}.bt{display:flex;border-top:1px solid var(--ln)}.bt>*{flex:1}.k .hb{min-height:46px;font-size:11px;flex-direction:column;gap:0}.hb i{font:600 18px/20px sans-serif}.nv{background:var(--alt)}.k .nb{min-height:44px;font-weight:600;font-size:14px}.k .on{color:var(--hi);font-weight:700}.nv .on{box-shadow:inset 0 3px}.rp{min-height:44px;border:1px dashed var(--mu);font-weight:700}.un{border-top:1px solid var(--ln)}.k button.un{min-height:40px}.sq{width:12px;height:12px;border:1.5px solid var(--hi)}.sq.p{background:var(--hi)}.fy,.fn{animation:f .7s;--f:var(--ok)}.fn{--f:var(--no)}@keyframes f{0%,40%{box-shadow:0 0 0 4px var(--f),inset 0 0 36px var(--f)}}.in{animation:n .2s}@keyframes n{0%{opacity:0;transform:translateX(10px)}}@media(prefers-reduced-motion:reduce){.fy,.fn{animation:none;outline:3px solid var(--f)}.in{animation:none}}`;
  const paths = {
    back: 'M14 6l-6 6 6 6',
    on: 'M4 9v6h4l5 4V5L8 9zM16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11',
    off: 'M4 9v6h4l5 4V5L8 9zM17 10l4 4M21 10l-4 4',
    play: 'M8 5l11 7-11 7z',
    slow: 'M12 7v5l3 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z',
    hint: 'M9 18h6M10 21h4M8.5 15a6 6 0 1 1 7 0',
    expl: 'M5 4h14v16H5zM8 9h8M8 13h8',
    les: 'M4 6h2M9 6h11M4 12h2M9 12h11M4 18h2M9 18h11',
    pro: 'M5 20v-7M12 20V4M19 20v-10',
    help: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM9.5 9.5a2.5 2.5 0 1 1 2.5 3v1M12 16.5v.5',
    tick: 'M5 12.5l4.5 4.5L19 7.5',
    no: 'M6 6l12 12M18 6L6 18',
    down: 'M12 5v13M6.5 12.5L12 18l5.5-5.5',
    next: 'M10 6l6 6-6 6',
  };
  const I = (n) =>
    `<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" style="flex:none"><path d="${paths[n]}"/></svg>`;
  const list = Array.isArray,
    han = /\p{Script=Han}/u;
  const tri = (w) =>
    list(w)
      ? w
      : [
          w.zh,
          w.py,
          w.en,
          (w.also || []).map((a) => (list(a) ? a : [a.zh, a.py])),
          w.ex && [w.ex.zh, w.ex.py, w.ex.en],
        ];
  const tone = (y) =>
    1 + ['\u0304', '\u0301', '\u030C', '\u0300'].findIndex((k) => y.normalize('NFD').includes(k));
  const ruby = (z, p, size = 22) => {
    p = [p || '']
      .flat()
      .join(' ')
      .trim()
      .split(/[\s-]+/);
    return `<div class="z" lang="zh-CN" style="font-size:${size}px">${[...(z || '')]
      .map((h) => {
        if (!han.test(h)) return h;
        const y = p.shift() || '';
        return `<ruby class="t${tone(y)}">${h}<rt>${y}</rt></ruby>`;
      })
      .join('')}</div>`;
  };
  const big = (z, p) => ruby(z, p, z.length > 7 ? 27 : z.length > 5 ? 32 : 38);
  const mix = (a) =>
    a
      .map((x) => [Math.random(), x])
      .sort((a, b) => a[0] - b[0])
      .map((x) => x[1]);
  const flat = (p) => (p || '').replace(/-/g, '');
  const B = (t, a, v = '', c = '', x = '') =>
    `<button data-a="${a}" data-v="${String(v).replace(/"/g, '&quot;')}" class="${c}" ${x}>${t}</button>`;
  let timer,
    audio,
    mute,
    me = {};
  const play = (z) => B(I('play'), 'say', z, 'ic', `aria-label="Listen" ${mute ? 'disabled' : ''}`);
  const row = ([z, p, e], more = '') =>
    `<div class="f w">${ruby(z, p)}<div class="x mu"><span class="e">${e || ''}</span>${more}</div>${play(z)}</div>`;
  const box = (t, [z, p, e]) =>
    `<div class="f bx"><div class="x"><div class="mu">${t}</div>${ruby(z, p)}<div class="mu e">${e || ''}</div></div>${play(z)}</div>`;
  try {
    mute = localStorage.cardMute === '1';
  } catch (e) {}
  const hush = () => {
    clearTimeout(timer);
    try {
      speechSynthesis.cancel();
    } catch (e) {}
  };
  const say = (t, rate = 0.85) => {
    hush();
    if (mute) return;
    try {
      const v = speechSynthesis.getVoices().find((x) => /^zh[-_](CN|Hans)/i.test(x.lang));
      [t].flat().forEach((x) => {
        const u = new SpeechSynthesisUtterance(x.replace(/…+/g, ''));
        u.lang = 'zh-CN';
        if (v) u.voice = v;
        u.rate = rate;
        speechSynthesis.speak(u);
      });
    } catch (e) {}
  };
  const react = (good, t) => {
    hush();
    try {
      if (!mute) {
        audio = audio || new AudioContext();
        audio.resume();
        (good ? [660, 880] : [240, 180]).forEach((hz, i) => {
          const o = audio.createOscillator(),
            g = audio.createGain(),
            at = audio.currentTime + i * 0.12;
          o.frequency.value = hz;
          g.gain.setValueAtTime(0.08, at);
          g.gain.exponentialRampToValueAtTime(0.001, at + 0.16);
          o.connect(g).connect(audio.destination);
          o.start(at);
          o.stop(at + 0.17);
        });
      }
    } catch (e) {}
    if (t) timer = setTimeout(() => say(t), 400);
  };
  // what the learner has done, kept for this chat
  const load = () => {
    try {
      me = JSON.parse(localStorage.cardMe);
    } catch (e) {}
    me.done = me.done || [];
  };
  const keep = (d) => {
    Object.assign(me, d);
    me.done = list(me.done) ? me.done : Object.keys(me.done || {});
    me.missed = (me.missed || []).map(tri);
    try {
      localStorage.cardMe = JSON.stringify(me);
    } catch (e) {}
  };
  const units = () =>
    (me.units || []).map(([n, ...l]) => [
      n,
      l.map((t) => [t.split(' ')[0], t.replace(/^\S+ | \(go further\)$/g, '')]),
    ]);
  const ids = () => units().flatMap((u) => u[1]);
  const upNext = (id) => {
    const a = ids().map((x) => x[0]),
      i = a.indexOf(id) + 1;
    return [...a.slice(i), ...a.slice(0, i)].find((x) => !me.done.includes(x)) || '';
  };
  const named = (id) => (ids().find((x) => x[0] === id) || [id]).join(' ');

  const run = (D, kind) => {
    const line = kind === 'line',
      panel = { lessons: 'les', progress: 'pro', help: 'help' }[kind] || '',
      lesson = kind === 'lesson',
      id = lesson && D.id ? String(D.id) : '';
    const W = (D.words || []).map(tri),
      C = line ? [D] : D.cards || [],
      K = D.key ? tri(D.key) : null,
      Y = D.you ? tri(D.you) : 0;
    const title = line
      ? 'Free practice'
      : !id || (D.title || '').startsWith(id)
        ? D.title || ''
        : `${id} ${(D.title || '').replace(' (go further)', '')}`;
    const el = document.getElementById('c'),
      scenes = [],
      who = `${D.who || 'Supplier'} says`;
    let miss = new Set(),
      past = [],
      P = [],
      cur = { k: line ? 'say' : lesson ? 'list' : 'sheet', n: 0 },
      np = D.pinyin === 'tap' || D.tap,
      en = { say: false },
      open = '',
      flash = '',
      said,
      pan = panel,
      unit,
      undo = '',
      fin;
    // the app's own button styles stop at a shadow root
    const root = el.shadowRoot || el.attachShadow({ mode: 'open' });
    root.innerHTML = `<style>${css}</style><div></div>`;
    const m = root.lastChild;

    // after the small practice card: keep the lesson for that card, and show one line here
    if (D.start && !D.go) {
      try {
        localStorage.cardData = JSON.stringify(D);
      } catch (e) {}
      let here;
      try {
        here = localStorage.cardHere;
      } catch (e) {}
      if (!here) {
        m.className = 'k';
        m.innerHTML = `<div class="f" style="padding:4px 4px 4px 12px"><span class="x">Ready. Carry on above.</span>${B('Open it here', 'here', '', 'sec', 'style="padding:0 12px"')}</div>`;
        m.onclick = (ev) => {
          if (ev.target.closest('button')) {
            try {
              localStorage.cardHere = 1;
            } catch (e) {}
            run(D, kind);
          }
        };
        return;
      }
      D = { ...D, go: 1 };
    }

    const slot =
        'm:' +
        kind +
        title +
        W.map((w) => w[0]).join() +
        [D.turn, Y[0], line && D.zh, D.note] +
        JSON.stringify(D.me || ''),
      key = (s) => (s.k === 'say' ? 's' + s.n : P.includes(s) ? 'p' + P.indexOf(s) : s.k);
    const store = () => {
      if (!D.home)
        try {
          localStorage[slot] = JSON.stringify([
            P,
            scenes,
            key(cur),
            past.map(key),
            [...miss],
            np,
            en,
            said,
            pan,
            unit,
            fin,
          ]);
        } catch (e) {}
    };
    const restore = () => {
      const [p, c, at, before, ms, y, e, h, a, u, f] = JSON.parse(localStorage[slot]);
      const step = (x) => (/^[sp]\d/.test(x) ? (x[0] === 's' ? c : p)[x.slice(1)] : { k: x });
      P = p;
      scenes.push(...c);
      past = before.map(step);
      cur = step(at);
      miss = new Set(ms);
      np = y;
      en = e;
      said = h;
      pan = a;
      unit = u;
      fin = f;
    };
    const reset = () => {
      P = [];
      past = [];
      scenes.length = 0;
      miss.clear();
      cur = line ? scene(0) : { k: lesson ? 'list' : 'sheet' };
    };
    const part = (s) => (s.k === 'say' ? 'say' : 'words');
    const scene = (n) => (scenes[n] = scenes[n] || { k: 'say', n });
    const practice = () => {
      P = [];
      for (let j = 0; j < W.length; j += 2)
        for (const k of ['meet', 'mean']) for (const i of [j, j + 1]) if (W[i]) P.push({ k, i });
      P.push(...mix([...W.keys()]).map((i) => ({ k: D.hear ? 'hear' : 'gap', i })));
      return P[0] || after({});
    };
    const options = (s) =>
      (s.o =
        s.o ||
        mix(
          s.k === 'say'
            ? (C[s.n].replies || []).map((r) => ({ z: r.zh, p: r.py, e: r.en, ok: !r.no, to: r.to }))
            : [s.i, ...mix([...W.keys()].filter((x) => x !== s.i)).slice(0, 2)].map((i) => ({
                z: W[i][0],
                p: W[i][1],
                e: W[i][2],
                ok: i === s.i,
              })),
        ));
    const after = (s) => {
      if (s.k !== 'say')
        return (P.includes(s) && P[P.indexOf(s) + 1]) || (C.length ? scene(0) : { k: 'done' });
      const n = parseInt(s.to);
      return n < 0 || n >= C.length || s.n + 1 >= C.length ? { k: 'done' } : scene(n > s.n ? n : s.n + 1);
    };
    const gap = ([z, p, , , x]) => {
      const at = x ? x[0].indexOf(z) : -1,
        n = (t) => [...t].filter((h) => han.test(h)).length;
      if (at < 0) return '';
      const y = x[1].trim().split(/[\s-]+/);
      y.splice(n(x[0].slice(0, at)), n(z));
      return big(x[0].replace(z, '＿＿'), y.join(' '));
    };
    const view = (s) => {
      const seen = !!s.r;
      if (s.k === 'say') {
        const c = C[s.n];
        return {
          label: who,
          body: big(c.zh, c.py) + (c.en ? `<p class="mu e">${c.en}</p>` : ''),
          text: c.zh,
          auto: 1,
          pinyin: 1,
          english: 1,
          hint: c.hint,
          explain: c.explain,
        };
      }
      const [z, p, e, , x] = W[s.i],
        full = big(z, p),
        starts = (t) => `It starts with “${t}”.`,
        label = `${P.indexOf(s) + 1} of ${P.length}`;
      if (s.k === 'meet')
        return {
          label,
          ask: 'A new word',
          body: `${full}<p class="e">${e}</p>` + (x ? box('Example', x) : ''),
          text: z,
          auto: 1,
          pinyin: 1,
          english: 1,
        };
      if (s.k === 'mean')
        return {
          label,
          ask: 'What does this mean?',
          body: full,
          text: z,
          auto: 1,
          pinyin: 1,
          english: seen,
          hint: starts(e.replace(/^to /, '')[0]),
        };
      const hint = starts(p.split(/[\s-]/)[0]);
      if (s.k === 'hear')
        return {
          label,
          ask: 'Which word do you hear?',
          body: seen || s.show || mute ? full : B("Can't listen now", 'show', '', 'sec'),
          text: z,
          auto: 1,
          pinyin: seen,
          english: seen,
          hint,
        };
      const g = gap(W[s.i]);
      return {
        label,
        ask: g ? `Fill the gap: ${x[2]}` : `How do you say: ${e}`,
        body: seen ? (g ? big(x[0], x[1]) : full) : g,
        text: seen && (g ? x[0] : z),
        pinyin: 1,
        english: seen,
        hint,
      };
    };

    const main = (t, a, v = '', x = '') => `<div class="ft">${B(t, a, v, 'main', x)}</div>`;
    const secs = (a) =>
      a.length ? `<div class="g">${a.map(([t, x]) => B(t, 'send', x || t, 'sec')).join('')}</div>` : '';
    const steps = (at) =>
      `<div class="sp">${[['Words', 'list'], ['Practise', 'practise'], ...(C.length ? [['Scene', 'scene']] : []), ['Done', '']].map(([t, a], i, l) => B(t, a, '', a === at ? 'c' : i < l.findIndex((x) => x[1] === at) ? 'p' : '', a === at || !a ? 'disabled' : '')).join('')}</div>`;
    const lessonsPanel = () => {
      const cid = D.at || id,
        here = cid && !fin,
        U = units(),
        mine = me.mine || [],
        now = here ? cid : me.next;
      if (unit == null) unit = U.findIndex((u) => u[1].some((l) => l[0] === now));
      const add = secs([['Add a word or topic', 'I want to add a word or topic']]);
      const head = (n, i, t) =>
        `<button data-a="unit" data-v="${i}" class="f un" style="width:100%"><span class="x">${n}</span><span class="mu">${t}</span>${I('next')}</button>`;
      if (!U.length) return secs([['Load the lessons', 'units']]) + add;
      if (unit < 0)
        return `<div>${U.map(([n, l], i) => head(n, i, `${l.filter((x) => me.done.includes(x[0])).length} of ${l.length}`)).join('')}</div>${mine.length ? `<div class="g">${B(`My words (${mine.length})`, 'unit', 99, 'sec')}${add.slice(15, -6)}</div>` : add}`;
      const [name, l] = unit === 99 ? ['My words', []] : U[unit];
      return `<div class="f"><p class="h x">${name}</p>${B('All units', 'unit', -1, 'sec', 'style="padding:0 12px"')}</div><div>${l
        .map(([d, t]) => {
          const ok = me.done.includes(d),
            at = here && d === cid;
          return `<div class="f un">${B(`<span class="mu" style="width:30px">${d}</span><span class="x">${t}</span>${at || d === me.next ? `<b class="mu">${at ? 'You are here' : 'Next'}</b>` : ''}`, at ? 'pan' : 'send', at ? '' : 'Lesson ' + d, 'f x')}${ok ? B(I('tick'), 'undo', d, 'ic ok', `aria-label="${d} is done. Mark as not done"`) : ''}</div>${undo === d && ok ? `<div class="f bx" style="padding:6px"><span class="x mu">Mark ${d} as not done?</span>${B('Yes', 'undone', d, 'sec', 'style="width:60px"')}${B('No', 'undo', d, 'sec', 'style="width:60px"')}</div>` : ''}`;
        })
        .join(
          '',
        )}${unit === 99 ? mine.map((t) => B(t, 'send', `Open my topic: ${t}`, 'un', 'style="display:block;width:100%"')).join('') : ''}</div>${l.some((x) => me.done.includes(x[0])) ? '<p class="mu">Tap a tick to mark a lesson as not done.</p>' : ''}`;
    };
    const progressPanel = () => {
      const U = units(),
        all = ids(),
        r = me.missed || [];
      return (
        (all.length
          ? `<p><b style="font-size:34px;line-height:1">${all.filter((x) => me.done.includes(x[0])).length}</b> of ${all.length} lessons done</p><div>${U.map(([n, l]) => `<div class="f" style="line-height:1.45"><span class="x mu">${n}</span><span aria-hidden="true" class="f" style="gap:3px;width:87px">${l.map((x) => `<i class="sq ${me.done.includes(x[0]) ? 'p' : ''}"></i>`).join('')}</span></div>`).join('')}</div>`
          : secs([['Load my progress', 'My progress']])) +
        `<p class="h">Words to revisit${r.length ? ` (${r.length})` : ''}</p>` +
        (r.length
          ? `<div class="f" style="flex-wrap:wrap;gap:4px 14px">${r
              .slice(0, 5)
              .map((w) => ruby(w[0], w[1], 20))
              .join('')}</div>${secs([['Practise these words', 'Practise my words to revisit']])}`
          : '<p class="mu">None yet. Words you need help with appear here.</p>')
      );
    };
    const helpPanel = () =>
      `<p class="mu">You can type or say any of these in the chat.</p><div>${[
        ['How do I say …?', 'Get a word or phrase, and save it'],
        ['Add a topic: …', 'Make your own lesson'],
        ['Practise: …', 'Practise a situation you choose'],
        ['pinyin off', 'Hide pinyin until you tap it'],
        ['help', 'See everything you can ask for'],
      ]
        .map(([t, x]) => `<div class="w"><b>${t}</b><div class="mu">${x}</div></div>`)
        .join(
          '',
        )}</div>${me.help ? `<a class="sec" href="${me.help}" target="_blank" rel="noopener">Open the help page</a>` : ''}<p class="mu">If nothing opens, type “help” in the chat.</p>`;

    const draw = () => {
      const s = cur,
        E = en[part(s)] !== false,
        off = mute ? 'disabled' : '';
      load();
      m.className = 'k' + (np ? ' np' : '') + (E ? '' : ' ne');
      if (flash) {
        void m.offsetWidth;
        m.classList.add(flash);
        flash = '';
      }
      let t = title,
        top = '',
        body = '',
        foot = '',
        help = '',
        heard;
      if (pan) {
        t = { les: 'Lessons', pro: 'Your progress', help: 'Help' }[pan];
        body = `<div class="bd">${{ les: lessonsPanel, pro: progressPanel, help: helpPanel }[pan]()}</div>`;
        foot =
          panel && !D.home && pan === panel && me.next && !(pan === 'les' && unit < 0)
            ? main(`Continue: ${named(me.next)}`, 'send', `Lesson ${me.next}`)
            : '';
      } else if (s.k === 'list') {
        top = steps('list');
        body = `<div class="bd mn"><p class="mu${D.note ? '' : ' ct'}">${D.note || (C.length ? `${W.length} words, then a short scene` : `${W.length} words to practise`)}</p><div>${W.map((w, i) => row(w, w[3] && w[3].length ? `${B('Also said', 'open', 'also' + i, 'al')}${open === 'also' + i ? w[3].map((x) => x.join(' ')).join(', ') : ''}` : '')).join('')}</div></div>`;
        foot = main('Practise the words', 'practise');
      } else if (s.k === 'done') {
        const x = (v) =>
          `Finished ${id ? 'lesson ' + id : 'word practice'}. Needed help with: ${[...miss].join(' ') || 'nothing'}. Then: ${v}`;
        top = steps('');
        body = `<div class="bd mn"><p class="h ok f">${I('tick')}${id ? 'Lesson finished' : 'Practice finished'}</p>${K ? `<p class="mu">The phrase to remember</p>${big(K[0], K[1])}<p class="mu">${K[2] || ''}</p>` : ''}<p ><b>Tap one to save your progress</b></p><div class="g">${[...(D.call ? [['Practise speaking', `Call ${id}`]] : []), ['Free practice'], ['Save and finish', 'Done for today']].map(([t, v]) => B(t, 'send', x(v || t), 'sec')).join('')}${B('Start again', 'again', '', 'sec')}</div></div>`;
        foot = main('Next lesson', 'send', x('Next lesson'));
      } else if (s.k === 'sheet') {
        const b = D.buttons || [],
          f = D.foot,
          h = b[0];
        body = `<div class="bd">${Y ? box(D.fixed ? 'A natural way to say it' : 'You said', Y) : ''}${D.ok ? `<p class="h ok f">${I('tick')}${D.ok}</p>` : ''}${D.bad ? `<p class="h no f">${I('no')}${D.bad}</p>` : ''}${D.note ? `<p>${D.note}</p>` : ''}${D.word ? `<div class="f"><div class="x">${big(D.word[0], D.word[1])}<p class="mu">${D.word[2] || ''}</p></div>${play(D.word[0])}</div>` : ''}${D.example ? box('Example', D.example) : ''}${D.head ? `<p class="h">${D.head}</p>` : ''}${W.length ? `<div>${W.map((w) => row(w)).join('')}</div>` : ''}${(D.options || []).map(([t, v]) => B(t, 'send', v || t, 'opt')).join('')}${D.small ? `<p class="mu">${D.small}</p>` : ''}${secs(f ? b : b.slice(1))}${f ? `<div class="rp">${f}${I('down')}</div>` : ''}</div>`;
        foot = h && !f ? main(h[0], 'send', h[1] || h[0]) : '';
      } else {
        const v = view(s),
          o = s.k === 'meet' ? [] : options(s),
          right = o.find((x) => x.ok),
          pick = o[s.pick],
          free = !right || s.r,
          n = +String(D.turn || '').split('-')[1] || 1;
        const ans = s.r && (s.r === 'y' ? pick : right),
          other = s.bad ? s.bad.at(-1) : o.findIndex((x) => !x.ok),
          tool = (i, t, a, x, on, dis) =>
            B(`${i}<span>${t}</span>`, a, x, 'hb' + (on ? ' on' : ''), dis ? 'disabled' : '');
        const say2 = v.text ? off : 'disabled',
          T = (x) => `<i>${x}</i>`;
        if (line)
          top = `<div class="sp">${[1, 2, 3, 4, 5, 6].map((i) => `<i class="${i <= n ? 'p' : ''}"></i>`).join('')}</div><p class="ft mu" style="padding-bottom:4px">${D.topic ? D.topic + ': line' : 'Line'} ${n} of about 6</p>`;
        else top = steps(s.k === 'say' ? 'scene' : 'practise');
        body = `<div class="bd${line ? '' : ' mn'}">${line && Y ? box(D.fixed ? 'A natural way to say it' : 'You said', Y) : ''}${v.ask ? `<div class="f"><p class="h x">${v.ask}</p><span class="mu">${v.label}</span></div>` : `<p class="mu">${v.label}</p>`}${v.body}${o
          .map((x, i) => {
            const y = s.r && x.ok && x === ans,
              w = (s.bad || []).includes(i);
            if (s.r && s.k !== 'say' && !y && i !== other) return '';
            return `<div class="f" style="gap:4px"><button data-a="pick" data-v="${i}" class="opt ${y ? 'y' : w ? 'n' : s.r ? 'dim' : ''}" ${s.r || w ? 'disabled' : ''}><span class="x">${s.k === 'mean' ? x.e : `<span lang="zh-CN" style="font-size:18px">${x.z}</span><span class="py">${flat(x.p)}</span>${s.k === 'say' ? `<span class="mu e">${x.e || ''}</span>` : ''}`}</span>${y ? I('tick') : w ? I('no') : ''}</button>${s.k === 'say' ? play(x.z) : ''}</div>`;
          })
          .join(
            '',
          )}<div role="status" style="font-size:15px;min-height:21px">${open && v[open] ? v[open] : ans ? `<b class="${s.r === 'y' ? 'ok">Right.' : 'no">Not quite.</b> The answer is:<b>'}</b> ${ans.z} <span class="mu">${flat(ans.p)}</span> ${ans.e || ''}` : s.bad ? `<b class="no">Not quite.</b> ${v.hint || ''} Try once more.` : ''}</div></div>`;
        foot = line
          ? `<div class="ft"><div class="rp">Type or say your reply below${I('down')}</div></div>`
          : main('Next', 'next', '', s.k === 'meet' || free ? '' : 'disabled');
        help = `<div class="bt">${tool(I('play'), 'Listen', 'say', v.text || '', 0, say2)}${tool(I('slow'), 'Slow', 'slow', v.text || '', 0, say2)}${tool(T('ā'), 'Pinyin', 'np', '', !np && v.pinyin, !v.pinyin)}${tool(T('Aa'), 'English', 'en', '', E && v.english, !v.english)}${tool(I('hint'), 'Hint', 'open', 'hint', open === 'hint', !v.hint || s.r)}${tool(I('expl'), 'Explain', 'open', 'explain', open === 'explain', !v.explain)}</div>`;
        if (v.auto && !s.heard) {
          s.heard = 1;
          heard = line && Y ? [Y[0], v.text] : v.text;
        }
      }
      if (s.k === 'sheet' && !pan && !said && (Y || D.word)) {
        said = 1;
        heard = [Y && Y[0], D.word && D.word[0]].filter(Boolean);
      }
      const nav = (n, t, i) => B(I(i) + t, 'pan', n, 'nb' + (pan === n ? ' on' : ''));
      m.innerHTML = `<div class="f hd">${B(I('back') + (pan && (D.home || pan !== panel) ? 'Back' : ''), 'back', '', pan && (D.home || pan !== panel) ? 'f bk' : 'ic', `aria-label="Back" ${D.home || (pan && pan !== panel) || (!pan && past.length) ? '' : 'disabled'}`)}<b class="x">${t}</b>${B(I(mute ? 'off' : 'on'), 'mute', '', 'ic', `aria-label="Sound ${mute ? 'off' : 'on'}"`)}</div>${top}${body}${foot}${help}<div class="bt nv">${nav('les', 'Lessons', 'les')}${nav('pro', 'Progress', 'pro')}${nav('help', 'Help', 'help')}</div>`;
      // long lists close up to fit between the phone app's header and message box
      if (m.offsetHeight > 550 && m.querySelector('.w')) m.querySelector('.bd').classList.add('lg');
      if (heard) say(heard);
    };
    const move = () => m.querySelector('.bd').classList.add('in');
    const go = (s) => {
      past.push(cur);
      cur = s;
      open = '';
      hush();
    };
    const answer = (i) => {
      const s = cur,
        x = s.o[i],
        name = s.k === 'say' ? C[s.n].zh : W[s.i][0];
      if (x.ok) {
        s.r = 'y';
        s.pick = i;
        s.to = x.to;
      } else {
        miss.add(name);
        s.bad = [...(s.bad || []), i];
        if (s.bad.length >= TRIES || s.o.length - s.bad.length < 1) {
          s.r = 'n';
          s.to = (s.o.find((y) => y.ok) || {}).to;
          if (s.k !== 'say') P.push({ k: s.k, i: s.i });
        }
      }
      flash = x.ok ? 'fy' : 'fn';
      open = '';
      react(x.ok, s.r && (s.k === 'say' ? (x.ok ? x : s.o.find((y) => y.ok) || x).z : view(s).text));
    };
    m.onclick = (ev) => {
      const b = ev.target.closest('button');
      if (!b) return;
      const { a, v } = b.dataset;
      if (a === 'say') return say(v);
      if (a === 'slow') return say(v, 0.55);
      if (a === 'send') {
        if (cur.k === 'done' && !pan && id && !fin) {
          fin = 1;
          load();
          keep({
            done: [...new Set([...(me.done || []), id])],
            last: id,
            missed: [
              ...W.filter((w) => miss.has(w[0])).map((w) => w.slice(0, 3)),
              ...(me.missed || []).filter((w) => !W.some((x) => x[0] === tri(w)[0])),
            ].slice(0, 20),
          });
          keep({ next: upNext(id) });
          store();
        }
        return sendPrompt(v);
      }
      if (a === 'undone') {
        undo = '';
        load();
        keep({ done: me.done.filter((x) => x !== v) });
        if (me.last === v || !me.next) keep({ next: v });
        if (v === id) {
          fin = 0;
          reset();
        }
        try {
          Object.keys(localStorage).forEach((k) => {
            if (k.startsWith(`m:lesson${v} `)) delete localStorage[k];
          });
        } catch (e) {}
        draw();
        store();
        return sendPrompt(`Mark ${v} as not done`);
      }
      if (D.home && (a === 'back' || (a === 'pan' && (!v || v === pan)))) {
        hush();
        return D.home();
      }
      if (a === 'undo') undo = undo === v ? '' : v;
      if (a === 'unit') {
        unit = +v;
        undo = '';
      }
      if (a === 'pan') {
        pan = v && pan !== v ? v : panel;
        undo = '';
        hush();
      }
      if (a === 'np') np = !np;
      if (a === 'en') en[part(cur)] = en[part(cur)] === false;
      if (a === 'mute') {
        mute = !mute;
        hush();
        try {
          localStorage.cardMute = mute ? '1' : '';
        } catch (e) {}
      }
      if (a === 'show') cur.show = 1;
      if (a === 'open') {
        open = open === v ? '' : v;
        if (v === 'hint') miss.add(cur.k === 'say' ? C[cur.n].zh : W[cur.i][0]);
      }
      if (a === 'pick') answer(+v);
      if (a === 'list') go({ k: 'list' });
      if (a === 'practise') go(P[0] || practice());
      if (a === 'scene') go(scene(0));
      if (a === 'next') go(after(cur));
      if (a === 'again') {
        fin = 0;
        reset();
      }
      if (a === 'back') {
        if (pan) pan = panel;
        else cur = past.pop();
        open = '';
        hush();
      }
      draw();
      if (/^(pan|unit|list|practise|scene|next|back|again)$/.test(a)) move();
      store();
    };
    if (line) cur = scene(0);
    load();
    let old;
    try {
      old = localStorage[slot];
    } catch (e) {}
    if (D.me && !old) keep(D.me);
    try {
      if (D.home) throw 0;
      restore();
      draw();
    } catch (e) {
      reset();
      // the small card has done the words and the practice
      if (D.go && lesson) {
        try {
          miss = new Set(JSON.parse(localStorage.cardWords).miss);
        } catch (e) {}
        if (D.hear) {
          practice();
          P = P.filter((s) => s.k === 'hear');
        }
        past = [cur];
        cur = C.length ? scene(0) : P[0] || { k: 'done' };
      }
      draw();
    }
    store();
  };
  // kind is "lesson", "line", "sheet", "lessons", "progress" or "help"
  window.showCard = (kind, data, mine) => {
    try {
      localStorage.cardReady = 1;
    } catch (e) {}
    load();
    if (mine && !me.units) keep(mine);
    run(data, kind);
  };
})();

// The first card: a list of words, then practice. It reads the words from the page.
window.wordsCard = () => {
  const t = c.firstChild.textContent,
    W = [...c.querySelectorAll('p')].map((x) => [
      x.firstChild.textContent,
      ...x.lastChild.textContent.trim().split(' · '),
    ]),
    r = c.attachShadow({ mode: 'open' }),
    M = localStorage,
    at = Date.now();
  const I = (d) =>
    `<svg width="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="${d}"/></svg>`;
  const B = (l, a, k = '', x = '') => `<button data-a="${a}" class="${k}" ${x}>${l}</button>`;
  const mix = (a) =>
    a
      .map((x) => [Math.random(), x])
      .sort()
      .map((x) => x[1]);
  const Z = ([z, p], s) => (
    (p = p.split(/[\s-]+/)),
    `<div class="z" lang="zh-CN" style="font-size:${s}px">${z.replace(/\p{Script=Han}/gu, (h) => {
      const y = p.shift() || '';
      return `<ruby class="t${[...'\u0304\u0301\u030c\u0300'].findIndex((k) => y.normalize('NFD').includes(k))}">${h}<rt>${y}</rt></ruby>`;
    })}</div>`
  );
  const scene = /^\d/.test(t) && !/^1\.1 /.test(t),
    rest = scene ? 'The scene' : 'The rest',
    ready = () => M.cardData,
    late = () => Date.now() - at > 18e4;
  let s = JSON.parse(M.cardWords || '{"q":-1,"L":[],"miss":[]}'),
    was = ready();
  M.cardReady = 1;
  const say = (z) => {
    try {
      speechSynthesis.cancel();
      if (M.cardMute) return;
      const u = new SpeechSynthesisUtterance(z.replace(/…+/g, ''));
      u.lang = 'zh-CN';
      u.rate = 0.85;
      speechSynthesis.speak(u);
    } catch (e) {}
  };
  const play = (i) => B(I('M8 5l11 7-11 7z'), 'say' + i, 'ic', 'aria-label="Listen"');
  // the rest of the lesson has arrived: carry on with it, here in this card
  const open = (k) => {
    was = 1;
    if (k !== 'lesson') return showCard(k, { home: draw, at: t.split(' ')[0] });
    s.up = 1;
    M.cardWords = JSON.stringify(s);
    showCard(k, { ...JSON.parse(M.cardData), go: 1 });
  };
  const draw = () => {
    const q = s.L[s.q],
      end = s.q >= 0 && !q,
      off = ready() ? '' : 'disabled',
      mute = M.cardMute,
      w = q && W[q.i];
    let h = `<p class="mu">Learn these, then practise.</p><div>${W.map((x, i) => `<div class="f w">${Z(x, W.length > 7 ? 18 : 20)}<span class="x mu">${x[2]}</span>${play(i)}</div>`).join('')}</div>`,
      f = ['Practise the words', 'next'];
    if (q) {
      h = `<div class="f"><b class="x">${q.k ? 'How do you say: ' + w[2] : 'What does this mean?'}</b><span class="mu">${s.q + 1} of ${s.L.length}</span></div>${!q.k || q.r ? `<div class="f x">${Z(w, 36)}<span class="x"></span>${play(q.i)}</div>` : ''}${q.o
        .map((i) => {
          const y = q.r && i === q.i,
            b = q.b.includes(i);
          return q.r && !y && !b
            ? ''
            : B(
                q.k ? `${W[i][0]}<br><small>${W[i][1].replace(/-/g, '')}</small>` : W[i][2],
                'o' + i,
                'o' + (y ? ' y' : b ? ' n' : ''),
                q.r || b ? 'disabled' : '',
              );
        })
        .join(
          '',
        )}<p role="status">${q.r === 1 ? '<b class="ok">Right.</b>' : q.b[0] >= 0 ? '<b class="no">Not quite.</b> ' + (q.r ? 'The answer is above.' : 'Try once more.') : ''}</p>`;
      f = ['Next', 'next', q.r ? '' : 'disabled'];
    } else if (end) {
      h = `<b class="ok">Practice finished</b><p>${s.miss.length ? 'Look again at: ' + s.miss.join('、') : 'You knew every word.'}</p><p>${rest} is ${off ? 'still loading. The button below will light up when it is ready.' : 'ready.'}</p>${off && late() ? B('Load it again', 'load', 's') : ''}${B('Practise again', 'again', 's')}`;
      f = [scene ? 'Go to the scene' : 'Carry on', 'on', off];
    }
    const now = end ? 2 : q ? 1 : 0;
    r.innerHTML = `<style>.k{--mu:var(--text-secondary,#555);--ln:var(--border,#ccc);--hi:#008585;line-height:1.4;background:var(--surface-2,#fff);border:1px solid var(--ln)}*{box-sizing:border-box;margin:0}button{font:inherit;color:inherit;background:none;border:0;padding:0;min-height:44px;min-width:44px;text-align:left}button:disabled{opacity:.35}.f{display:flex;align-items:center;gap:8px}.x{flex:1}.ic,.nb,.m,.s{text-align:center;font-weight:600}.ic svg{vertical-align:middle}.hd{padding:0 4px;gap:2px}.bd{padding:2px 12px 10px;display:grid;gap:8px}.sp{gap:6px;padding:0 12px 4px}.sp *{border-top:3px solid var(--ln);font-size:13px;line-height:32px;color:var(--mu)}.sp .p{border-color:var(--hi)}.sp .c{color:inherit;font-weight:700}.w{border-bottom:1px solid var(--ln);min-height:38px}.w .ic{min-height:34px}.w .z{width:136px}.z,.w,.o{line-height:1.2}rt{font-size:12px}ruby{margin-right:3px}.mu,small{color:var(--mu);font-size:14px}.t0{color:var(--text-tint-red,#A32D2D)}.t1{color:var(--text-tint-orange,#854F0B)}.t2{color:var(--text-tint-green,#3B6D11)}.t3{color:var(--text-tint-blue,#185FA5)}.m{background:#006060;color:#fff;min-height:46px}.o,.s{border:1px solid var(--ln);padding:4px 12px}.y,.n{border:2px solid;opacity:1!important;font-weight:700}.y,.ok{color:var(--text-success,#3B6D11)}.n,.no{color:var(--text-danger,#A32D2D)}.nv{background:#8882;font-size:14px}[role=status]{min-height:23px}</style><div class="k"><div class="f hd">${B(I('M14 6l-6 6 6 6'), 'back', 'ic', `aria-label="Back" ${s.q < 0 ? 'disabled' : ''}`)}<b class="x">${t}</b>${B(I('M4 9v6h4l5 4V5L8 9z' + (mute ? 'M17 10l4 4M21 10l-4 4' : 'M16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11')), 'mute', 'ic', `aria-label="Sound ${mute ? 'off' : 'on'}"`)}</div><div class="f sp">${['Words', 'Practise', ...(scene ? ['Scene'] : []), 'Done'].map((x, i) => `<span class="x ${i < now ? 'p' : i === now ? 'p c' : ''}">${x}</span>`).join('')}</div><div class="bd">${h}${B(f[0], f[1], 'm', f[2])}</div><div class="f nv">${['Lessons', 'Progress', 'Help'].map((x) => B(x, x.toLowerCase(), 'x nb', off)).join('')}</div></div>`;
    r.lastChild.onclick = tap;
    M.cardWords = JSON.stringify(s);
  };
  const tap = (e) => {
    const b = e.target.closest('button'),
      a = b && b.dataset.a;
    let q = s.L[s.q];
    if (!b) return;
    if (/^say/.test(a)) return say(W[a.slice(3)][0]);
    if (a === 'load') return sendPrompt('Load the rest');
    if (a === 'on') return open('lesson');
    if (/^(les|pro|hel)/.test(a)) return open(a);
    if (a === 'mute') {
      M.cardMute = M.cardMute ? '' : 1;
      say('');
    }
    if (a === 'back') s.q--;
    if (a === 'again') {
      s.L = [];
      s.q = -1;
    }
    if (/next|again/.test(a)) {
      const all = W.map((x, i) => i);
      if (!s.L[0]) s.L = [...all.map((i) => ({ k: 0, i })), ...mix(all).map((i) => ({ k: 1, i }))];
      q = s.L[++s.q];
      if (q && !q.o) {
        q.o = mix([q.i, ...mix(all.filter((x) => x !== q.i)).slice(0, 2)]);
        q.b = [];
        if (!q.k) say(W[q.i][0]);
      }
    }
    if (/^o\d/.test(a)) {
      const i = +a.slice(1),
        z = W[q.i][0];
      if (i === q.i) q.r = 1;
      else {
        q.b.push(i);
        if (!s.miss.includes(z)) s.miss.push(z);
        if (q.b[1] >= 0) {
          q.r = 2;
          s.L.push({ k: q.k, i: q.i });
        }
      }
      if (q.r) say(z);
    }
    draw();
  };
  if (s.up && ready()) open('lesson');
  else {
    draw();
    setInterval(() => {
      if (!was && (ready() || late())) {
        was = ready();
        draw();
      }
    }, 500);
  }
};
