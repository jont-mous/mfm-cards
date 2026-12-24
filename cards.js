// Cards for practising words and short conversations.
// This file holds the layout, buttons, sounds and progress screens only. It contains no lessons:
// the page that loads it passes in the content. It sends nothing to any server, and what the
// person has done is kept in their own browser.

(() => {
  const TRIES = 2; // tries at each question
  const css = `:host{display:block;container-type:inline-size;border:0!important;padding:0!important}
.k{--bg:#fff;--alt:#f0f0f0;--fg:#000;--mu:#4a4a4a;--ln:#cfcfcf;--ac:#005050;--ah:#006b6b;--hi:#005050;--ok:#2f6b12;--no:#a32d2d;--t1:#a32d2d;--t2:#854f0b;--t3:#2f6b12;--t4:#185fa5;
font:16px/1.4 system-ui,-apple-system,"Segoe UI",sans-serif;color:var(--fg);background:var(--bg);border:1.5px solid var(--ln)}
.k.dk{--bg:#1a1a1a;--alt:#2a2a2a;--fg:#fff;--mu:#cfcfcf;--ln:#4a4a4a;--ac:#007575;--ah:#008a8a;--hi:#00a3a3;--ok:#8fd16f;--no:#ff9a8f;--t1:#ff9a8f;--t2:#f0b35a;--t3:#8fd16f;--t4:#8cc0ff}
.k *{box-sizing:border-box;margin:0}
.k :where(button,a){font:inherit;color:inherit;background:none;border:0;border-radius:0;padding:0;min-height:44px;cursor:pointer;box-shadow:none;text-align:left;transition:background .12s,border-color .12s,opacity .12s;-webkit-tap-highlight-color:transparent;touch-action:manipulation}
.k button:disabled{opacity:.35;cursor:default}
.k :focus-visible{outline:2px solid var(--hi);outline-offset:2px}
@media(hover:hover){.k button:not(:disabled):not(.main):hover,.k a:hover{background:var(--alt)}.k .nv button:not(:disabled):hover,.k .bx button:not(:disabled):hover{background:var(--ln)}.k .main:not(:disabled):hover{background:var(--ah)}}
.k button:not(:disabled):active{opacity:.7}
.f{display:flex;align-items:center;gap:10px}
.x{flex:1;min-width:0}
.k .ic,.hb,.nb,.rp{display:flex;align-items:center;justify-content:center;gap:6px}
.k .ic{width:44px;flex:none}
.hd{padding:0 4px;gap:2px}
.k .bk{gap:2px;padding:0 10px 0 8px;color:var(--mu)}
.bd{padding:2px 12px 10px;display:grid;gap:8px;align-content:start}
.mn{min-height:270px}
.ft{padding:0 12px 10px}
.k .main{width:100%;min-height:46px;background:var(--ac);color:#fff;font-weight:700;text-align:center}
.k .main:disabled{background:var(--alt);color:var(--fg);opacity:.5}
.k .sec{display:block;border:1.5px solid var(--ln);padding:8px 6px;font-size:15px;font-weight:600;text-align:center;text-decoration:none}
.g{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.g>:only-child{grid-column:1/3}
.k .opt{width:100%;min-height:46px;display:flex;align-items:center;gap:12px;padding:4px 12px;line-height:1.25;border:1.5px solid var(--ln)}
.k .opt:disabled{opacity:1}
.k .dim:disabled{opacity:.45}
.k .y,.k .n{border:2px solid;color:var(--ok);font-weight:700}
.k .n{color:var(--no)}
.xt{display:none!important}
.mu,.py{color:var(--mu);font-size:14px;font-weight:400}
.py{display:block}
.h{font-weight:700;font-size:17px}
.ok{color:var(--ok)}
.no{color:var(--no)}
.z{line-height:1.2;font-family:system-ui,-apple-system,"PingFang SC","Microsoft YaHei",sans-serif}
.s{font-size:22px}.oz{font-size:18px}
.b1{font-size:38px}.b2{font-size:32px}.b3{font-size:27px}
.z rt{font-size:12px;line-height:1.3}
.z ruby{margin-right:3px;ruby-align:center}
.t1{color:var(--t1)}.t2{color:var(--t2)}.t3{color:var(--t3)}.t4{color:var(--t4)}
.np rt,.np .py,.ne .e{display:none}
.w{padding:1px 0;border-bottom:1px solid var(--ln)}
.w .z{width:136px}
.k .al{text-decoration:underline;min-height:0;padding:8px}
.k .lg .z{line-height:1.1;font-size:18px}
.k .lg .w{padding:0}
.lg .ct{display:none}
.k .lg .w .ic{min-height:36px}
.k .lg .mu{line-height:1.2}
.bx{background:var(--alt);padding:6px 0 6px 12px}
.st{font-size:15px;min-height:21px}
.sp{display:flex;gap:6px;padding:0 12px 4px}
.sp>*{flex:1;border-top:3px solid var(--ln);font-size:13px;color:var(--mu)}
.k .sp>*{border-top:3px solid var(--ln);transition:border-color .3s,color .3s}
.k .sp>button{min-height:32px}
.k .sp>:disabled{opacity:1}
.k .sp .p,.k .sp .c{border-color:var(--hi)}
.sp .c{color:var(--fg);font-weight:700}
.k .sp .lo{animation:pu 1.4s ease-in-out infinite alternate}
@keyframes pu{to{border-color:var(--hi)}}
.bt{display:flex;border-top:1px solid var(--ln)}
.bt>*{flex:1}
.k .hb{min-height:46px;font-size:11px;flex-direction:column;gap:0}
.hb i{font:600 18px/20px system-ui,sans-serif}
.nv{background:var(--alt)}
.k .nb{min-height:44px;font-weight:600;font-size:14px}
.k .on{color:var(--hi);font-weight:700}
.nv .on{box-shadow:inset 0 3px}
.rp{min-height:44px;border:1.5px dashed var(--mu);font-weight:700}
.un{border-top:1px solid var(--ln)}
.k button.un{min-height:40px}
.sq{width:12px;height:12px;border:1.5px solid var(--hi)}
.sq.p{background:var(--hi)}
.wr{border-bottom:1px solid var(--ln);gap:4px;padding:2px 0}
.k .wr .z,.k .wr .mu{line-height:1.2}
.k .wr .sec{width:88px;min-height:40px;padding:2px;font-size:14px}
.k .wr .sq{width:22px;height:22px;display:flex;align-items:center;justify-content:center;color:var(--bg)}
.wr.off .z{opacity:.45}
.pg{text-align:center}
.k .lb{display:block;width:100%;border:1.5px solid var(--ln);padding:6px 6px 6px 12px}
.lb .h,.lb .mu{display:block;line-height:1.3}
.lb>.mu{font-size:13px}
.lv{display:flex;gap:4px;margin:6px 6px 6px 0}
.lv i{flex:1;height:6px;background:var(--ln)}
.lv .p{background:var(--hi)}
.lv0{padding-right:12px}
.lr{padding:2px 0}
.lr .hi{float:right;font-size:13px;color:var(--hi)}
.k .hide{display:none}
.k .tb{display:flex;align-items:center;gap:2px;min-height:40px;font-size:14px;font-weight:600;color:var(--hi);text-decoration:underline;white-space:nowrap}
.tn:empty{display:none}
.nm{font-size:34px;line-height:1;font-weight:800;letter-spacing:-.02em}
.wd{display:none}
.k .fg{color:var(--mu)}
.fl{display:flex;flex-wrap:wrap;gap:6px}
.k .fl .sec{padding:4px 10px}
.k .sel{border:2px solid var(--hi);color:var(--hi)}
.k textarea{display:block;width:100%;margin-top:4px;padding:8px 10px;font:inherit;font-size:16px;color:var(--fg);background:var(--bg);border:1.5px solid var(--ln);border-radius:0;resize:vertical}
.ld{height:4px;background:var(--ln);overflow:hidden}
.ld i{display:block;height:100%;background:var(--hi);animation:ld 40s cubic-bezier(.1,.6,.3,1) both}
.k.wt{border-top:0;padding:8px 12px 10px;font-size:14px}.wt i{display:block;height:6px;margin-top:6px;background:var(--ac);animation:wt 25s cubic-bezier(.1,.6,.3,1) both}
@keyframes wt{0%{width:2%}to{width:92%}}
@keyframes ld{0%{width:4%}to{width:94%}}
.fy,.fn{animation:f .7s;--f:var(--ok)}
.fn{--f:var(--no)}
@keyframes f{0%,40%{box-shadow:0 0 0 4px var(--f),inset 0 0 36px var(--f)}}
.in{animation:n .22s cubic-bezier(.165,.84,.44,1)}
@keyframes n{0%{opacity:0;transform:translateX(10px)}}
@container(min-width:460px){
.hd{padding:4px;gap:4px}
.bd{padding:6px 16px 14px;gap:12px}
.mn{min-height:392px}
.ft{padding:0 16px 14px}
.k .main,.rp{min-height:52px}
.k .sec{padding:10px 6px}
.k .opt{min-height:56px;padding:8px 14px}
.k .xt{display:flex!important}
.h{font-size:18px}
.oz{font-size:20px}
.b1{font-size:46px}.b2{font-size:38px}.b3{font-size:31px}
.z{line-height:1.25}
.w{padding:6px 0}
.w .z{width:150px}
.bx{padding:10px 0 10px 14px}
.st{min-height:44px}
.sp{padding:2px 16px 8px}
.k .sp>button{min-height:40px}
.k .hb{min-height:54px;font-size:12px;gap:2px}
.k .nb{min-height:52px;font-size:15px;gap:8px}
.k button.un{min-height:46px}
.nm{font-size:52px}
.wd{display:block}.nw{display:none!important}
}
@media(prefers-reduced-motion:reduce){.k *{transition:none!important}.wt i{animation:none!important;width:60%}.fy,.fn{animation:none;outline:3px solid var(--f)}.in,.k .sp .lo,.ld i{animation:none}}`;
  const paths = {
    back: 'M14 6l-6 6 6 6',
    save: 'M7 4h10v16l-5-4-5 4z',
    flag: 'M6 21V4h12l-3 4.5 3 4.5H6',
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
    `<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="square" style="flex:none"><path d="${paths[n]}"/></svg>`;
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
  const ruby = (z, p, size = 's') => {
    p = [p || '']
      .flat()
      .join(' ')
      .trim()
      .split(/[\s-]+/);
    return `<div class="z ${size}" lang="zh-CN">${[...(z || '')]
      .map((h) => {
        if (!han.test(h)) return h;
        const y = p.shift() || '';
        return `<ruby class="t${tone(y)}">${h}<rt>${y}</rt></ruby>`;
      })
      .join('')}</div>`;
  };
  const big = (z, p) => ruby(z, p, z.length > 7 ? 'b3' : z.length > 5 ? 'b2' : 'b1');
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
  // light text around the card means the app is in dark mode
  const theme = () => {
    const [r, g, b] = (getComputedStyle(document.body).color.match(/[\d.]+/g) || [0, 0, 0]).map(Number);
    return r + g + b > 380 ? ' dk' : '';
  };
  const play = (z) => B(I('play'), 'say', z, 'ic', `aria-label="Listen" ${mute ? 'disabled' : ''}`);
  const row = ([z, p, e], more = '') =>
    `<div class="f w">${ruby(z, p)}<div class="x mu"><span class="e">${e || ''}</span>${more}</div>${play(z)}</div>`;
  const box = (t, [z, p, e]) =>
    `<div class="f bx"><div class="x"><div class="mu">${t}</div>${ruby(z, p)}<div class="mu e">${e || ''}</div></div>${play(z)}</div>`;
  try {
    mute = localStorage.cardMute === '1';
  } catch (e) {}
  // One sound at a time, across all the cards on the page. "cardSay" holds which card is speaking and since when.
  const self = Math.random().toString(36).slice(2);
  let talking = 0;
  const speaker = (v) => {
    try {
      if (v === undefined) return JSON.parse(localStorage.cardSay || '[]');
      localStorage.cardSay = v ? JSON.stringify(v) : '';
    } catch (e) {}
    return [];
  };
  const hush = () => {
    clearTimeout(timer);
    talking = 0;
    try {
      speechSynthesis.cancel();
    } catch (e) {}
  };
  window.addEventListener('storage', (e) => {
    if (e.key === 'cardSay' && e.newValue && speaker()[0] !== self && talking) hush();
  });
  const say = (t, rate = 0.85) => {
    hush();
    if (mute) return;
    const [who, since] = speaker();
    speaker([self, Date.now()]);
    const turn = (talking = Date.now() + Math.random());
    const speak = () => {
      try {
        const v = speechSynthesis.getVoices().find((x) => /^zh[-_](CN|Hans)/i.test(x.lang));
        const all = [t].flat();
        all.forEach((x, i) => {
          const u = new SpeechSynthesisUtterance(x.replace(/…+/g, ''));
          u.lang = 'zh-CN';
          if (v) u.voice = v;
          u.rate = rate;
          if (i === all.length - 1)
            u.onend = () => {
              if (talking !== turn) return;
              talking = 0;
              if (speaker()[0] === self) speaker(0);
            };
          speechSynthesis.speak(u);
        });
      } catch (e) {}
    };
    // give another card that is speaking a moment to stop, so that it doesn't stop this one instead
    if (who && who !== self && Date.now() - since < 2e4) timer = setTimeout(speak, 150);
    else speak();
  };
  // When a chat is opened again, the app loads all its cards at once and may have forgotten what they had
  // played. A card only speaks by itself if it arrives later than the first card, and not along with others.
  let quiet = true;
  const arrival = () => {
    try {
      const now = Date.now(),
        first = +(localStorage.cardFrom || localStorage.cardAt),
        last = +localStorage.cardAt;
      if (!localStorage.cardFrom) localStorage.cardFrom = first || now;
      quiet = !first || now - first < 6e3 || now - last < 1500;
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
    me.missed = (me.missed || []).map((w) => (list(w) || !w.own ? tri(w) : [w.zh, w.py, w.en, 'own']));
    try {
      localStorage.cardMe = JSON.stringify(me);
    } catch (e) {}
  };
  // Words to revisit. Changes wait in "off" and "add", and go with the next message the card sends, so
  // several taps make one message. Words people add themselves are marked "own" and are never dropped.
  const AUTO = 20, // other words on the list, newest first
    OWN = 30;
  const own = (w) => w[3] === 'own';
  const isOff = (z) => (me.off || []).includes(z);
  const listed = () => {
    const add = me.add || [];
    return [...add, ...(me.missed || []).filter((w) => !add.some((x) => x[0] === w[0]))];
  };
  const kept = () => listed().filter((w) => !isOff(w[0]));
  const cap = (l) => {
    let n = 0;
    return l.filter((w) => own(w) || ++n <= AUTO);
  };
  const changes = () => (me.off || []).length + (me.add || []).length;
  // After a tap, a loading bar shows until the next card arrives. "cardWait" holds the time and which card was
  // tapped, because the app restarts the cards when a message is sent.
  const waiting = (v) => {
    try {
      if (v === undefined) return JSON.parse(localStorage.cardWait || '[]');
      localStorage.cardWait = v ? JSON.stringify(v) : '';
    } catch (e) {}
    return v || [];
  };
  // When a card last loaded. In the first seconds after a tap, that is only the app restarting this one.
  const shown = () => {
    try {
      return +localStorage.cardAt || 0;
    } catch (e) {
      return 0;
    }
  };
  const post = (text) => {
    load();
    const add = me.add || [],
      off = me.off || [];
    if (changes()) {
      text = `${text.replace(/\.$/, '')}. Word changes:${add.length ? ` add ${add.map((w) => w.slice(0, 3).join(' | ')).join('; ')}.` : ''}${off.length ? ` Take off ${off.join(' ')}.` : ''}`;
      keep({ missed: cap(kept()), off: [], add: [] });
    }
    return sendPrompt(text);
  };
  // The fluency level: a private guide from free conversations. The chat works it out and passes it in "me".
  const LEVELS = [
    ['Finding your feet', 'You can greet people and say when you’re stuck'],
    ['Getting by', 'You can handle short exchanges with some help'],
    ['Holding your own', 'You can get through a familiar work chat with little help'],
    ['In the flow', 'You can cope when the conversation goes off script'],
    ['Like a local', 'You can talk about almost anything, naturally'],
  ];
  const levelName = (n) => (LEVELS[n - 1] || LEVELS[0])[0];
  const levelBar = (n) =>
    `<div class="lv" aria-hidden="true">${LEVELS.map((x, i) => `<i class="${i < n ? 'p' : ''}"></i>`).join('')}</div>`;
  const toGo = ({ level, good }) => {
    const n = 3 - (good || 0);
    return level > 4
      ? 'You’re at the top level.'
      : `${n} more good conversation${n > 1 ? 's' : ''} to reach ${levelName(level + 1)}`;
  };
  // What the end of a conversation says about it. "result" and "moved" come from the chat.
  const levelNews = ({ level, good, weak, result, moved, clear, of }) => {
    const name = levelName(level),
      score = of ? `${clear} of ${of} replies were clear. ` : '';
    if (moved === 'up')
      return [
        `You’ve reached ${name}`,
        `${score}${LEVELS[level - 1][1]}. The next conversations will stretch you a little more.`,
      ];
    if (moved === 'down')
      return [
        `Let’s firm up ${name}`,
        `${score}You haven’t lost anything you’ve learned. The next conversations will be a little easier, and three good ones bring you back up.`,
      ];
    const text = {
      good: `${score}That was a good one. ${toGo({ level, good })}${level > 4 ? '' : '.'}`,
      steady: `${score}You got through it. One or no unclear replies makes a good one.`,
      weak: `${score}That was a tricky one, and tricky ones show you what to practise.${weak > 1 && level > 1 ? ` If the next one is as tricky, we’ll firm up ${levelName(level - 1)} first.` : ''}`,
      harder: `${score}That was harder than your level, so it doesn’t count against you.`,
      easier: `${score}That was easier than your level, so your level stays the same.`,
      short: 'That was too short to count towards your level.',
    }[result];
    return [name, text || toGo({ level, good })];
  };
  // A link to a shared board, only if the page that loads this file passes an address
  const boardLink = () =>
    /^https:\/\/[^"<>\s]+$/.test(me.board || '')
      ? `<a class="tb" href="${me.board}" target="_blank" rel="noopener">Team board${I('next')}</a>`
      : '';
  const boardNote = '<p class="mu tn" role="status"></p>';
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
      panel = { lessons: 'les', progress: D.at === 'words' ? 'wds' : 'pro', help: 'help' }[kind] || '',
      lesson = kind === 'lesson',
      id = lesson && D.id ? String(D.id) : '';
    let W = (D.words || []).map(tri),
      C = line ? [D] : D.cards || [],
      K = D.key ? tri(D.key) : null;
    const Y = D.you ? tri(D.you) : 0;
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
      cur = { k: line ? 'say' : lesson ? 'list' : kind === 'welcome' ? D.at || 'hello' : 'sheet', n: 0 },
      np = D.pinyin === 'tap' || D.tap,
      en = { say: false },
      open = '',
      flash = '',
      said,
      pan = panel,
      unit,
      undo = '',
      page = 0, // words to revisit: the page, the ticked words, and whether their own words are full
      ticked = [],
      full = false,
      flag = null, // the open flag: line, reason and note
      fin,
      asked = 0,
      level = '';
    // the app's own button styles stop at a shadow root
    const root = el.shadowRoot || el.attachShadow({ mode: 'open' });
    root.innerHTML = `<style>${css}</style><div></div><div role="status"></div>`;
    const m = root.children[1];

    // The words card is already on screen: hand it the rest of the lesson, and show one line here.
    if (D.start) {
      try {
        localStorage.cardData = JSON.stringify(D);
      } catch (e) {}
      D = { ...D, start: 0 };
      let here;
      try {
        here = localStorage.cardHere;
      } catch (e) {}
      if (!here) {
        m.className = 'k' + theme();
        m.innerHTML = `<div class="f" style="padding:4px 4px 4px 12px"><span class="ok f">${I('tick')}</span><span class="x">Ready. Carry on above.</span>${B('Open it here', 'here', '', 'sec', 'style="padding:0 12px"')}</div>`;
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
    }

    // The words card starts with the words only. This adds the rest once it has arrived.
    const began = Date.now(),
      late = () => Date.now() - began > 18e4;
    const arrive = () => {
      let d;
      try {
        d = JSON.parse(localStorage.cardData);
      } catch (e) {}
      if (!D.wait || !d || String(d.id || '') !== id || !(d.words || []).length) return false;
      const all = d.words.map(tri);
      W = W.map((w) => all.find((x) => x[0] === w[0]) || w);
      C = d.cards || [];
      K = d.key ? tri(d.key) : null;
      if (!P.length) np = d.pinyin === 'tap';
      D = { ...d, start: 0 };
      if (D.hear)
        P.forEach((s) => {
          if (s.k === 'gap' && !s.r && s !== cur) {
            s.k = 'hear';
            delete s.o;
          }
        });
      if (D.hear && cur && cur.k === 'wait') P.push(...mix([...W.keys()]).map((i) => ({ k: 'hear', i })));
      return true;
    };

    const slot =
        'm:' +
        kind +
        title +
        W.map((w) => w[0]).join() +
        [D.turn, Y[0], line && D.zh, !lesson && D.note, D.at] +
        JSON.stringify(D.me || ''),
      key = (s) => (s.k === 'say' ? 's' + s.n : P.includes(s) ? 'p' + P.indexOf(s) : s.k);
    const bar = root.children[2];
    let ticker;
    const showBar = () => {
      clearInterval(ticker);
      const look = () => {
        const [at, whose, last] = waiting(),
          age = Date.now() - at;
        const on = whose === slot && age < (last ? 15e3 : 18e4) && !(shown() - at > 5e3),
          slow = on && age > 45e3;
        if (!on) clearInterval(ticker);
        const now = on ? (slow ? 'slow' : 'on') : '';
        if (bar.dataset.now === now) return;
        bar.dataset.now = now;
        bar.className = on ? 'k wt' + theme() : '';
        bar.innerHTML = slow
          ? 'This is taking longer than usual. If nothing appears, tap the button again.'
          : on
            ? `Loading…<i style="animation-delay:-${age}ms"></i>`
            : '';
      };
      delete bar.dataset.now;
      look();
      if (bar.dataset.now) ticker = setInterval(look, 300);
    };
    const send = (text) => {
      waiting([Date.now(), slot, / Then: Done for today|^Done for today/.test(text)]);
      showBar();
      const failed = () => {
        waiting(0);
        showBar();
      };
      try {
        const r = post(text);
        if (r && r.catch) r.catch(failed);
        return r;
      } catch (e) {
        failed();
      }
    };
    const store = () => {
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
          asked,
          level,
        ]);
      } catch (e) {}
    };
    const restore = () => {
      const [p, c, at, before, ms, y, e, h, a, u, f, q, l] = JSON.parse(localStorage[slot]);
      const step = (x) => (/^[sp]\d/.test(x) ? (x[0] === 's' ? c : p)[x.slice(1)] : { k: x });
      P = p;
      scenes.length = 0; // a line card has already made a new one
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
      asked = q || 0;
      level = l || '';
    };
    const reset = () => {
      P = [];
      past = [];
      scenes.length = 0;
      miss.clear();
      cur = line ? scene(0) : { k: lesson ? 'list' : kind === 'welcome' ? D.at || 'hello' : 'sheet' };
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
            : [
                W[s.i],
                ...[
                  ...mix(W.filter((w, i) => i !== s.i)),
                  ...mix((me.missed || []).filter((w) => !W.some((x) => x[0] === w[0] || x[2] === w[2]))),
                ].slice(0, 2),
              ].map((w, i) => ({ z: w[0], p: w[1], e: w[2], ok: !i })),
        ));
    const after = (s) => {
      if (s.k !== 'say')
        return (
          (P.includes(s) && P[P.indexOf(s) + 1]) ||
          (C.length
            ? scene(0)
            : D.wait
              ? { k: 'wait' }
              : P.find((x) => x.k === 'hear' && !x.r) || { k: 'done' })
        );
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
      if (D.wait) s.plain = 1; // asked before the example had arrived
      const g = s.plain ? '' : gap(W[s.i]);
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
      `<div class="sp">${[['Words', 'list'], ['Practise', 'practise'], ...(C.length || (D.wait && id && id !== '1.1') ? [['Scene', 'scene']] : []), ['Done', '']].map(([t, a], i, l) => B(t, a, '', (D.wait && a === 'scene' ? 'lo ' : '') + (a === at ? 'c' : i < l.findIndex((x) => x[1] === at) ? 'p' : ''), a === at || !a || (D.wait && a === 'scene') ? 'disabled' : '')).join('')}</div>`;
    const loading = (t) =>
      `<p class="mu">${t}</p><div class="ld"><i style="animation-delay:-${Math.round((Date.now() - began) / 1000)}s"></i></div>`;
    const lessonsPanel = () => {
      const cid = id,
        here = cid && !fin,
        U = units(),
        mine = me.mine || [],
        now = here ? cid : me.next;
      if (unit == null) unit = U.findIndex((u) => u[1].some((l) => l[0] === now));
      const add = secs([['Add a word or topic', 'I want to add a word or topic']]);
      const head = (n, i, t) =>
        `<button data-a="unit" data-v="${i}" class="f un" style="width:100%"><span class="x">${n}</span><span class="mu">${t}</span>${I('next')}</button>`;
      if (!U.length && D.wait) return loading('Loading your lessons. They will appear here.');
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
        r = kept();
      if (!all.length && D.wait) return loading('Loading your progress. It will appear here.');
      return (
        (me.fluency && me.fluency.level
          ? `<button data-a="pan" data-v="lvl" class="lb"><span class="f"><span class="x"><span class="mu">Your level</span><b class="h">${levelName(me.fluency.level)}</b></span>${I('next')}</span>${levelBar(me.fluency.level)}<span class="mu">${toGo(me.fluency)}</span></button>`
          : '') +
        (all.length
          ? `<div class="f"><p class="x"><b class="nm">${all.filter((x) => me.done.includes(x[0])).length}</b> of ${all.length} lessons done</p>${boardLink()}</div>${boardNote}<div>${U.map(([n, l]) => `<div class="f" style="line-height:1.45"><span class="x mu">${n}</span><span aria-hidden="true" class="f" style="gap:3px;width:87px">${l.map((x) => `<i class="sq ${me.done.includes(x[0]) ? 'p' : ''}"></i>`).join('')}</span></div>`).join('')}</div>`
          : secs([['Load my progress', 'My progress']])) +
        `<p class="h">Words to revisit${r.length ? ` (${r.length})` : ''}</p>` +
        (r.length
          ? `<div class="f nw${me.fluency && me.fluency.level ? ' hide' : ''}" style="flex-wrap:wrap;gap:4px 14px">${r
              .slice(0, 5)
              .map((w) => ruby(w[0], w[1], 's'))
              .join('')}</div><div class="wd">${r
              .slice(0, me.fluency ? 3 : 5)
              .map((w) => row(w))
              .join('')}</div>`
          : '<p class="mu">None right now. Words you need help with appear here, and you can add your own from any lesson.</p>') +
        (listed().length
          ? `${changes() ? '<p class="mu">Your changes aren’t saved yet. Tap “See all and edit” to save them.</p>' : ''}<div class="g">${B('See all and edit', 'pan', 'wds', 'sec')}${r.length ? B('Practise these', 'send', 'Practise my words to revisit', 'sec') : ''}</div>`
          : '')
      );
    };
    // One row for each word, five to a page. Every tap can be undone until the changes are sent.
    const wordRows = (l, tick) => {
      const last = Math.max(0, Math.ceil(l.length / 5) - 1);
      page = Math.min(page, last);
      return `<div>${l
        .slice(page * 5, page * 5 + 5)
        .map(([z, p, e]) => {
          const off = isOff(z),
            add = (me.add || []).some((w) => w[0] === z),
            on = (me.missed || []).some((w) => w[0] === z),
            t = ticked.includes(z);
          return `<div class="f wr${off ? ' off' : ''}">${tick ? B(`<i class="sq${t ? ' p' : ''}">${t ? I('tick') : ''}</i>`, 'tick', z, 'ic', `role="checkbox" aria-checked="${t}" aria-label="Practise ${z}" ${off || (!t && ticked.length > 5) ? 'disabled' : ''}`) : ''}<div class="x">${ruby(z, p)}<div class="mu">${off ? 'Coming off' : add ? 'Added' : e || ''}</div></div>${play(z)}${B(off || add ? 'Undo' : on ? 'I know this' : 'Add', 'word', z, 'sec')}</div>`;
        })
        .join('')}</div>${
        last
          ? `<div class="f pg">${B(I('back'), 'page', page - 1, 'ic', `aria-label="Earlier words" ${page ? '' : 'disabled'}`)}<span class="x mu">${page + 1} of ${last + 1}</span>${B(I('next'), 'page', page + 1, 'ic', `aria-label="More words" ${page < last ? '' : 'disabled'}`)}</div>`
          : ''
      }`;
    };
    const wordsPanel = () => {
      const l = listed();
      if (!l.length)
        return '<p class="mu">None right now. Words you need help with appear here, and you can add your own from any lesson.</p>';
      return `<p class="mu">Tick up to 6 to practise. “I know this” takes a word off.</p>${wordRows(l, true)}`;
    };
    const addPanel = () =>
      `<p class="mu">${full ? `You've added ${OWN} words, so your list is full. Take one off first.` : changes() ? 'Your changes are saved when you finish.' : 'Add any word you want to practise again.'}</p>${wordRows(W)}`;
    const levelPanel = () => {
      const n = (me.fluency || {}).level || 1;
      return `<div>${LEVELS.map(([t, x], i) => `<div class="w lr${i + 1 === n ? ' at' : ''}"><b>${i + 1}. ${t}</b>${i + 1 === n ? '<b class="hi">You are here</b>' : ''}<div class="mu">${x}</div></div>`).join('')}</div><p class="mu">It comes from free practice only. Good means no more than one unclear reply in six. Weak means three or more. Three good ones move you up, and three weak ones in a row move you back one.</p><p class="mu">It’s a guide to your words, not your accent, and not a test result. ${me.board ? 'It’s private, unless you choose to be shown on the team board. That shows moves up, never down.' : 'Only you can see it.'}</p>`;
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

    // "Flag an issue": pick a line and a reason, and the card sends them to the chat as a message.
    // Practice questions hide the answer until they are answered, so the flag screen does too.
    const reasons = ['Sounds unnatural', 'Wrong meaning', 'Wrong pinyin or tone', 'Something else'];
    const flagLines = () => {
      const s = cur;
      let l = [];
      if (s.k === 'list') l = W;
      else if (P.includes(s)) {
        const w = W[s.i];
        l = [/^(gap|hear)$/.test(s.k) && !s.r ? [...w.slice(0, 3), 'This question'] : w];
        if (w[4] && l[0] === w) l.push(w[4]);
      } else if (s.k === 'say') {
        const c = C[s.n];
        l = [c, ...(c.replies || []), ...(line && Y ? [Y] : [])].map(tri);
      } else if (s.k === 'sheet') l = [D.word, D.example, ...(D.words || []).map(tri)];
      else if (s.k === 'done') l = [K];
      return l
        .filter((x, i) => x && x[0] && l.findIndex((y) => y && y[0] === x[0]) === i)
        .map((x) => [x[0], x[1], x[2], typeof x[3] === 'string' ? x[3] : x[0]]);
    };
    const flagPanel = () => {
      const l = flagLines();
      const pickOne = (a, i, t, on) => B(t, a, i, 'sec' + (on ? ' sel' : ''), `aria-pressed="${on}"`);
      return `${l.length > 1 ? `<p class="h">Which one?</p><div class="fl" lang="zh-CN">${l.map((x, i) => pickOne('fline', i, x[3], flag.i === i)).join('')}</div>` : `<p class="oz" lang="zh-CN">${l[0][3]}</p>`}<p class="h">What's wrong?</p><div class="g">${reasons.map((t, i) => pickOne('fwhy', i, t, flag.r === i)).join('')}</div><label class="mu">Add a note (optional)<textarea rows="2" maxlength="300"></textarea></label><p class="mu">The people who look after the lessons can read this. It doesn't show your name, but it isn't fully anonymous. Leave out customer details.</p>`;
    };
    const flagText = () => {
      const [z, p, e] = flagLines()[flag.i],
        where =
          { list: 'words', say: line ? 'line' : 'scene', sheet: 'card', done: 'end' }[cur.k] || 'practice',
        note = flag.n.replace(/\s+/g, ' ').trim();
      return `Flag an issue. ${id ? `Lesson ${id}` : title}, ${where}. Line: ${z} | ${p || ''} | ${e || ''}. Reason: ${reasons[flag.r]}.${note ? ` Note: ${note}` : ''}`;
    };

    const draw = () => {
      const s = cur,
        E = en[part(s)] !== false,
        off = mute ? 'disabled' : '';
      load();
      m.className = 'k' + theme() + (np ? ' np' : '') + (E ? '' : ' ne');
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
      if (flag) {
        t = 'Flag an issue';
        body = `<div class="bd">${flagPanel()}</div>`;
        foot = main('Send', 'fsend', '', flag.r == null || flag.i == null ? 'disabled' : '');
      } else if (pan) {
        t = {
          les: 'Lessons',
          pro: 'Your progress',
          help: 'Help',
          wds: `Words to revisit (${kept().length})`,
          add: 'Words to revisit',
          lvl: 'Your level',
        }[pan];
        body = `<div class="bd">${{ les: lessonsPanel, pro: progressPanel, help: helpPanel, wds: wordsPanel, add: addPanel, lvl: levelPanel }[pan]()}</div>`;
        const n = changes(),
          save = `Save ${n} change${n > 1 ? 's' : ''}`;
        if (pan === 'add') foot = main('Carry on', 'back');
        else if (pan === 'lvl') foot = main('Start a conversation', 'send', 'Free practice');
        else if (pan === 'wds')
          foot = ticked.length
            ? main(
                `Practise ${ticked.length} word${ticked.length > 1 ? 's' : ''}`,
                'send',
                `Practise these words: ${ticked.join(' ')}`,
              )
            : n
              ? main(save, 'send', 'Save my words')
              : kept().length
                ? main('Choose for me', 'send', 'Practise my words to revisit')
                : '';
        else
          foot =
            panel && pan === panel && me.next && !(pan === 'les' && unit < 0)
              ? main(`Continue: ${named(me.next)}`, 'send', `Lesson ${me.next}`)
              : '';
      } else if (s.k === 'list') {
        top = steps('list');
        body = `<div class="bd mn"><p class="mu${D.note ? '' : ' ct'}">${D.note || (C.length ? `${W.length} words, then a short scene` : `${W.length} words${D.wait && id ? ', then a short scene' : ' to practise'}`)}</p><div>${W.map((w, i) => row(w, w[3] && w[3].length ? `${B('Also said', 'open', 'also' + i, 'al')}${open === 'also' + i ? w[3].map((x) => x.join(' ')).join(', ') : ''}` : '')).join('')}</div></div>`;
        foot = main('Practise the words', 'practise');
      } else if (s.k === 'done') {
        const x = (v) =>
          `Finished ${id ? 'lesson ' + id : 'word practice'}. Needed help with: ${[...miss].join(' ') || 'nothing'}. Then: ${v}`;
        top = steps('');
        body = `<div class="bd mn"><div class="f"><p class="h ok f x">${I('tick')}${id ? 'Lesson finished' : 'Practice finished'}</p>${id ? boardLink() : ''}</div>${boardNote}${K ? `<p class="mu">The phrase to remember</p>${big(K[0], K[1])}<p class="mu">${K[2] || ''}</p>` : ''}<p ><b>Tap one to save your progress</b></p><div class="g">${[...(D.call ? [['Practise speaking', `Call ${id}`]] : []), ['Free practice'], ['Save and finish', 'Done for today']].map(([t, v]) => B(t, 'send', x(v || t), 'sec')).join('')}${B('Start again', 'again', '', 'sec')}</div></div>`;
        foot = main('Next lesson', 'send', x('Next lesson'));
      } else if (s.k === 'wait') {
        const next = C.length ? 'The scene' : 'The rest';
        top = steps('practise');
        body = `<div class="bd mn"><p class="h ok f">${I('tick')}Practice finished</p><p>${miss.size ? 'Look again at:' : 'You knew every word.'}</p>${
          miss.size
            ? `<div>${W.filter((w) => miss.has(w[0]))
                .slice(0, 5)
                .map((w) => row(w))
                .join('')}</div>`
            : ''
        }${D.wait ? loading(late() ? 'This is taking longer than usual.' : 'The next part is on its way.') : `<p><b>${next} is ready.</b></p>`}${secs([])}${D.wait && late() ? `<div class="g">${B('Load it again', 'send', 'Load the rest', 'sec')}</div>` : ''}</div>`;
        foot = main(
          D.wait ? 'Loading' : C.length ? 'Go to the scene' : 'Carry on',
          'next',
          '',
          D.wait ? 'disabled' : '',
        );
      } else if (s.k === 'hello') {
        body = `<div class="bd">${D.text ? `<p>${D.text}</p>` : ''}${D.small ? `<p class="mu">${D.small}</p>` : ''}${D.head ? `<p class="h">${D.head}</p>` : ''}${(D.options || []).map(([t, v]) => (v === 'check' ? B(t, 'check', '', 'opt') : B(t, 'send', v || t, 'opt'))).join('')}</div>`;
      } else if (s.k === 'check') {
        const q = D.check[asked],
          opts = [q[2][0], ...q[2].slice(1)].map((t, i) => [t, i ? 'miss' : 'hit']);
        opts.push(...opts.splice(0, asked % 3)); // so the right answer isn't always first
        t = 'Find your starting point';
        top = `<div class="sp">${D.check.map((x, i) => `<i class="${i <= asked ? 'p' : ''}"></i>`).join('')}</div><p class="ft mu" style="padding-bottom:4px">Question ${asked + 1} of ${D.check.length}</p>`;
        body = `<div class="bd mn"><p class="h">What does this mean?</p><div class="f"><div class="x">${big(q[0], q[1])}</div>${play(q[0])}</div>${opts.map(([t, a]) => B(t, a, '', 'opt')).join('')}${B('Not sure', 'miss', '', 'opt')}</div>`;
      } else if (s.k === 'level') {
        t = level ? 'A good place to start' : 'You know a lot of this already';
        body = `<div class="bd">${level ? `<p class="h">${level}</p><p class="mu">This is a suggestion. You can change it at any time, and nothing here was scored.</p>` : '<p>Free practice may suit you best. You can still open any lesson.</p>'}<div class="g">${B('See all lessons', 'send', level ? `Placement: suggested ${level.split(' ')[0]}. Then: units` : 'Placement: all right. Then: units', 'sec')}${B('Try the check again', 'check', '', 'sec')}</div></div>`;
        foot = level
          ? main('Start this lesson', 'send', `Placement: start lesson ${level.split(' ')[0]}`)
          : main('Free practice', 'send', 'Placement: all right. Then: Free practice');
      } else if (s.k === 'sheet') {
        const b = D.buttons || [],
          f = D.foot,
          h = (D.options || []).length ? 0 : b[0], // with choices to make, no button stands out
          news = D.fluency && levelNews(D.fluency);
        body = `<div class="bd">${Y ? box(D.fixed ? 'A natural way to say it' : 'You said', Y) : ''}${D.ok ? `<p class="h ok f">${I('tick')}${D.ok}</p>` : ''}${D.bad ? `<p class="h no f">${I('no')}${D.bad}</p>` : ''}${news ? `<div class="bx lv0"><p class="mu">Your level</p><p class="h">${news[0]}</p>${levelBar(D.fluency.level)}<p class="mu">${news[1]}</p></div>` : ''}${D.note ? `<p>${D.note}</p>` : ''}${D.word ? `<div class="f"><div class="x">${big(D.word[0], D.word[1])}<p class="mu">${D.word[2] || ''}</p></div>${play(D.word[0])}</div>` : ''}${D.example ? box('Example', D.example) : ''}${D.head ? `<p class="h">${D.head}</p>` : ''}${W.length ? `<div>${W.map((w) => row(w)).join('')}</div>` : ''}${(D.options || []).map(([t, v]) => B(t, 'send', v || t, 'opt')).join('')}${D.small ? `<p class="mu">${D.small}</p>` : ''}${secs(f || !h ? b : b.slice(1))}${f ? `<div class="rp">${f}${I('down')}</div>` : ''}</div>`;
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
            const extra = s.r && s.k !== 'say' && !y && i !== other; // a narrow card hides this one
            return `<div class="f ${extra ? 'xt' : ''}" style="gap:4px"><button data-a="pick" data-v="${i}" class="opt ${y ? 'y' : w ? 'n' : s.r ? 'dim' : ''}" ${s.r || w ? 'disabled' : ''}><span class="x">${s.k === 'mean' ? x.e : `<span lang="zh-CN" class="oz">${x.z}</span><span class="py">${flat(x.p)}</span>${s.k === 'say' ? `<span class="mu e">${x.e || ''}</span>` : ''}`}</span>${y ? I('tick') : w ? I('no') : ''}</button>${s.k === 'say' ? play(x.z) : ''}</div>`;
          })
          .join(
            '',
          )}<div role="status" class="st">${open && v[open] ? v[open] : ans ? `<b class="${s.r === 'y' ? 'ok">Right.' : 'no">Not quite.</b> The answer is:<b>'}</b> ${ans.z} <span class="mu">${flat(ans.p)}</span> ${ans.e || ''}` : s.bad ? `<b class="no">Not quite.</b> ${v.hint || ''} Try once more.` : ''}</div></div>`;
        foot = line
          ? `<div class="ft"><div class="rp">Type or say your reply below${I('down')}</div></div>`
          : main('Next', 'next', '', s.k === 'meet' || free ? '' : 'disabled');
        help = `<div class="bt">${tool(I('play'), 'Listen', 'say', v.text || '', 0, say2)}${tool(I('slow'), 'Slow', 'slow', v.text || '', 0, say2)}${tool(T('ā'), 'Pinyin', 'np', '', !np && v.pinyin, !v.pinyin)}${tool(T('Aa'), 'English', 'en', '', E && v.english, !v.english)}${tool(I('hint'), 'Hint', 'open', 'hint', open === 'hint', !v.hint || s.r)}${tool(I('expl'), 'Explain', 'open', 'explain', open === 'explain', !v.explain)}</div>`;
        if (v.auto && !s.heard) {
          s.heard = 1;
          heard = line && Y ? [Y[0], v.text] : v.text;
        }
      }
      if (s.k === 'sheet' && !pan && !flag && !said && (Y || D.word)) {
        said = 1;
        heard = [Y && Y[0], D.word && D.word[0]].filter(Boolean);
      }
      const nav = (n, t, i) =>
        B(I(i) + t, 'pan', n, 'nb' + (pan === n || (/^(wds|lvl)$/.test(pan) && n === 'pro') ? ' on' : ''));
      const over = flag || (pan && pan !== panel);
      m.innerHTML = `<div class="f hd">${B(I('back') + (over ? 'Back' : ''), 'back', '', over ? 'f bk' : 'ic', `aria-label="Back" ${over || (!pan && past.length) ? '' : 'disabled'}`)}<b class="x">${t}</b>${lesson && W.length && !flag && !pan ? B(I('save'), 'pan', 'add', 'ic fg', 'aria-label="Words to revisit" title="Words to revisit"') : ''}${!flag && !pan && flagLines().length ? B(I('flag'), 'flag', '', 'ic fg', 'aria-label="Flag an issue" title="Flag an issue"') : ''}${B(I(mute ? 'off' : 'on'), 'mute', '', 'ic', `aria-label="Sound ${mute ? 'off' : 'on'}"`)}</div>${top}${body}${foot}${help}<div class="bt nv">${nav('les', 'Lessons', 'les')}${nav('pro', 'Progress', 'pro')}${nav('help', 'Help', 'help')}</div>`;
      const note = m.querySelector('textarea');
      if (note) {
        note.value = flag.n;
        note.oninput = () => (flag.n = note.value);
      }
      // long lists close up to fit between the phone app's header and message box
      if (m.offsetWidth < 460 && m.offsetHeight > 550 && m.querySelector('.w'))
        m.querySelector('.bd').classList.add('lg');
      if (heard && !quiet) say(heard);
      quiet = false; // from here on, the person is using this card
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
      const b = ev.target.closest('button'),
        note = ev.target.closest('.tb') && m.querySelector('.tn');
      if (note) note.textContent = 'If nothing opens, type “team board” in the chat.';
      if (!b) return;
      const { a, v } = b.dataset;
      if (a === 'say') return say(v);
      if (a === 'slow') return say(v, 0.55);
      if (a === 'send') {
        if (cur.k === 'done' && !pan && id && !fin) {
          fin = 1;
          load();
          const had = me.missed || [],
            mark = (w) => (had.some((x) => x[0] === w[0] && own(x)) ? ['own'] : []);
          keep({
            done: [...new Set([...(me.done || []), id])],
            last: id,
            off: (me.off || []).filter((z) => !miss.has(z)), // needing help since then puts it back
            missed: cap([
              ...W.filter((w) => miss.has(w[0])).map((w) => [...w.slice(0, 3), ...mark(w)]),
              ...had.filter((w) => !miss.has(w[0]) && (own(w) || !W.some((x) => x[0] === w[0]))),
            ]),
          });
          keep({ next: upNext(id) });
          store();
        }
        const changed = changes() || ticked.length;
        ticked = [];
        send(v);
        if (changed) draw();
        return;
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
        return send(`Mark ${v} as not done`);
      }
      if (a === 'flag') {
        flag = { i: flagLines().length > 1 ? null : 0, r: null, n: '' };
        hush();
      }
      if (a === 'fline') flag.i = +v;
      if (a === 'fwhy') flag.r = +v;
      if (a === 'fsend') {
        const message = flagText();
        flag = null;
        draw();
        return send(message);
      }
      if (a === 'word') {
        const off = me.off || [],
          add = me.add || [];
        full = false;
        if (isOff(v)) keep({ off: off.filter((z) => z !== v) });
        else if (add.some((w) => w[0] === v)) keep({ add: add.filter((w) => w[0] !== v) });
        else if ((me.missed || []).some((w) => w[0] === v)) keep({ off: [...off, v] });
        else if (kept().filter(own).length < OWN)
          keep({ add: [...add, [...W.find((w) => w[0] === v).slice(0, 3), 'own']] });
        else full = true;
        ticked = ticked.filter((z) => z !== v);
      }
      if (a === 'tick') ticked = ticked.includes(v) ? ticked.filter((z) => z !== v) : [...ticked, v];
      if (a === 'page') page = +v;
      if (a === 'undo') undo = undo === v ? '' : v;
      if (a === 'unit') {
        unit = +v;
        undo = '';
      }
      if (a === 'pan') {
        flag = null;
        page = 0;
        full = false;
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
      if (a === 'check') {
        asked = 0;
        go({ k: 'check' });
      }
      if (a === 'miss') {
        level = D.check[asked][3];
        go({ k: 'level' });
      }
      if (a === 'hit') {
        level = '';
        if (asked + 1 < D.check.length) asked++;
        else go({ k: 'level' });
        hush();
      }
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
        if (flag) flag = null;
        else if (pan) pan = /^(wds|lvl)$/.test(pan) ? 'pro' : panel;
        else cur = past.pop();
        open = '';
        hush();
      }
      draw();
      if (/^(pan|page|unit|list|practise|scene|next|back|again|check|hit|miss|flag)$/.test(a)) move();
      store();
    };
    if (line) cur = scene(0);
    load();
    arrive();
    let old;
    try {
      old = localStorage[slot];
    } catch (e) {}
    if (!old) waiting(0); // a new card ends the wait
    if (D.fluency && !old) {
      const { level, good, weak } = D.fluency;
      keep({ fluency: { level, good, weak } });
    }
    if (D.me && !old) keep(D.me);
    try {
      restore();
      draw();
    } catch (e) {
      reset();
      draw();
    }
    store();
    showBar();
    if (D.wait) {
      let slow;
      const timer = setInterval(() => {
        const came = arrive();
        if (came) clearInterval(timer);
        if (came || (late() && !slow)) {
          slow = late();
          if (!flag) draw(); // keep what the person is typing
          store();
        }
      }, 400);
    }
  };
  // kind is "lesson", "line", "sheet", "lessons", "progress", "help" or "welcome"
  window.showCard = (kind, data, mine) => {
    arrival();
    try {
      localStorage.cardReady = 1;
      localStorage.cardAt = Date.now();
    } catch (e) {}
    load();
    if (mine && !me.units) keep(mine);
    run(data, kind);
  };
  // The first card of a lesson. It reads the title and words from the page, so they show while this file loads.
  window.wordsCard = () => {
    const box = document.getElementById('c'),
      title = box.querySelector('h3').textContent.trim(),
      id = (title.match(/^\d+\.\d+/) || [''])[0];
    const words = [...box.querySelectorAll('p')].map((x) => [
      x.firstChild.textContent,
      ...x.lastChild.textContent.trim().split(' · '),
    ]);
    showCard('lesson', { id, title, words, wait: 1 });
  };
})();
