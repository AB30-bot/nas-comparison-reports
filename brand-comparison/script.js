/* ============================================================
   Synology vs TerraMaster — interactions & data
   ============================================================ */
(function () {
  'use strict';
  const $ = (s, c) => (c || document).querySelector(s);
  const $$ = (s, c) => Array.from((c || document).querySelectorAll(s));
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------- DATA ---------------- */

  const H2H = [
    { dim: 'Software & apps', syn: 'DSM is the most mature, polished NAS OS with a deep first-party app suite.', terra: 'TOS 6 is modern and free, but the app library is leaner.', edge: 'syn' },
    { dim: 'Ease of setup', syn: 'Guided, beginner-proof wizard — the gold standard.', terra: 'Easy day-to-day, but first install is a little clunkier.', edge: 'syn' },
    { dim: 'Hardware value', syn: 'You pay a clear premium for the software.', terra: 'Far more CPU, RAM and DDR5 per dollar.', edge: 'terra' },
    { dim: 'Performance / CPU', syn: 'Recent Plus models use CPUs with no graphics engine.', terra: 'Intel chips with iGPUs and up to 10 cores.', edge: 'terra' },
    { dim: 'Media transcoding', syn: 'Removed on 2025 Plus models (DS225+/DS425+); weak elsewhere.', terra: 'Strong Intel hardware transcoding across the range.', edge: 'terra' },
    { dim: 'Networking', syn: 'Desktop line tops out at dual 2.5GbE.', terra: 'Dual 2.5GbE standard; native 10GbE on higher tiers.', edge: 'terra' },
    { dim: 'Drive freedom', syn: 'Open for SATA again (DSM 7.3); NVMe pools still locked.', terra: 'Always open — any drive, even a third-party OS.', edge: 'terra' },
    { dim: 'Backup tools', syn: 'Active Backup for Business is best-in-class and free.', terra: 'Solid unified backup, but less deep.', edge: 'syn' },
    { dim: 'Mobile apps', syn: 'Mature, reliable, regularly updated.', terra: 'Functional and improving, but rougher.', edge: 'syn' },
    { dim: 'Surveillance', syn: 'Powerful, but only ~2 free camera licenses.', terra: 'Up to 32 cameras with no per-camera fee.', edge: 'terra' },
    { dim: 'Community & support', syn: 'Huge community and documentation.', terra: 'Smaller, growing community.', edge: 'syn' },
    { dim: 'Update longevity', syn: 'About a decade of updates — ~9 years full, then security fixes.', terra: 'Shorter, less clearly documented window.', edge: 'syn' }
  ];

  const SPECS = {
    budget: {
      label: 'Budget · 2-bay entry',
      syn: { model: 'DS225+', year: '2025', price: '~$340', best: 'Fast 2.5GbE backups and everyday file sync in a compact 2-bay.',
        rows: [['Processor', 'Intel Celeron J4125'], ['Architecture', 'x86 · 4-core'], ['Memory', '2 GB → 6 GB', false], ['Bays', '2-bay'], ['Network', '2.5GbE + 1GbE', true], ['Transcoding', 'No (removed in DSM)', false], ['Price', '~$340', false]] },
      terra: { model: 'F2-212', year: '2023', price: '~$169', best: 'The cheapest way into a real NAS for files and 4K streaming.',
        rows: [['Processor', 'Realtek RTD1619B'], ['Architecture', 'ARM · 4-core'], ['Memory', '1 GB (fixed)', false], ['Bays', '2-bay'], ['Network', '1GbE', false], ['Transcoding', 'Yes (4K decode)', true], ['Price', '~$169', true]] }
    },
    mainstream: {
      label: 'Mainstream · 4-bay all-rounder',
      syn: { model: 'DS423+', year: '2023', price: '~$485', best: 'A 4-bay Plex media server with strong hardware transcoding.',
        rows: [['Processor', 'Intel Celeron J4125'], ['Architecture', 'x86 · 4-core'], ['Memory', '2 GB → 6 GB', false], ['Bays', '4-bay + 2 NVMe'], ['Network', '2 × 1GbE', false], ['Transcoding', 'Yes (QuickSync)', true], ['Price', '~$485', true]] },
      terra: { model: 'F4-424', year: '2024', price: '~$500', best: 'A balanced x86 4-bay with DDR5 memory and faster 2.5GbE.',
        rows: [['Processor', 'Intel N95'], ['Architecture', 'x86 · 4-core'], ['Memory', '8 GB → 32 GB DDR5', true], ['Bays', '4-bay + 2 NVMe'], ['Network', '2 × 2.5GbE', true], ['Transcoding', 'Yes (Intel UHD)', true], ['Price', '~$500', false]] }
    },
    prosumer: {
      label: 'Prosumer · power and reliability',
      syn: { model: 'DS925+', year: '2025', price: '~$686', best: 'ECC memory, VMs and business apps — but not a media box.',
        rows: [['Processor', 'AMD Ryzen V1500B'], ['Architecture', 'x86 · 4-core/8-thread'], ['Memory', '4 GB ECC → 32 GB', true], ['Bays', '4-bay + 2 NVMe'], ['Network', '2 × 2.5GbE'], ['Transcoding', 'No (no iGPU)', false], ['Price', '~$686', true]] },
      terra: { model: 'F4-424 Pro', year: '2024', price: '~$700', best: 'An 8-core media powerhouse for many Plex streams, Docker and VMs.',
        rows: [['Processor', 'Intel Core i3-N305'], ['Architecture', 'x86 · 8-core'], ['Memory', '16–32 GB DDR5', true], ['Bays', '4-bay + 2 NVMe'], ['Network', '2 × 2.5GbE'], ['Transcoding', 'Yes (Intel UHD)', true], ['Price', '~$700', false]] }
    },
    power: {
      label: 'Power · 10GbE & maximum speed',
      syn: { note: true, model: 'No desktop rival', message: "Synology's desktop line stops at 2.5GbE. For native 10GbE you must jump to its rack-mount or XS-class units, which cost far more — there's no direct desktop answer to the Max here." },
      terra: { model: 'F4-424 Max', year: '2024', price: '~$900', best: '10GbE bandwidth (~2,000 MB/s) for 4K editing and heavy Plex.',
        rows: [['Processor', 'Intel Core i5-1235U'], ['Architecture', 'x86 · 10-core/12-thread'], ['Memory', '8 GB → 64 GB DDR5', true], ['Bays', '4-bay + 2 NVMe'], ['Network', '2 × 10GbE', true], ['Transcoding', 'Yes (Iris Xe)', true], ['Price', '~$900']] }
    }
  };

  const SCENARIOS = [
    { case: 'My first NAS — it just needs to work', winner: 'syn', reason: 'DSM is the most polished, best-documented system, so beginners hit fewer dead ends than on the still-maturing TOS.' },
    { case: 'A Plex / Jellyfin 4K media server', winner: 'terra', reason: 'TerraMaster keeps Intel chips with graphics across its range for strong hardware transcoding, while many current Synology models removed it.' },
    { case: 'A small business with ~10 users', winner: 'syn', reason: 'Free Active Backup for Business, snapshots and longer security support make Synology the safer business platform.' },
    { case: 'Backing up a big photo library', winner: 'syn', reason: 'Synology Photos has mature AI tagging and reliable mobile auto-upload that TerraMaster does not yet match.' },
    { case: 'The most storage and power per dollar', winner: 'terra', reason: 'TerraMaster usually undercuts a comparable Synology by $100–240 while offering equal or better CPU, RAM and NVMe.' },
    { case: 'Security cameras on a budget', winner: 'terra', reason: 'TerraMaster supports up to 32 cameras with no per-camera fee; Synology includes only ~2 licenses and charges for more.' },
    { case: 'Maximum speed with 10GbE', winner: 'terra', reason: 'TerraMaster ships native 10GbE and flexible NVMe, while Synology desktop units stop at 2.5GbE.' },
    { case: 'Polished software and long support', winner: 'syn', reason: 'DSM leads on security, update cadence and ecosystem depth, with the longest support life in the category.' },
    { case: 'Freedom to use any drives I want', winner: 'either', reason: 'TerraMaster has always been open, and DSM 7.3 restored third-party SATA support — though Synology still locks NVMe pools.' },
    { case: 'A homelab for Docker and VMs', winner: 'either', reason: "Synology's tools are more refined, but TerraMaster gives far more raw CPU and RAM per dollar for tinkerers." }
  ];

  const PICK_SYN = [
    'You are new to all this and want the smoothest, best-documented setup.',
    'You need license-free, business-grade backup and Btrfs snapshots.',
    'You want a mature photo app with AI tagging and reliable auto-backup.',
    'Long-term security updates matter more to you than the upfront price.',
    'You value a deep, stable app ecosystem over raw hardware specs.',
    'You are happy to pay a premium for a system you can trust for years.'
  ];
  const PICK_TERRA = [
    'You want the most CPU, RAM, bays and NVMe per dollar.',
    'You need real hardware transcoding for a 4K Plex or Jellyfin server.',
    'You want native or upgradeable 10GbE and all-flash speed.',
    'You run surveillance and want many cameras without license fees.',
    'You want total freedom to use any drive, with no brand lock-in.',
    'You are comfortable with younger software and might run TrueNAS.',
    'You are a tinkerer who prizes raw value for Docker and VMs.'
  ];

  const QUIZ = [
    { t: 'Easiest setup for a beginner', w: 'syn' },
    { t: 'Best free backup software', w: 'syn' },
    { t: 'Lowest price for the hardware', w: 'terra' },
    { t: '4K Plex / media transcoding', w: 'terra' },
    { t: 'Polished photo app with AI', w: 'syn' },
    { t: '10GbE / maximum speed', w: 'terra' },
    { t: 'Use any drive, upgrade cheaply', w: 'terra' },
    { t: 'Longest software support', w: 'syn' },
    { t: 'Docker & VMs on a budget', w: 'terra' },
    { t: 'Business backups & reliability', w: 'syn' }
  ];

  const GLOSSARY = [
    ['NAS (Network Attached Storage)', 'A small always-on box of hard drives that plugs into your network. Any device at home can save files to it and stream media from it — a private cloud you actually own.'],
    ['RAID', 'A way of combining several drives so they act as one. Depending on the type, it can make storage faster, protect your files if a drive dies, or both.'],
    ['RAID 1', 'Writes the same data to two drives at once, so each is an exact copy. If one drive fails your files are safe on the other, but you only get the space of a single drive.'],
    ['SHR (Synology Hybrid RAID)', "Synology's beginner-friendly RAID that lets you mix drives of different sizes and still use most of the space, while surviving a drive failure."],
    ['TRAID (TerraMaster RAID)', "TerraMaster's flexible RAID and its answer to SHR. It also mixes drive sizes, uses space efficiently, and protects against a failed drive — set up without the technical fuss."],
    ['JBOD', 'Glues several drives into one big pool with no failure protection. You get the full combined space, but if any one drive dies you can lose the whole pool.'],
    ['Btrfs vs ext4', 'Two file systems — the formats a NAS uses to organize data. Btrfs adds modern safety features like snapshots and self-healing; ext4 is older, simpler and a touch faster.'],
    ['Snapshot', 'A point-in-time picture of your files that uses almost no extra space. If files are deleted, changed, or hit by ransomware, you can roll back in seconds.'],
    ['Hardware transcoding', 'When a built-in video chip converts a movie on the fly into a format your phone or TV can play, keeping playback smooth without overloading the processor.'],
    ['2.5GbE / 10GbE', 'Faster network ports. 2.5GbE moves data about 2.5× faster than the standard 1-gigabit port; 10GbE is roughly ten times faster — if your router or switch supports it.'],
    ['Hot-swap', 'Pulling out and replacing a drive while the NAS stays powered on, so you can swap a failed or full drive without shutting everything down.'],
    ['NVMe cache', 'One or two very fast SSDs added to a NAS to speed up access to files you use often, acting as a quick buffer in front of the slower spinning drives.']
  ];

  const FAQ = [
    ['Which brand is better for a first-time buyer?', 'Synology is the safer pick if you want a mature, polished system with years of guides and community help behind it. TerraMaster suits buyers who care most about hardware and price and do not mind software that is still maturing.'],
    ['Which gives better value for the hardware?', 'TerraMaster, almost always. For a similar price it tends to include a faster processor, more memory, DDR5 and quicker networking. Synology charges more, and part of that price pays for its refined software and long track record.'],
    ['Is the software better on Synology or TerraMaster?', "Synology's DSM is widely seen as the most polished and beginner-friendly NAS software, with the deepest library of first-party apps. TerraMaster's TOS is improving quickly — TOS 6 is modern and free — but it is younger, with fewer apps and a smaller support community."],
    ['Which is better for a 4K Plex media server?', 'TerraMaster, in most cases. It keeps Intel chips with built-in graphics across its lineup for smooth 4K hardware transcoding. Several recent Synology models scaled back or removed transcoding, so always check the exact model before you buy.'],
    ['Are the drives locked to the brand?', 'TerraMaster has always let you use any third-party drive. Synology tightened this in 2025, then reversed course in DSM 7.3 (October 2025) to allow third-party SATA drives again — though it still locks NVMe storage pools to its own branded SSDs.'],
    ['Which is more future-proof and expandable?', 'Look at drive bays, NVMe cache slots and network speed. TerraMaster often includes DDR5, NVMe slots and 2.5GbE — even 10GbE — on cheaper units, while with Synology you usually step up to a pricier model for the same features.'],
    ['How do long-term support and reliability compare?', 'Synology has a longer history, steady security updates (roughly a decade — about nine years of full support, then several more of security fixes), and a large user base, which gives many buyers extra peace of mind. TerraMaster is newer to software and had some security issues in the past, but TOS 6 added stronger protections.'],
    ['Can I run my own operating system, like TrueNAS?', 'Yes on TerraMaster — it officially allows you to install TrueNAS or UnRAID without voiding the hardware warranty, which tinkerers love. Synology is a closed appliance designed to run only its own DSM software.']
  ];

  /* ---------------- RENDER: head-to-head ---------------- */
  const h2h = $('#h2h');
  let synEdges = 0, terraEdges = 0;
  H2H.forEach(r => {
    if (r.edge === 'syn') synEdges++; else if (r.edge === 'terra') terraEdges++;
    const edgeLabel = r.edge === 'syn' ? 'Synology' : r.edge === 'terra' ? 'TerraMaster' : 'Even';
    const row = document.createElement('div');
    row.className = 'h2h-row';
    row.innerHTML =
      `<div class="h2h-dim">${r.dim}</div>
       <div class="h2h-cell syn${r.edge === 'syn' ? ' win' : ''}">${r.syn}</div>
       <div class="h2h-edge"><span class="edge-pill ${r.edge}">${edgeLabel}</span></div>
       <div class="h2h-cell terra${r.edge === 'terra' ? ' win' : ''}">${r.terra}</div>`;
    h2h.appendChild(row);
  });

  /* ---------------- RENDER: specs ---------------- */
  const specPair = $('#specPair');
  function specCard(side, d) {
    if (d.note) {
      return `<article class="spec-card ${side} in" style="display:flex;flex-direction:column;justify-content:center">
        <div class="spec-head"><span class="spec-brand">Synology</span>
        <div class="spec-model" style="font-size:1.35rem">${d.model}</div></div>
        <p class="spec-best" style="font-style:normal;padding-bottom:28px">${d.message}</p></article>`;
    }
    const brand = side === 'syn' ? 'Synology' : 'TerraMaster';
    const rows = d.rows.map(r => {
      const good = r[2] === true ? ' class="good"' : '';
      return `<div><dt>${r[0]}</dt><dd${good}>${r[1]}</dd></div>`;
    }).join('');
    return `<article class="spec-card ${side}">
      <div class="spec-head">
        <span class="spec-brand">${brand} · ${d.year}</span>
        <div class="spec-model">${d.model}</div>
        <span class="spec-price">${d.price}</span>
      </div>
      <p class="spec-best">${d.best}</p>
      <dl class="spec-dl">${rows}</dl>
    </article>`;
  }
  function renderTier(tier) {
    const t = SPECS[tier];
    specPair.innerHTML = specCard('syn', t.syn) + specCard('terra', t.terra);
    requestAnimationFrame(() => $$('.spec-card', specPair).forEach((c, i) => setTimeout(() => c.classList.add('in'), i * 90)));
  }
  $$('#tierTabs .tier-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      $$('#tierTabs .tier-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      renderTier(tab.dataset.tier);
    });
  });
  renderTier('budget');

  /* ---------------- RENDER: scenarios ---------------- */
  const scenList = $('#scenarioList');
  const sdBadge = $('#sdBadge'), sdCase = $('#sdCase'), sdReason = $('#sdReason');
  SCENARIOS.forEach((s, i) => {
    const btn = document.createElement('button');
    btn.className = 'scenario-btn';
    btn.innerHTML = `<span class="dot"></span>${s.case}`;
    btn.addEventListener('click', () => {
      $$('.scenario-btn', scenList).forEach(b => b.classList.remove('active', 'syn', 'terra', 'either'));
      btn.classList.add('active', s.winner);
      const label = s.winner === 'syn' ? 'Pick Synology' : s.winner === 'terra' ? 'Pick TerraMaster' : 'Either works';
      sdBadge.className = 'sd-badge ' + s.winner;
      sdBadge.textContent = label;
      sdCase.textContent = s.case;
      sdReason.textContent = s.reason;
    });
    scenList.appendChild(btn);
  });

  /* ---------------- RENDER: pick-if ---------------- */
  const fill = (id, arr) => { const ul = $(id); arr.forEach(t => { const li = document.createElement('li'); li.textContent = t; ul.appendChild(li); }); };
  fill('#pickSyn', PICK_SYN);
  fill('#pickTerra', PICK_TERRA);

  /* ---------------- RENDER: quiz ---------------- */
  const quizOptions = $('#quizOptions');
  const needleDot = $('#needleDot');
  const quizVerdict = $('#quizVerdict');
  let synPts = 0, terraPts = 0;
  function updateNeedle() {
    const total = synPts + terraPts;
    let pos = 50;
    if (total > 0) pos = 50 + ((terraPts - synPts) / total) * 42;
    needleDot.style.left = pos + '%';
    if (total === 0) { quizVerdict.innerHTML = 'Select what you care about to see your recommendation.'; return; }
    if (synPts > terraPts) quizVerdict.innerHTML = `Your priorities point to <strong>Synology</strong> — you value polish, software and peace of mind over raw hardware. The extra cost buys you the smoothest experience.`;
    else if (terraPts > synPts) quizVerdict.innerHTML = `Your priorities point to <strong>TerraMaster</strong> — you want the most power and flexibility for your money, and you're fine trading a little software polish to get it.`;
    else quizVerdict.innerHTML = `It's a dead heat. Both fit you, so let price decide: stretch to <strong>Synology</strong> for polish, or save with <strong>TerraMaster</strong> for power.`;
  }
  QUIZ.forEach(q => {
    const b = document.createElement('button');
    b.className = 'quiz-opt';
    b.textContent = q.t;
    b.addEventListener('click', () => {
      b.classList.toggle('on');
      const on = b.classList.contains('on');
      if (on) b.classList.add(q.w); else b.classList.remove(q.w);
      if (q.w === 'syn') synPts += on ? 1 : -1; else terraPts += on ? 1 : -1;
      updateNeedle();
    });
    quizOptions.appendChild(b);
  });

  /* ---------------- RENDER: accordions ---------------- */
  function buildAcc(id, data) {
    const acc = $(id);
    data.forEach(([q, a]) => {
      const item = document.createElement('div');
      item.className = 'acc-item';
      item.innerHTML = `<button class="acc-q">${q}<span class="plus"></span></button>
        <div class="acc-a"><div class="acc-a-inner">${a}</div></div>`;
      const btn = $('.acc-q', item), panel = $('.acc-a', item);
      btn.addEventListener('click', () => {
        const open = item.classList.toggle('open');
        panel.style.maxHeight = open ? panel.scrollHeight + 'px' : null;
      });
      acc.appendChild(item);
    });
  }
  buildAcc('#glossary-acc', GLOSSARY);
  buildAcc('#faq-acc', FAQ);

  /* ---------------- Reveal on scroll ---------------- */
  const revObs = new IntersectionObserver((e) => {
    e.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); revObs.unobserve(en.target); } });
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  $$('.reveal').forEach(el => revObs.observe(el));

  // h2h rows stagger
  const rowObs = new IntersectionObserver((e) => {
    e.forEach(en => { if (en.isIntersecting) { const rows = $$('.h2h-row'); rows.forEach((r, i) => setTimeout(() => r.classList.add('in'), i * 70)); rowObs.disconnect(); } });
  }, { threshold: 0.1 });
  if ($('.h2h-row')) rowObs.observe($('.h2h-row'));

  /* ---------------- Scoreboard count-up ---------------- */
  function countTo(el, target) {
    let s = null; const dur = 1100;
    function tick(t) { if (s === null) s = t; const p = Math.min((t - s) / dur, 1); el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(tick); }
    requestAnimationFrame(tick);
  }
  const scoreObs = new IntersectionObserver((e) => {
    e.forEach(en => {
      if (en.isIntersecting) {
        countTo($('#scoreSyn'), synEdges);
        countTo($('#scoreTerra'), terraEdges);
        const total = synEdges + terraEdges;
        const sp = total ? (synEdges / total) * 100 : 50;
        const ts = $('#tugSyn'), tt = $('#tugTerra'), tk = $('.tug-knot');
        if (ts) { ts.style.width = sp + '%'; tt.style.width = (100 - sp) + '%'; if (tk) tk.style.left = sp + '%'; }
        scoreObs.disconnect();
      }
    });
  }, { threshold: 0.5 });
  scoreObs.observe($('.score'));

  /* ---------------- Cursor glow ---------------- */
  const glow = $('.cursor-glow');
  if (!reduce && window.matchMedia('(pointer:fine)').matches && glow) {
    let gx = 0, gy = 0, cx = 0, cy = 0;
    document.addEventListener('mousemove', e => { gx = e.clientX; gy = e.clientY; });
    (function loop() { cx += (gx - cx) * 0.12; cy += (gy - cy) * 0.12; glow.style.transform = `translate(${cx}px,${cy}px)`; requestAnimationFrame(loop); })();
  } else if (glow) { glow.style.display = 'none'; }

  /* ---------------- Nav, progress, active link, totop ---------------- */
  const nav = $('#nav'), progress = $('#progress'), totop = $('#totop');
  function onScroll() {
    const st = window.scrollY || document.documentElement.scrollTop;
    const h = document.documentElement;
    const max = h.scrollHeight - h.clientHeight;
    progress.style.width = (max > 0 ? (st / max) * 100 : 0) + '%';
    nav.classList.toggle('scrolled', st > 10);
    totop.classList.toggle('show', st > 700);
  }
  document.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------------- 3D tilt on hero cards ---------------- */
  if (!reduce && window.matchMedia('(pointer:fine)').matches) {
    $$('.phil-card, .verdict-card').forEach(card => {
      card.addEventListener('mousemove', e => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `perspective(900px) rotateY(${px * 5}deg) rotateX(${-py * 5}deg) translateY(-6px)`;
      });
      card.addEventListener('mouseleave', () => { card.style.transform = ''; });
    });
  }

  // active nav link
  const navLinks = $$('.nav-links a');
  const linkMap = navLinks.map(a => ({ a, sec: $(a.getAttribute('href')) })).filter(x => x.sec);
  const navObs = new IntersectionObserver((e) => {
    e.forEach(en => {
      if (en.isIntersecting) {
        navLinks.forEach(a => a.classList.remove('active'));
        const m = linkMap.find(x => x.sec === en.target);
        if (m) m.a.classList.add('active');
      }
    });
  }, { threshold: 0.4, rootMargin: '-20% 0px -60% 0px' });
  linkMap.forEach(x => navObs.observe(x.sec));
})();
