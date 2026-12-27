// Draws the threshold chart on the Work page from the table beneath it, so the
// numbers live in one place. Without JavaScript the table still says it all.
(() => {
  const box = document.querySelector('.explore');
  if (!box) return;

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
    const w = plot.clientWidth, h = Math.min(320, Math.max(230, w * 0.46));
    const lo = rows[0][0], hi = rows.at(-1)[0];
    x = v => pad.l + (v - lo) / (hi - lo) * (w - pad.l - pad.r);
    y = v => h - pad.b - v / top * (h - pad.t - pad.b);

    const svg = node('svg', { viewBox: `0 0 ${w} ${h}`, height: h, 'aria-hidden': 'true' });
    for (let v = 0; v <= top; v += 20) {
      svg.append(node('line', { class: 'grid', x1: pad.l, x2: w - pad.r, y1: y(v), y2: y(v) }),
        node('text', { class: 'tick', x: pad.l - 8, y: y(v) + 4, 'text-anchor': 'end' }, v + '%'));
    }
    for (const v of [0.05, 0.3, 0.5, 0.7, 0.95]) {
      svg.append(node('text', { class: 'tick', x: x(v), y: h - pad.b + 18, 'text-anchor': 'middle' }, v.toFixed(2)));
    }
    svg.append(node('text', { class: 'tick', x: (pad.l + w - pad.r) / 2, y: h - 4, 'text-anchor': 'middle' }, 'Score needed to flag a file'));
    svg.append(node('line', { class: 'cross', y1: pad.t - 6, y2: h - pad.b }));
    for (const s of series) {
      svg.append(node('polyline', { class: 'curve', stroke: s.color, points: rows.map(r => `${x(r[0])},${y(r[s.col])}`).join(' ') }),
        node('circle', { class: 'dot', r: 5, fill: s.color }),
        node('text', { class: 'name-tag', x: pad.l + 4, y: y(rows[0][s.col]) - 9 }, w < 520 ? s.short : s.name));
    }
    plot.replaceChildren(svg);
    show();
  }

  function show() {
    const r = rows[slider.value];
    const cross = plot.querySelector('.cross');
    cross.setAttribute('x1', x(r[0]));
    cross.setAttribute('x2', x(r[0]));
    plot.querySelectorAll('.dot').forEach((d, i) => {
      d.setAttribute('cx', x(r[0]));
      d.setAttribute('cy', y(r[series[i].col]));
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
})();
