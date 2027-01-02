// Motion and charts. Everything here is an extra: without JavaScript every page still reads in full.
(() => {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = v => Math.min(1, Math.max(0, v));
  const pct = v => v.toFixed(1) + '%';

  /* ---------- Things arrive as you reach them ---------- */

  function countUp(el) {
    const end = Number(el.textContent.replace(/\D/g, '')), from = performance.now();
    const tick = now => {
      const t = clamp((now - from) / 1300);
      el.textContent = Math.round(end * (1 - (1 - t) ** 4)).toLocaleString('en-GB');
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  function reveal() {
    const items = document.querySelectorAll('.head, .areas > *, .notyet, .feature, .card, .rows a, .figures, .results tr, .explore, .split > *, .specs, .doc, .project, .role, .stack, .degrees article, .books li, .figure-row > *, .risks figure, .panel, .talk');
    const arrive = new IntersectionObserver(entries => {
      let order = 0;
      for (const { target, isIntersecting, boundingClientRect } of entries) {
        // Anything already above the window counts as seen, so jumping to a link never leaves gaps.
        if (!isIntersecting && boundingClientRect.top > 0) continue;
        arrive.unobserve(target);
        target.style.setProperty('--d', Math.min(order++, 6) * 0.07 + 's');
        target.classList.remove('wait', 'low');
        target.querySelectorAll('[data-count]').forEach(countUp);
      }
    }, { rootMargin: '0px 0px -8% 0px' });
    for (const el of items) {
      // Only hide what is still off screen: nothing the reader can see ever blinks out.
      if (el.getBoundingClientRect().top > innerHeight * 0.92) el.classList.add('low');
      el.classList.add('reveal', 'wait');
      arrive.observe(el);
    }
    addEventListener('beforeprint', () => items.forEach(el => el.classList.remove('wait', 'low')));
  }

  /* ---------- Results table: a bar under every percentage ---------- */

  document.querySelectorAll('.results td.num').forEach(td => td.style.setProperty('--v', parseFloat(td.textContent)));

  /* ---------- Home: the name joins the bar when the big one leaves ---------- */

  const name = document.querySelector('.hero h1');
  if (name) {
    const bar = document.querySelector('.bar');
    new IntersectionObserver(([e]) => bar.classList.toggle('named', !e.isIntersecting), { rootMargin: '-60px 0px 0px 0px' }).observe(name);
  }

  /* ---------- Home: 1,314 files, one dot each ---------- */

  function dotField(field) {
    const FILES = 657, AXIS = 44, KNOB = 58;
    const rows = JSON.parse(document.getElementById('thresholds').textContent);
    const last = rows.length - 1;
    const canvas = field.querySelector('canvas'), ctx = canvas.getContext('2d');
    const rule = field.querySelector('.rule'), knob = field.querySelector('.knob'), slider = field.querySelector('input');
    const caught = document.getElementById('caught'), flagged = document.getElementById('flagged');
    const style = getComputedStyle(document.documentElement);
    const colour = [style.getPropertyValue('--gold-lit'), style.getPropertyValue('--blue-lit')];

    // The table says what share is flagged at each threshold. The drop from one
    // threshold to the next is the number of files whose score lies between them.
    // Pile 0 holds the files that no threshold flags.
    const piles = [1, 2].map(col => {
      const n = rows.map(r => Math.round(FILES * r[col] / 100));
      return [FILES - n[0], ...n.map((v, i) => v - (n[i + 1] ?? 0))];
    });
    const dots = piles.flatMap((pile, side) => pile.flatMap((n, bin) =>
      Array.from({ length: n }, (_, i) => ({ side, bin, i, lit: 0, v: 0, late: Math.random() }))));

    let W, H, mid, step, edge;             // layout
    let target = +slider.value, pos = target; // where the line is going, and where it is
    let start = null, sweeping = false, running = false, before = 0, shown = -1;

    function layout() {
      W = field.clientWidth;
      const [wide, never] = W > 900 ? [5, 20] : W > 560 ? [4, 17] : [2, 12]; // dots across a pile
      const lead = 2.2, gap = 0.8;
      step = W / (never + lead + rows.length * (wide + gap) - gap);
      edge = k => step * (never + lead + k * (wide + gap) - gap / 2);
      const tall = piles.map(p => Math.max(...p.map((n, b) => Math.ceil(n / (b ? wide : never)))));
      H = (tall[0] + tall[1]) * step + AXIS;
      mid = tall[0] * step + AXIS / 2;
      for (const d of dots) {
        const across = d.bin ? wide : never;
        const left = d.bin ? edge(d.bin - 1) + gap / 2 * step : 0;
        d.x = left + (d.i % across + 0.5) * step;
        d.y = mid + (d.side ? 1 : -1) * (AXIS / 2 + (Math.floor(d.i / across) + 0.5) * step);
      }
      const dpr = Math.min(devicePixelRatio || 1, 2);
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      field.style.height = H + 'px';
      field.style.setProperty('--mid', mid + 'px');
      slider.style.left = edge(0) - KNOB / 2 + 'px';
      slider.style.width = edge(last) - edge(0) + KNOB + 'px';
    }

    function paint(age) {
      ctx.clearRect(0, 0, W, H);
      ctx.globalAlpha = 0.28 * clamp((age - 350) / 400); // the track the handle runs along
      ctx.fillStyle = '#fff';
      ctx.fillRect(edge(0), mid - 0.75, edge(last) - edge(0), 1.5);
      for (const side of [0, 1]) {
        ctx.fillStyle = colour[side];
        for (const d of dots) {
          if (d.side !== side) continue;
          const t = clamp((age - d.x / W * 550 - d.late * 420) / 750);
          if (!t) continue;
          const settle = (1 - t) ** 3;
          ctx.globalAlpha = t * clamp(0.5 + 0.5 * d.lit);
          ctx.beginPath();
          ctx.arc(d.x, d.y + (side ? 1 : -1) * settle * 130, Math.max(0, step * (0.2 + 0.19 * d.lit)), 0, 7);
          ctx.fill();
        }
      }
      rule.style.transform = `translateX(${edge(pos)}px)`;
      rule.style.opacity = clamp((age - 350) / 400);
      const at = Math.round(pos);
      if (at !== shown) {
        shown = at;
        const [level, hit, wrong] = rows[at];
        knob.textContent = level.toFixed(2);
        caught.textContent = pct(hit);
        flagged.textContent = pct(wrong);
      }
    }

    function frame(now) {
      start ??= now;
      const age = now - start, dt = Math.min(0.032, (now - before) / 1000 || 0.016);
      before = now;
      if (sweeping) { // the opening: from the strictest setting down to the default
        const t = clamp((age - 950) / 1900);
        pos = last + (target - last) * (t < 0.5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2);
        sweeping = t < 1;
      } else {
        pos += (target - pos) * (1 - Math.exp(-dt * 16));
        if (Math.abs(target - pos) < 0.004) pos = target;
      }
      let busy = sweeping || pos !== target || age < 1900;
      for (const d of dots) { // each dot pops as the line passes it
        const want = d.bin && d.bin - 1 >= pos - 0.02 ? 1 : 0;
        d.v += ((want - d.lit) * (190 + 130 * d.late) - d.v * 17) * dt;
        d.lit += d.v * dt;
        if (Math.abs(want - d.lit) > 0.004 || Math.abs(d.v) > 0.02) busy = true;
      }
      paint(age);
      running = busy;
      if (busy) requestAnimationFrame(frame);
    }

    function wake() {
      if (still) {
        pos = target;
        for (const d of dots) d.lit = d.bin && d.bin - 1 >= pos ? 1 : 0;
        paint(Infinity);
      } else if (!running && start !== null) {
        running = true;
        before = performance.now();
        requestAnimationFrame(frame);
      }
    }

    function describe() {
      const [level, hit, wrong] = rows[target];
      slider.setAttribute('aria-valuetext', `${level.toFixed(2)}: ${pct(hit)} of vulnerable files caught, ${pct(wrong)} of fixed files still flagged`);
    }
    function set(k) {
      sweeping = false;
      target = k;
      slider.value = k;
      describe();
      wake();
    }

    slider.addEventListener('input', () => set(+slider.value));
    // The whole field is a handle; the slider itself is there for the keyboard and screen readers. Touch waits for a sideways drag or a tap, so scrolling past never moves the line.
    const nearest = e => {
      const at = e.clientX - field.getBoundingClientRect().left;
      return Math.round(clamp((at - edge(0)) / (edge(last) - edge(0))) * last);
    };
    let from = null, dragging = false;
    field.addEventListener('pointerdown', e => {
      if (e.button) return;
      from = e;
      dragging = e.pointerType === 'mouse';
      if (!dragging) return;
      e.preventDefault(); // keep focus on the slider, so the arrow keys carry on from here
      slider.focus({ preventScroll: true });
      field.setPointerCapture(e.pointerId);
      set(nearest(e));
    });
    field.addEventListener('pointermove', e => {
      if (!from) return;
      const across = Math.abs(e.clientX - from.clientX), down = Math.abs(e.clientY - from.clientY);
      if (across > 8 && across > down) dragging = true;
      if (dragging) set(nearest(e));
    });
    field.addEventListener('pointerup', e => {
      if (from && (dragging || Math.hypot(e.clientX - from.clientX, e.clientY - from.clientY) < 8)) set(nearest(e));
      from = null;
    });
    field.addEventListener('pointercancel', () => { from = null; });

    field.hidden = document.querySelector('.field-note').hidden = false;
    layout();
    describe();
    if (still) {
      wake();
    } else {
      rule.style.opacity = 0;
      const seen = new IntersectionObserver(([e]) => {
        if (!e.isIntersecting) return;
        seen.disconnect();
        pos = last;
        sweeping = running = true;
        requestAnimationFrame(frame);
      }, { threshold: 0.2 });
      seen.observe(field);
    }
    let width = W;
    new ResizeObserver(() => {
      if (field.clientWidth === width) return;
      width = field.clientWidth;
      layout();
      if (still || (start !== null && !running)) paint(Infinity);
    }).observe(field);
  }

  /* ---------- Work: the same table as a chart ---------- */
  // Drawn from the table beneath it, so the numbers live in one place.

  function chart(box) {
    const rows = [...box.querySelectorAll('tbody tr')].map(tr => [...tr.cells].map(c => parseFloat(c.textContent)));
    const series = [
      { col: 1, name: 'Vulnerable files caught', short: 'Caught', color: 'var(--gold)' },
      { col: 2, name: 'Fixed files still flagged', short: 'Still flagged', color: 'var(--blue)' },
    ];
    const plot = box.querySelector('.plot');
    const slider = box.querySelector('input');
    const out = box.querySelector('output');
    const pad = { l: 40, r: 12, t: 26, b: 42 };
    const top = 80;
    let x, y;

    const node = (tag, attrs, text) => {
      const n = document.createElementNS('http://www.w3.org/2000/svg', tag);
      for (const k in attrs) n.setAttribute(k, attrs[k]);
      if (text) n.textContent = text;
      return n;
    };

    function draw() {
      const w = plot.clientWidth, h = Math.min(340, Math.max(230, w * 0.46));
      const lo = rows[0][0], hi = rows.at(-1)[0];
      x = v => pad.l + (v - lo) / (hi - lo) * (w - pad.l - pad.r);
      y = v => h - pad.b - v / top * (h - pad.t - pad.b);
      const line = (col, list = rows) => list.map(r => `${x(r[0])},${y(r[col])}`).join(' ');

      const svg = node('svg', { viewBox: `0 0 ${w} ${h}`, height: h, 'aria-hidden': 'true' });
      for (let v = 0; v <= top; v += 20) {
        svg.append(node('line', { class: 'grid', x1: pad.l, x2: w - pad.r, y1: y(v), y2: y(v) }),
          node('text', { class: 'tick', x: pad.l - 8, y: y(v) + 4, 'text-anchor': 'end' }, v + '%'));
      }
      for (const v of [0.05, 0.3, 0.5, 0.7, 0.95]) {
        svg.append(node('text', { class: 'tick', x: x(v), y: h - pad.b + 18, 'text-anchor': 'middle' }, v.toFixed(2)));
      }
      svg.append(node('text', { class: 'tick', x: (pad.l + w - pad.r) / 2, y: h - 4, 'text-anchor': 'middle' }, 'Score needed to flag a file'),
        node('polygon', { class: 'between', points: line(1) + ' ' + line(2, [...rows].reverse()) }),
        node('line', { class: 'cross', y1: pad.t - 6, y2: h - pad.b }));
      for (const s of series) {
        svg.append(node('polyline', { class: 'curve', pathLength: 1, stroke: s.color, points: line(s.col) }),
          node('text', { class: 'name-tag', x: pad.l + 4, y: y(rows[0][s.col]) - 9 }, w < 520 ? s.short : s.name));
      }
      for (const s of series) svg.append(node('circle', { class: 'dot', r: 6.5, fill: s.color }));
      plot.replaceChildren(svg);
      show();
    }

    function show() {
      const r = rows[slider.value];
      plot.querySelector('.cross').style.transform = `translateX(${x(r[0])}px)`;
      plot.querySelectorAll('.dot').forEach((d, i) => {
        d.style.transform = `translate(${x(r[0])}px, ${y(r[series[i].col])}px)`;
      });
      const bold = v => Object.assign(document.createElement('strong'), { textContent: v });
      out.replaceChildren('At ', bold(r[0].toFixed(2)), ', the judges catch ', bold(r[1] + '%'), ' of vulnerable files and flag ',
        bold(r[2] + '%'), ' of fixed ones. ', bold(r[3] + '%'), ' of all files would go on to the next judge.');
      slider.setAttribute('aria-valuetext', out.textContent);
    }

    const point = e => {
      const at = e.clientX - plot.getBoundingClientRect().left;
      slider.value = rows.reduce((best, r, i) => Math.abs(x(r[0]) - at) < Math.abs(x(rows[best][0]) - at) ? i : best, 0);
      show();
    };
    plot.addEventListener('pointermove', point);
    plot.addEventListener('pointerdown', point);
    slider.addEventListener('input', show);
    box.querySelector('.live').hidden = false;
    new ResizeObserver(draw).observe(plot);
  }

  /* ---------- The bar: groups open on hover in the stylesheet, and on a click here ---------- */

  document.querySelectorAll('.menu .group').forEach(group => {
    const button = group.querySelector('button');
    const open = on => { group.classList.toggle('open', on); button.setAttribute('aria-expanded', on); };
    button.addEventListener('click', () => open(!group.classList.contains('open')));
    group.addEventListener('focusout', e => { if (!group.contains(e.relatedTarget)) open(false); });
    group.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') open(false); });
    group.addEventListener('keydown', e => { if (e.key === 'Escape') { open(false); button.focus(); } });
  });
  const sheet = document.querySelector('.sheet');
  document.addEventListener('click', e => { if (sheet.open && !sheet.contains(e.target)) sheet.open = false; });
  sheet.addEventListener('keydown', e => { if (e.key === 'Escape') { sheet.open = false; sheet.firstElementChild.focus(); } });

  /* ---------- Home: logos drift past, and the dunes answer the cards ---------- */

  const track = document.querySelector('.track');
  if (track && !still) {
    const copy = track.firstElementChild.cloneNode(true);
    copy.setAttribute('aria-hidden', 'true');
    track.append(copy);
    track.classList.add('moving');
  }
  const dunes = document.querySelector('.dunes');
  if (dunes) document.querySelectorAll('.cards article, .crest').forEach(el => {
    const area = el.classList[el.classList.length - 1];
    const on = () => { dunes.dataset.on = area; }, off = () => { delete dunes.dataset.on; };
    el.addEventListener('pointerenter', on);
    el.addEventListener('pointerleave', off);
    el.addEventListener('focusin', on);
    el.addEventListener('focusout', off);
  });

  /* ---------- Blog: show one kind of post ---------- */

  const filters = document.querySelector('.filters');
  if (filters) {
    filters.hidden = false;
    filters.addEventListener('click', e => {
      const chosen = e.target.closest('button');
      if (!chosen) return;
      filters.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b === chosen));
      document.querySelectorAll('.posts').forEach(s => { s.hidden = chosen.dataset.show !== 'all' && s.id !== chosen.dataset.show; });
    });
  }

  /* ---------- Live sites: a picture until someone asks for the real one ---------- */

  if (innerWidth > 760) document.querySelectorAll('.embed').forEach(box => {
    const pane = box.querySelector('.pane'), button = document.createElement('button'), label = document.createElement('span');
    label.className = 'btn';
    label.textContent = 'Use it here';
    button.type = 'button';
    button.setAttribute('aria-label', `Load ${box.dataset.title} in this page`);
    button.append(label);
    button.addEventListener('click', () => {
      const frame = Object.assign(document.createElement('iframe'), { src: box.dataset.src, title: box.dataset.title });
      pane.replaceChildren(frame);
      frame.focus();
    });
    pane.append(button);
  });

  const field = document.querySelector('.field');
  if (field) dotField(field);
  const box = document.querySelector('.explore');
  if (box) chart(box);
  if (!still) reveal();
})();
