/* =========================================================
   Wedding Invitation · Fabiha & Pallab
   ========================================================= */
(() => {
  'use strict';

  const $  = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const NS = 'http://www.w3.org/2000/svg';
  // Event: Friday 1 Jan 2027, 1:00 PM Bangladesh time (UTC+6)
  const TARGET = new Date('2027-01-01T13:00:00+06:00').getTime();
  const EVENT_LENGTH = 4 * 3600 * 1000;
  const MAPS_URL = 'https://maps.app.goo.gl/vw7zVWbKpbTMJLr78';

  /* ---------------------------------------------------------
     1 · Botanical branches (generated SVG leaves + blossoms)
     --------------------------------------------------------- */
  function rng(seed) {
    let s = (seed >>> 0) || 1;
    return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
  }
  function svgEl(name, attrs, parent) {
    const e = document.createElementNS(NS, name);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  const LEAF_COLORS = ['#7a8a70', '#889678', '#6c7c64', '#94a086', '#75866c', '#a0ab92'];
  const BLOOM_COLORS = ['#f4d9d0', '#f1c9bd', '#f8e7e0', '#efc0b3'];
  const STEMS = [
    'M22 512 C 26 392, 74 262, 196 170 S 350 60, 408 16',
    'M18 514 C 40 410, 70 300, 168 214 S 330 84, 410 34',
    'M26 510 C 16 380, 90 270, 214 176 S 372 66, 406 12'
  ];

  const leafD = (L, W) =>
    `M0 0 C ${W * .9} ${-L * .22} ${W * .75} ${-L * .78} 0 ${-L} C ${-W * .75} ${-L * .78} ${-W * .9} ${-L * .22} 0 0Z`;
  const halfD = (L, W) =>
    `M0 0 C ${W * .9} ${-L * .22} ${W * .75} ${-L * .78} 0 ${-L}Z`;

  function addLeaf(parent, p, angle, L, r, delay) {
    const W = L * (.4 + r() * .06);
    const pos = svgEl('g', { transform: `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) rotate(${angle.toFixed(1)})` }, parent);
    const grow = svgEl('g', { class: 'leaf' }, pos);
    grow.style.animationDelay = delay.toFixed(2) + 's';
    const fl = svgEl('g', { class: 'flut' }, grow);
    fl.style.animationDelay = (-r() * 5).toFixed(2) + 's';
    fl.style.animationDuration = (4 + r() * 3).toFixed(2) + 's';
    const col = LEAF_COLORS[(r() * LEAF_COLORS.length) | 0];
    svgEl('path', { d: leafD(L, W), fill: col, 'fill-opacity': .9 }, fl);
    svgEl('path', { d: halfD(L, W), fill: '#fff', 'fill-opacity': .14 }, fl);
    svgEl('path', { d: `M0 0 L0 ${-L * .9}`, stroke: '#fff', 'stroke-opacity': .38, 'stroke-width': .8, fill: 'none' }, fl);
  }

  function buildBranch(svg, seed) {
    const r = rng(seed);
    const sway = svgEl('g', { class: 'sway' }, svg);
    sway.style.transformOrigin = '22px 512px';

    const stem = svgEl('path', {
      d: STEMS[seed % STEMS.length], fill: 'none', stroke: '#6b4a2f',
      'stroke-width': 2.6, 'stroke-linecap': 'round', class: 'stem'
    }, sway);
    const len = stem.getTotalLength();
    stem.style.setProperty('--len', len);

    const at = (t) => {
      const p = stem.getPointAtLength(len * t);
      const q = stem.getPointAtLength(Math.min(len, len * t + 2));
      return { p, th: Math.atan2(q.y - p.y, q.x - p.x) };
    };

    // blossom twigs
    for (let k = 0; k < 8; k++) {
      const t = .1 + k * .105 + r() * .04;
      const { p, th } = at(t);
      const side = k % 2 ? 1 : -1;
      const ang = th + side * (Math.PI / 180) * (52 + r() * 26);
      const l = 28 + r() * 34;
      const ex = Math.cos(ang) * l, ey = Math.sin(ang) * l;
      const cx = ex * .5 - Math.sin(ang) * side * 7, cy = ey * .5 + Math.cos(ang) * side * 7;
      const g = svgEl('g', { transform: `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})` }, sway);
      const b = svgEl('g', { class: 'bloom' }, g);
      b.style.animationDelay = (.9 + t * 1.8).toFixed(2) + 's';
      svgEl('path', { d: `M0 0 Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}`, fill: 'none', stroke: '#7a5a3e', 'stroke-width': 1.3, 'stroke-linecap': 'round' }, b);
      [.5, .78, 1].forEach((u, i) => {
        const x = 2 * (1 - u) * u * cx + u * u * ex;
        const y = 2 * (1 - u) * u * cy + u * u * ey;
        const rad = (i === 2 ? 4.6 : 3.2) + r() * 1.6;
        svgEl('circle', { cx: x.toFixed(1), cy: y.toFixed(1), r: rad.toFixed(1), fill: BLOOM_COLORS[(r() * BLOOM_COLORS.length) | 0], stroke: 'rgba(190,130,110,.28)', 'stroke-width': .8 }, b);
        svgEl('circle', { cx: x.toFixed(1), cy: y.toFixed(1), r: 1.1, fill: '#d79b88' }, b);
      });
    }

    // leaves in pairs along the stem
    const N = 11;
    for (let i = 0; i < N; i++) {
      const t = .07 + (i / (N - 1)) * .86;
      const { p, th } = at(t);
      const base = th * 180 / Math.PI + 90;
      const size = 60 - 32 * t;
      const d = .5 + t * 1.7;
      addLeaf(sway, p, base + 38 + r() * 24, size * (.85 + r() * .3), r, d + r() * .15);
      addLeaf(sway, p, base - 38 - r() * 24, size * (.8 + r() * .3), r, d + .12 + r() * .15);
    }
    const tip = at(1);
    addLeaf(sway, tip.p, tip.th * 180 / Math.PI + 90, 30, r, 2.3);
  }

  const branches = $$('svg.branch');
  branches.forEach(svg => buildBranch(svg, +svg.dataset.seed || 1));
  requestAnimationFrame(() => requestAnimationFrame(() => branches.forEach(b => b.classList.add('go'))));

  /* ornament + wreath ------------------------------------------------ */
  const ORN =
    '<svg class="orn" viewBox="0 0 160 17" aria-hidden="true">' +
    '<path class="o-line" pathLength="1" d="M4 8.5 H62"/><path class="o-line" pathLength="1" d="M98 8.5 H156"/>' +
    '<path class="o-dia" d="M80 1.5 L87.5 8.5 L80 15.5 L72.5 8.5Z"/><circle cx="66" cy="8.5" r="2"/><circle cx="94" cy="8.5" r="2"/></svg>';
  $$('.orn-slot').forEach(el => { el.innerHTML = ORN; });

  (function buildWreath() {
    const svg = $('#wreath');
    if (!svg) return;
    const r = rng(77);
    const g = svgEl('g', { class: 'ring-g' }, svg);
    svgEl('circle', { r: 44, fill: 'none', stroke: '#6b4a2f', 'stroke-width': 1.4, 'stroke-opacity': .8 }, g);
    const n = 18;
    for (let i = 0; i < n; i++) {
      const th = (i / n) * 360;
      const rad = th * Math.PI / 180;
      const x = Math.cos(rad) * 44, y = Math.sin(rad) * 44;
      const L = 15 + r() * 6, W = L * .42;
      const lf = svgEl('g', { transform: `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(th + 90 + (i % 2 ? 38 : -38)).toFixed(1)})` }, g);
      svgEl('path', { d: leafD(L, W), fill: LEAF_COLORS[(r() * LEAF_COLORS.length) | 0], 'fill-opacity': .92 }, lf);
      svgEl('path', { d: halfD(L, W), fill: '#fff', 'fill-opacity': .14 }, lf);
      if (i % 3 === 0) {
        const bx = Math.cos(rad + .12) * 52, by = Math.sin(rad + .12) * 52;
        svgEl('circle', { cx: bx.toFixed(1), cy: by.toFixed(1), r: 3.2, fill: BLOOM_COLORS[i % 4], stroke: 'rgba(190,130,110,.3)', 'stroke-width': .6 }, g);
      }
    }
    svgEl('path', {
      class: 'heart-c',
      d: 'M0 11 L-1.2 9.9 C-5.6 6 -8.4 3.4 -8.4 .2 C-8.4 -2.4 -6.4 -4.4 -3.8 -4.4 C-2.4 -4.4 -1 -3.7 0 -2.6 C1 -3.7 2.4 -4.4 3.8 -4.4 C6.4 -4.4 8.4 -2.4 8.4 .2 C8.4 3.4 5.6 6 1.2 9.9Z'
    }, svg);
  })();

  /* ---------------------------------------------------------
     2 · Petals, gold dust & pointer sparkle trail (canvas)
     --------------------------------------------------------- */
  const cv = $('#petals');
  const ctx = cv.getContext('2d');
  let W = 0, H = 0, petals = [], dust = [];
  const PCOL = ['#f3d3c9', '#f8e4dd', '#efc5ba', '#e9b9ae', '#d3dac7'];

  function sizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight;
    cv.width = W * dpr; cv.height = H * dpr;
    cv.style.width = W + 'px'; cv.style.height = H + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  function mkPetal(ambient, x, y) {
    return {
      ambient,
      x: x ?? Math.random() * W,
      y: y ?? Math.random() * H,
      vx: ambient ? Math.random() * .5 - .1 : (Math.random() - .5) * 8,
      vy: ambient ? .45 + Math.random() * .9 : -(2 + Math.random() * 6),
      s: ambient ? 5 + Math.random() * 7 : 4 + Math.random() * 6,
      rot: Math.random() * 6.28, vr: (Math.random() - .5) * .05,
      flip: Math.random() * 6.28, vf: .02 + Math.random() * .035,
      sw: Math.random() * 6.28,
      col: PCOL[(Math.random() * PCOL.length) | 0],
      life: 1
    };
  }
  function mkDust(x, y, trail) {
    return {
      trail: !!trail,
      x: x ?? Math.random() * W, y: y ?? Math.random() * H,
      vx: trail ? (Math.random() - .5) * .8 : (Math.random() - .5) * .25,
      vy: trail ? -.2 - Math.random() * .6 : -.15 - Math.random() * .3,
      r: trail ? 1.2 + Math.random() * 2 : .8 + Math.random() * 1.8,
      ph: Math.random() * 6.28, sp: .02 + Math.random() * .03, life: 1
    };
  }
  function initParticles() {
    const n = reduceMotion ? 6 : Math.max(14, Math.min(34, Math.round(W / 36)));
    petals = petals.filter(p => !p.ambient);
    for (let i = 0; i < n; i++) petals.push(mkPetal(true));
    dust = dust.filter(d => d.trail);
    const dn = reduceMotion ? 8 : Math.max(18, Math.min(46, Math.round(W / 28)));
    for (let i = 0; i < dn; i++) dust.push(mkDust());
  }
  function burst(x, y, n = 18) {
    for (let i = 0; i < n; i++) petals.push(mkPetal(false, x, y));
  }
  function drawPetal(p) {
    const s = p.s;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.scale(Math.cos(p.flip) * .85 + .15, 1);
    ctx.globalAlpha = p.ambient ? .85 : Math.max(0, p.life);
    ctx.fillStyle = p.col;
    ctx.beginPath();
    ctx.moveTo(0, -s);
    ctx.bezierCurveTo(s * .95, -s * .5, s * .7, s * .75, 0, s);
    ctx.bezierCurveTo(-s * .7, s * .75, -s * .95, -s * .5, 0, -s);
    ctx.fill();
    ctx.restore();
  }
  function loop() {
    if (!document.hidden) {
      ctx.clearRect(0, 0, W, H);

      for (let i = dust.length - 1; i >= 0; i--) {
        const d = dust[i];
        d.ph += d.sp; d.x += d.vx; d.y += d.vy;
        let a;
        if (d.trail) { d.life -= .02; a = Math.max(0, d.life) * .9; if (d.life <= 0) { dust.splice(i, 1); continue; } }
        else {
          a = .25 + .65 * Math.abs(Math.sin(d.ph));
          if (d.y < -10) { d.y = H + 10; d.x = Math.random() * W; }
        }
        ctx.globalAlpha = a;
        ctx.fillStyle = '#d9b27a';
        ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, 6.283); ctx.fill();
      }

      for (let i = petals.length - 1; i >= 0; i--) {
        const p = petals[i];
        p.rot += p.vr; p.flip += p.vf;
        if (p.ambient) {
          p.sw += .015;
          p.x += p.vx + Math.sin(p.sw) * .55;
          p.y += p.vy;
          if (p.y > H + 20) { p.y = -20; p.x = Math.random() * W; }
          if (p.x > W + 20) p.x = -20;
        } else {
          p.vx *= .97; p.vy += .13;
          p.x += p.vx; p.y += p.vy;
          p.life -= .006;
          if (p.life <= 0 || p.y > H + 30) { petals.splice(i, 1); continue; }
        }
        drawPetal(p);
      }
      ctx.globalAlpha = 1;
    }
    requestAnimationFrame(loop);
  }
  sizeCanvas(); initParticles(); loop();
  addEventListener('resize', () => { sizeCanvas(); initParticles(); });
  addEventListener('pointerdown', e => { if (!reduceMotion) burst(e.clientX, e.clientY, 12); });
  let lastTrail = 0;
  addEventListener('pointermove', e => {
    if (reduceMotion || e.pointerType !== 'mouse') return;
    const now = performance.now();
    if (now - lastTrail < 45) return;
    lastTrail = now;
    dust.push(mkDust(e.clientX, e.clientY, true));
  }, { passive: true });

  /* ---------------------------------------------------------
     3 · Envelope: seal breaks → flap lifts → card slides out
         → card glides to centre while the envelope falls away
     --------------------------------------------------------- */
  const intro = $('#intro');
  const seal = $('#seal');
  const card = $('#envCard');
  let opened = false;

  function presentCard() {
    const r = card.getBoundingClientRect();
    const vw = innerWidth, vh = innerHeight;
    const zoom = Math.min(vw * .9 / r.width, vh * .74 / r.height, 2.1);
    const dx = vw / 2 - (r.left + r.width / 2);
    const dy = vh / 2 - (r.top + r.height / 2);
    const curY = -0.62 * r.height;                 // where the slide-out left the card
    intro.style.setProperty('--tx', dx + 'px');
    intro.style.setProperty('--ty', (curY + dy) + 'px');
    intro.style.setProperty('--ts', zoom.toFixed(3));
    intro.classList.add('present');
  }

  function openInvite() {
    if (opened) return;
    opened = true;
    intro.classList.add('open');
    const r = seal.getBoundingClientRect();
    burst(r.left + r.width / 2, r.top + r.height / 2, 22);
    setTimeout(() => presentCard(), 3000);
    setTimeout(() => burst(innerWidth / 2, innerHeight * .5, 34), 3700);
    setTimeout(() => {
      intro.classList.add('leave');
      document.body.classList.remove('locked');
      document.body.classList.add('revealed');
      window.scrollTo(0, 0);
      startReveal();
    }, 4600);
    setTimeout(() => intro.remove(), 6200);
  }
  seal.addEventListener('click', e => { e.stopPropagation(); openInvite(); });
  $('#env').addEventListener('click', openInvite);

  /* ---------------------------------------------------------
     4 · Split names into letters, sparkles
     --------------------------------------------------------- */
  $$('.split').forEach(el => {
    const txt = el.textContent.trim();
    el.setAttribute('aria-label', txt);
    el.textContent = '';
    let i = 0;
    txt.split(' ').forEach((word, wi, arr) => {
      const w = document.createElement('span');
      w.className = 'w';
      w.setAttribute('aria-hidden', 'true');
      [...word].forEach(c => {
        const s = document.createElement('span');
        s.className = 'ch';
        s.style.setProperty('--i', i++);
        s.textContent = c;
        w.appendChild(s);
      });
      el.appendChild(w);
      if (wi < arr.length - 1) { el.appendChild(document.createTextNode(' ')); i++; }
    });
  });

  $$('.sparkles').forEach(box => {
    const n = +box.dataset.n || 8;
    for (let i = 0; i < n; i++) {
      const s = document.createElement('i');
      s.className = 'spark';
      s.style.cssText =
        `left:${(Math.random() * 110 - 5).toFixed(1)}%;top:${(Math.random() * 110 - 5).toFixed(1)}%;` +
        `--s:${(6 + Math.random() * 11).toFixed(1)}px;animation-delay:${(Math.random() * 4).toFixed(2)}s;` +
        `animation-duration:${(2.4 + Math.random() * 2.6).toFixed(2)}s`;
      box.appendChild(s);
    }
  });

  /* ---------------------------------------------------------
     5 · Scroll reveal, progress, parallax, card tilt
     --------------------------------------------------------- */
  function startReveal() {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: .18, rootMargin: '0px 0px -6% 0px' });
    $$('[data-reveal]').forEach(el => io.observe(el));
  }

  const root = document.documentElement;
  function onScroll() {
    const max = document.documentElement.scrollHeight - innerHeight;
    root.style.setProperty('--p', max > 0 ? Math.min(1, scrollY / max).toFixed(4) : 0);
    root.style.setProperty('--sy', Math.min(scrollY * .05, 60).toFixed(1));
    document.body.classList.toggle('scrolled', scrollY > 60);
  }
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  addEventListener('pointermove', e => {
    if (reduceMotion) return;
    root.style.setProperty('--mx', ((e.clientX / innerWidth) * 2 - 1).toFixed(3));
    root.style.setProperty('--my', ((e.clientY / innerHeight) * 2 - 1).toFixed(3));
  }, { passive: true });

  const tilt = $('#tilt'), stage = $('.card-stage');
  if (tilt && stage && matchMedia('(hover:hover)').matches && !reduceMotion) {
    stage.addEventListener('pointermove', e => {
      const r = tilt.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5;
      const y = (e.clientY - r.top) / r.height - .5;
      tilt.style.transform = `rotateY(${(x * 14).toFixed(1)}deg) rotateX(${(-y * 14).toFixed(1)}deg)`;
      tilt.style.setProperty('--gx', ((x + .5) * 100).toFixed(0) + '%');
      tilt.style.setProperty('--gy', ((y + .5) * 100).toFixed(0) + '%');
    });
    stage.addEventListener('pointerleave', () => { tilt.style.transform = ''; });
  }

  /* ---------------------------------------------------------
     6 · Live countdown (uses the visitor's device clock)
     --------------------------------------------------------- */
  const tiles = {};
  $$('.tile').forEach(t => {
    tiles[t.dataset.unit] = { num: $('.num', t), bar: $('.bar', t), last: null };
  });
  const CIRC = 2 * Math.PI * 44;
  const cdMsg = $('#cdMsg');

  function setUnit(unit, val, max) {
    const t = tiles[unit];
    if (!t || t.last === val) return;
    t.num.textContent = String(val).padStart(2, '0');
    t.num.classList.remove('pop');
    void t.num.offsetWidth;
    t.num.classList.add('pop');
    const off = CIRC * (1 - Math.min(val, max) / max);
    if (t.last !== null && val > t.last) {          // wrapped around (0 → 59): jump without sweeping back
      t.bar.style.transition = 'none';
      t.bar.style.strokeDashoffset = off;
      void t.bar.getBoundingClientRect();
      t.bar.style.transition = '';
    } else {
      t.bar.style.strokeDashoffset = off;
    }
    t.last = val;
  }

  function tick() {
    const now = Date.now();
    const diff = TARGET - now;
    if (diff <= 0) {
      ['days', 'hours', 'minutes', 'seconds'].forEach(u => setUnit(u, 0, 60));
      cdMsg.textContent = now < TARGET + EVENT_LENGTH
        ? 'Today is the day! We can’t wait to celebrate with you.'
        : 'Thank you for celebrating with us. Jazakumullahu khairan.';
      return;
    }
    setUnit('days', Math.floor(diff / 864e5), 60);
    setUnit('hours', Math.floor(diff % 864e5 / 36e5), 24);
    setUnit('minutes', Math.floor(diff % 36e5 / 6e4), 60);
    setUnit('seconds', Math.floor(diff % 6e4 / 1e3), 60);
  }
  tick();
  setInterval(tick, 250);

  /* ---------------------------------------------------------
     7 · Add to calendar (.ics)
     --------------------------------------------------------- */
  $('#saveCal').addEventListener('click', () => {
    const ics = [
      'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Wedding Invitation//EN', 'CALSCALE:GREGORIAN',
      'BEGIN:VEVENT',
      'UID:reception-20270101@wedding-invitation',
      'DTSTAMP:20261212T000000Z',
      'DTSTART:20270101T070000Z',          // 1:00 PM Bangladesh time
      'DTEND:20270101T110000Z',
      'SUMMARY:Wedding Reception of Fabiha & Pallab',
      'LOCATION:Grand Sultan Convention Hall\\, Feni',
      'DESCRIPTION:Wedding Reception of Fabiha Anber Norin & Dr. Md. Amir Abdullah Pallab.\\nMap: ' + MAPS_URL,
      'URL:' + MAPS_URL,
      'BEGIN:VALARM', 'TRIGGER:-P1D', 'ACTION:DISPLAY', 'DESCRIPTION:Wedding reception tomorrow', 'END:VALARM',
      'END:VEVENT', 'END:VCALENDAR'
    ].join('\r\n');
    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'wedding-reception.ics';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  });
})();
