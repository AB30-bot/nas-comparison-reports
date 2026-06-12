/* ============================================================
   DS225+ vs F2-212 — interactions
   ============================================================ */
(function () {
  'use strict';
  const $ = (s, c) => (c || document).querySelector(s);
  const $$ = (s, c) => Array.from((c || document).querySelectorAll(s));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Scroll progress bar ---------- */
  const progress = $('#scrollProgress');
  const toTop = $('#toTop');
  function onScroll() {
    const h = document.documentElement;
    const max = h.scrollHeight - h.clientHeight;
    const pct = max > 0 ? (h.scrollTop / max) * 100 : 0;
    progress.style.width = pct + '%';
    toTop.classList.toggle('show', h.scrollTop > 600);
  }
  document.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Cursor glow ---------- */
  const glow = $('.cursor-glow');
  if (!reduceMotion && window.matchMedia('(pointer:fine)').matches) {
    let gx = 0, gy = 0, cx = 0, cy = 0;
    document.addEventListener('mousemove', e => { gx = e.clientX; gy = e.clientY; });
    (function loop() {
      cx += (gx - cx) * 0.12; cy += (gy - cy) * 0.12;
      glow.style.transform = `translate(${cx}px,${cy}px)`;
      requestAnimationFrame(loop);
    })();
  } else if (glow) {
    glow.style.display = 'none';
  }

  /* ---------- Reveal on scroll ---------- */
  const revealObs = new IntersectionObserver((entries) => {
    entries.forEach(en => {
      if (en.isIntersecting) {
        en.target.classList.add('visible');
        revealObs.unobserve(en.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
  $$('.reveal').forEach(el => revealObs.observe(el));

  /* ---------- Count-up numbers ---------- */
  function countUp(el) {
    const target = parseFloat(el.dataset.count);
    const prefix = el.dataset.prefix || '';
    const suffix = el.dataset.suffix || '';
    const dur = 1400;
    let start = null;
    function tick(t) {
      if (start === null) start = t;
      const p = Math.min((t - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = prefix + Math.round(target * eased) + suffix;
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  const countObs = new IntersectionObserver((entries) => {
    entries.forEach(en => {
      if (en.isIntersecting) { countUp(en.target); countObs.unobserve(en.target); }
    });
  }, { threshold: 0.6 });
  $$('.num[data-count]').forEach(el => countObs.observe(el));

  /* ---------- Spec table data + win highlighting ---------- */
  // win: 'syn' | 'terra' | null  (which value is the stronger one)
  const SPECS = [
    { cat: 'core', f: 'Released', s: '2025', t: '2024', win: 's' },
    { cat: 'core', f: 'Processor', s: 'Intel Celeron J4125 (x86, 4-core)', t: 'Realtek RTD1619B (ARM, 4-core)', win: 's' },
    { cat: 'core', f: 'CPU speed', s: '2.0–2.7 GHz', t: '1.7 GHz', win: 's' },
    { cat: 'core', f: 'Memory', s: '2 GB DDR4 (up to 6 GB)', t: '1 GB DDR4 (fixed)', win: 's' },
    { cat: 'core', f: 'Hardware transcoding', s: 'Yes (Intel QuickSync)', t: '4K decode, weak transcode', win: 's' },
    { cat: 'storage', f: 'Drive bays', s: '2 × SATA', t: '2 × SATA', win: null },
    { cat: 'storage', f: 'Max raw capacity', s: '~40 TB', t: '~44 TB', win: 't' },
    { cat: 'storage', f: 'RAID modes', s: 'SHR, Basic, JBOD, 0, 1', t: 'TRAID, 0, 1, JBOD, Single', win: null },
    { cat: 'storage', f: 'File systems', s: 'Btrfs, ext4', t: 'Btrfs, ext4', win: null },
    { cat: 'storage', f: 'Any drive brand', s: 'Yes (since DSM 7.3)', t: 'Yes, always', win: 't' },
    { cat: 'network', f: 'Ethernet', s: '2.5GbE + 1GbE', t: '1GbE (2.5GbE via USB)', win: 's' },
    { cat: 'network', f: 'USB ports', s: '2 × USB 3.2 Gen 1', t: '1 × USB 3.0 + 1 × USB 2.0', win: 's' },
    { cat: 'network', f: 'Read / write speed', s: '282 / 217 MB/s', t: '~110 / 75 MB/s', win: 's' },
    { cat: 'phys', f: 'Dimensions', s: '165 × 108 × 232 mm', t: '222 × 119 × 154 mm', win: null },
    { cat: 'phys', f: 'Weight (diskless)', s: '1.3 kg', t: '1.3 kg', win: null },
    { cat: 'phys', f: 'Power (idle)', s: '6.08 W', t: '10.4 W', win: 's' },
    { cat: 'phys', f: 'Power (active)', s: '16.98 W', t: '21.1 W', win: 's' },
    { cat: 'phys', f: 'Noise', s: '19.6 dB(A)', t: 'Quiet (managed fan)', win: null },
    { cat: 'phys', f: 'Warranty', s: '3 years (to 5)', t: '2 years', win: 's' },
    { cat: 'phys', f: 'Price', s: '~$340', t: '~$170', win: 't' },
    { cat: 'core', f: 'Operating system', s: 'DSM 7.3', t: 'TOS 5.1', win: 's' }
  ];

  const specTable = $('#specTable');
  SPECS.forEach(row => {
    const r = document.createElement('div');
    r.className = 'spec-row';
    r.dataset.cat = row.cat;
    r.innerHTML =
      `<div class="spec-feature">${row.f}</div>` +
      `<div class="spec-syn${row.win === 's' ? ' win' : ''}">${row.s}</div>` +
      `<div class="spec-terra${row.win === 't' ? ' win' : ''}">${row.t}</div>`;
    specTable.appendChild(r);
  });

  /* ---------- Spec filter ---------- */
  $$('#specFilter .chip').forEach(btn => {
    btn.addEventListener('click', () => {
      $$('#specFilter .chip').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.dataset.cat;
      $$('#specTable .spec-row:not(.spec-header)').forEach(r => {
        r.classList.toggle('hide', cat !== 'all' && r.dataset.cat !== cat);
      });
    });
  });

  /* ---------- Benchmark bars ---------- */
  // max defines the 100% reference for each metric; lowerBetter inverts the framing text only
  const BENCH = [
    { name: 'Sequential read', hint: 'higher is better · MB/s', max: 300,
      syn: 282, terra: 110, synTxt: '282 MB/s', terraTxt: '110 MB/s' },
    { name: 'Sequential write', hint: 'higher is better · MB/s', max: 300,
      syn: 217, terra: 75, synTxt: '217 MB/s', terraTxt: '75 MB/s' },
    { name: 'Network throughput', hint: 'higher is better · Gigabit', max: 2.5,
      syn: 2.5, terra: 1, synTxt: '2.5 GbE', terraTxt: '1 GbE' },
    { name: 'Memory ceiling', hint: 'higher is better · GB', max: 6,
      syn: 6, terra: 1, synTxt: '6 GB', terraTxt: '1 GB' },
    { name: 'Price', hint: 'lower is better · USD', max: 340,
      syn: 340, terra: 170, synTxt: '$340', terraTxt: '$170', lowerBetter: true },
    { name: 'Idle power draw', hint: 'lower is better · Watts', max: 21.1,
      syn: 6.08, terra: 10.4, synTxt: '6.1 W', terraTxt: '10.4 W', lowerBetter: true }
  ];

  const benchList = $('#benchList');
  BENCH.forEach(b => {
    const wrap = document.createElement('div');
    wrap.className = 'bench-item reveal';
    wrap.innerHTML =
      `<div class="bench-label"><span class="name">${b.name}</span><span class="hint">${b.hint}</span></div>
       <div class="bench-pair">
         <div class="bar-track">
           <span class="bar-side-label">Synology</span>
           <div class="bar-fill syn" data-w="${(b.syn / b.max) * 100}">${b.synTxt}</div>
         </div>
         <div class="bar-track">
           <span class="bar-side-label">TerraMaster</span>
           <div class="bar-fill terra" data-w="${(b.terra / b.max) * 100}">${b.terraTxt}</div>
         </div>
       </div>`;
    benchList.appendChild(wrap);
    revealObs.observe(wrap);
  });

  const barObs = new IntersectionObserver((entries) => {
    entries.forEach(en => {
      if (en.isIntersecting) {
        $$('.bar-fill', en.target).forEach((bar, i) => {
          setTimeout(() => { bar.style.width = bar.dataset.w + '%'; }, 120 * i + 120);
        });
        barObs.unobserve(en.target);
      }
    });
  }, { threshold: 0.4 });
  $$('.bench-item').forEach(el => barObs.observe(el));

  /* ---------- Radar chart ---------- */
  const RADAR = {
    axes: ['Raw power', 'Media', 'Software', 'Expandability', 'Efficiency', 'Value'],
    syn:   [9, 9, 10, 7, 6, 6],
    terra: [5, 6, 6, 4, 9, 9]
  };
  const svg = $('#radarSvg');
  const NS = 'http://www.w3.org/2000/svg';
  const CX = 230, CY = 230, R = 150, N = RADAR.axes.length;

  function point(i, val) {
    const ang = (Math.PI * 2 * i) / N - Math.PI / 2;
    const r = (val / 10) * R;
    return [CX + r * Math.cos(ang), CY + r * Math.sin(ang)];
  }
  function poly(arr) { return arr.map((v, i) => point(i, v).join(',')).join(' '); }

  // rings
  [0.25, 0.5, 0.75, 1].forEach(f => {
    const ring = document.createElementNS(NS, 'polygon');
    ring.setAttribute('class', 'radar-ring');
    ring.setAttribute('points', RADAR.axes.map((_, i) => point(i, 10 * f).join(',')).join(' '));
    svg.appendChild(ring);
  });
  // axes + labels
  RADAR.axes.forEach((label, i) => {
    const [x, y] = point(i, 10);
    const axis = document.createElementNS(NS, 'line');
    axis.setAttribute('class', 'radar-axis');
    axis.setAttribute('x1', CX); axis.setAttribute('y1', CY);
    axis.setAttribute('x2', x); axis.setAttribute('y2', y);
    svg.appendChild(axis);

    const [lx, ly] = point(i, 11.6);
    const txt = document.createElementNS(NS, 'text');
    txt.setAttribute('class', 'radar-label');
    txt.setAttribute('x', lx); txt.setAttribute('y', ly);
    txt.setAttribute('text-anchor', Math.abs(lx - CX) < 12 ? 'middle' : (lx < CX ? 'end' : 'start'));
    txt.setAttribute('dominant-baseline', 'middle');
    txt.textContent = label;
    svg.appendChild(txt);
  });
  // polygons
  const polyTerra = document.createElementNS(NS, 'polygon');
  polyTerra.setAttribute('class', 'radar-poly terra');
  polyTerra.setAttribute('points', poly(RADAR.terra));
  polyTerra.dataset.layer = 'terra';
  svg.appendChild(polyTerra);

  const polySyn = document.createElementNS(NS, 'polygon');
  polySyn.setAttribute('class', 'radar-poly syn');
  polySyn.setAttribute('points', poly(RADAR.syn));
  polySyn.dataset.layer = 'syn';
  svg.appendChild(polySyn);

  // animate in (scale from center)
  if (!reduceMotion) {
    [polySyn, polyTerra].forEach(p => { p.style.transform = 'scale(0)'; });
    const radarObs = new IntersectionObserver((entries) => {
      entries.forEach(en => {
        if (en.isIntersecting) {
          [polyTerra, polySyn].forEach((p, i) => setTimeout(() => { p.style.transform = 'scale(1)'; }, i * 180));
          radarObs.unobserve(en.target);
        }
      });
    }, { threshold: 0.4 });
    radarObs.observe(svg);
  }

  // legend toggles
  $$('.legend-item').forEach(item => {
    item.addEventListener('click', () => {
      item.classList.toggle('active');
      const layer = item.dataset.layer;
      const target = layer === 'syn' ? polySyn : polyTerra;
      target.classList.toggle('dim', !item.classList.contains('active'));
    });
  });

  /* ---------- Guide tabs ---------- */
  $$('.guide-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      $$('.guide-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const which = tab.dataset.guide;
      $('#guideSyn').classList.toggle('hidden', which !== 'syn');
      $('#guideTerra').classList.toggle('hidden', which !== 'terra');
    });
  });

  /* ---------- Recommender ---------- */
  const RESULTS = {
    syn: 'Your priorities point to the <strong>Synology DS225+</strong>. Its Intel processor, faster networking and superior software make it the more capable choice — worth the extra spend if power and flexibility matter to you.',
    terra: 'Your priorities point to the <strong>TerraMaster F2-212</strong>. It nails the essentials at roughly half the price, sips power, and lets you use any drive — ideal for dependable, low-cost storage.',
    tie: 'It is a genuine tie. Both boxes suit your needs, so let the price decide: stretch to the <strong>Synology</strong> for more power, or save with the <strong>TerraMaster</strong>.',
    none: 'Pick one or more priorities above to see your match.'
  };
  let synScore = 0, terraScore = 0;
  const meterSyn = $('#meterSyn'), meterTerra = $('#meterTerra'), resultText = $('#resultText');

  function renderResult() {
    const total = synScore + terraScore;
    const sPct = total ? (synScore / total) * 100 : 0;
    const tPct = total ? (terraScore / total) * 100 : 0;
    meterSyn.style.setProperty('--w', sPct + '%');
    meterTerra.style.setProperty('--w', tPct + '%');
    $('b', meterSyn).textContent = synScore;
    $('b', meterTerra).textContent = terraScore;
    let key = 'none';
    if (total > 0) key = synScore === terraScore ? 'tie' : (synScore > terraScore ? 'syn' : 'terra');
    resultText.innerHTML = RESULTS[key];
  }
  $$('.pick').forEach(btn => {
    btn.addEventListener('click', () => {
      btn.classList.toggle('on');
      const isOn = btn.classList.contains('on');
      const delta = isOn ? 1 : -1;
      if (btn.dataset.pick === 'syn') synScore += delta; else terraScore += delta;
      renderResult();
    });
  });

  /* ---------- Dot nav active state ---------- */
  const dots = $$('.dot-nav .dot');
  const sectionMap = dots.map(d => ({ dot: d, sec: $(d.getAttribute('href')) })).filter(x => x.sec);
  const navObs = new IntersectionObserver((entries) => {
    entries.forEach(en => {
      if (en.isIntersecting) {
        dots.forEach(d => d.classList.remove('active'));
        const match = sectionMap.find(x => x.sec === en.target);
        if (match) match.dot.classList.add('active');
      }
    });
  }, { threshold: 0.5 });
  sectionMap.forEach(x => navObs.observe(x.sec));

  /* ---------- 3D tilt on contender cards ---------- */
  if (!reduceMotion && window.matchMedia('(pointer:fine)').matches) {
    $$('[data-tilt]').forEach(card => {
      card.addEventListener('mousemove', e => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `perspective(900px) rotateY(${px * 6}deg) rotateX(${-py * 6}deg) translateY(-4px)`;
      });
      card.addEventListener('mouseleave', () => { card.style.transform = ''; });
    });
  }
})();
