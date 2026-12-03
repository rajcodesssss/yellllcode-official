(() => {
  const $ = s => document.querySelector(s);
  const $$ = s => [...document.querySelectorAll(s)];
  const cl = (v, a, b) => Math.min(b, Math.max(a, v));
  const RM = matchMedia('(prefers-reduced-motion:reduce)').matches;

  /* ===== 1. Intro loader ===== */
  let n = 0;
  const lw = $$('#ld .ldt span');
  const t0 = performance.now();
  const DUR = RM ? 600 : 1500;
  const ez = t => (t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
  const ci = setInterval(() => {
    const t = Math.min(1, (performance.now() - t0) / DUR);
    n = Math.round(100 * (.5 * t + .5 * ez(t)));
    const cnt = $('#cnt');
    if (cnt) cnt.textContent = n;
    lw.forEach((w, i) => w.classList.toggle('on', n >= i * 34));
    if (n >= 100) {
      clearInterval(ci);
      setTimeout(() => {
        const ld = $('#ld');
        if (ld) ld.classList.add('go');
        if (!document.getElementById('intro') && !document.getElementById('ds')) {
          document.body.classList.add('rdy');
        }
      }, 250);
    }
  }, 40);

  /* ===== 2. Custom cursor ===== */
  const cur = $('#cur');
  let PX = 0, PY = 0, PQ = 0;
  addEventListener('mousemove', e => {
    PX = e.clientX;
    PY = e.clientY;
    if (!PQ) {
      PQ = 1;
      requestAnimationFrame(() => {
        PQ = 0;
        if (cur) cur.style.translate = PX + 'px ' + PY + 'px';
      });
    }
  }, { passive: true });
  $$('[data-cur],.btn,.chip').forEach(a => {
    a.addEventListener('mouseenter', () => {
      if (!cur) return;
      cur.classList.add('big');
      cur.textContent = a.dataset.cur || '';
    });
    a.addEventListener('mouseleave', () => {
      if (!cur) return;
      cur.classList.remove('big');
      cur.textContent = '';
    });
  });

  /* ===== 3. Scroll-reveal statement ===== */
  const st = $('#st');
  st.innerHTML = st.textContent.split(' ').map(w => '<span>' + w + '</span>').join(' ');
  const wsSt = $$('#st span');
  function sc() {
    const r = st.getBoundingClientRect();
    const p = cl((innerHeight * .85 - r.top) / (r.height + innerHeight * .3), 0, 1);
    wsSt.forEach((w, i) => w.classList.toggle('on', i / wsSt.length < p));
  }
  addEventListener('scroll', sc, { passive: true });
  sc();

  /* ===== 4. Interactive system builder ===== */
  const N = {
    Website: [90, 90, 'Captures enquiries from search and ads.'],
    WhatsApp: [90, 310, 'Answers, qualifies and follows up automatically.'],
    'AI assistant': [430, 90, 'Handles questions and documents for your team.'],
    Dashboard: [430, 310, 'Shows leads, work and results in one place.']
  };
  const hub = [260, 200], map = $('#map'), sel = new Set();
  let h = '';
  for (const k in N) {
    h += `<line class="ed" id="e-${k.replace(' ', '')}" x1="${hub[0]}" y1="${hub[1]}" x2="${N[k][0]}" y2="${N[k][1]}"/>`;
  }
  h += `<g class="nd on"><circle cx="260" cy="200" r="48"/><text x="260" y="205">Your business</text></g>`;
  for (const k in N) {
    h += `<g class="nd" id="n-${k.replace(' ', '')}"><circle cx="${N[k][0]}" cy="${N[k][1]}" r="44"/><text x="${N[k][0]}" y="${N[k][1] + 5}">${k}</text></g>`;
  }
  map.innerHTML = h;
  const ch = $('#chips');
  for (const k in N) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'chip';
    b.textContent = k;
    b.setAttribute('aria-pressed', 'false');
    b.onclick = () => {
      const id = k.replace(' ', '');
      sel.has(k) ? sel.delete(k) : sel.add(k);
      b.setAttribute('aria-pressed', sel.has(k));
      $('#n-' + id).classList.toggle('on', sel.has(k));
      $('#e-' + id).classList.toggle('on', sel.has(k));
      $('#out').textContent = sel.size
        ? (sel.size >= 3 ? 'Connected, these work as one system. ' : '') + [...sel].map(x => N[x][2]).join(' ')
        : 'Select a piece to start.';
    };
    ch.append(b);
  }

  /* ===== 5. Scripted WhatsApp demo ===== */
  const SC = {
    Restaurant: [
      ['u', 'Hi, can I book a table for 4 tonight?'],
      ['b', 'Hello! Yes. What time suits you?'],
      ['u', '8:30 pm please.'],
      ['b', 'Got it. Any dietary needs or an occasion?'],
      ['u', 'Birthday, and one guest is vegetarian.'],
      ['b', 'Noted. Table for 4 at 8:30 pm is booked. Menu and location sent.']
    ],
    'Real estate': [
      ['u', 'Hi, is the 2 BHK on your site still available?'],
      ['b', 'Hello! Yes, it is. Are you buying or renting?'],
      ['u', 'Buying. Budget around 1.2 crore.'],
      ['b', 'Good fit. Would you like a site visit this weekend?'],
      ['u', 'Saturday morning works.'],
      ['b', 'Booked for Saturday 11:00. Agent details and map sent.']
    ],
    Clinic: [
      ['u', 'Hi, do you have a slot tomorrow for a check-up?'],
      ['b', 'Hello! Yes. Is this a new or returning patient?'],
      ['u', 'New patient.'],
      ['b', 'Noted. 11:00 am or 4:30 pm?'],
      ['u', '4:30 pm.'],
      ['b', 'Booked for tomorrow 4:30 pm. A reminder will be sent.']
    ],
    'Small business': [
      ['u', 'Hi, do you deliver to my area?'],
      ['b', 'Hello! Yes. What would you like to order?'],
      ['u', 'Two of the gift hampers.'],
      ['b', 'Done. Can I confirm your address and delivery time?'],
      ['u', 'Tomorrow evening works.'],
      ['b', 'Order confirmed. Payment link and tracking sent.']
    ]
  };
  let script = SC.Restaurant;
  const bz = $('#biz');
  for (const k in SC) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'chip';
    b.textContent = k;
    b.setAttribute('aria-pressed', k === 'Restaurant');
    b.onclick = () => {
      script = SC[k];
      [...bz.children].forEach(x => x.setAttribute('aria-pressed', x === b));
      play();
    };
    bz.append(b);
  }
  let tm = [];
  function play() {
    tm.forEach(clearTimeout);
    tm = [];
    const p = $('#ph');
    p.innerHTML = '';
    script.forEach((m, i) => tm.push(setTimeout(() => {
      const d = document.createElement('div');
      d.className = 'm ' + m[0];
      d.textContent = m[1];
      p.append(d);
    }, i * 1100 + 300)));
  }
  $('#rp').onclick = play;
  new IntersectionObserver((e, o) => {
    if (e[0].isIntersecting) {
      play();
      o.disconnect();
    }
  }, { threshold: .4 }).observe($('#ph'));

  /* ===== 6. Hero H1 split, Lenis, row scramble ===== */
  let kH1 = 0;
  const h1 = $('h1');
  h1.setAttribute('aria-label', h1.textContent);
  h1.innerHTML = h1.innerHTML.replace(/<i>.*?<\/i>|[^\s<]+/g, m =>
    `<span class="w" aria-hidden="true"><span style="transition-delay:${(kH1++ * .09).toFixed(2)}s">${m}</span></span>`
  );
  const lenis = (!RM && window.Lenis) ? new Lenis({ lerp: .085 }) : null;
  window.__lenis = lenis;
  let vel = 0;
  if (lenis) lenis.on('scroll', e => { vel = e.velocity; });

  $$('.row h3').forEach(hEl => {
    const o = hEl.textContent;
    hEl.parentNode.addEventListener('mouseenter', () => {
      if (RM) return;
      let i = 0;
      const iv = setInterval(() => {
        hEl.textContent = o.split('').map((c, j) =>
          (j < i || c === ' ') ? c : 'ABCDEFGHJKLMNPRSTUVXYZ#%&'[Math.random() * 25 | 0]
        ).join('');
        if (i++ >= o.length) {
          clearInterval(iv);
          hEl.textContent = o;
        }
      }, 35);
    });
  });

  /* ===== 7. 4D Tesseract canvas ===== */
  (() => {
    const c = $('#tx'), x = c.getContext('2d'), hero = c.parentElement;
    let W, H, D, mx = -999, my = -999, T = 0, asm = 0, run = true;
    const V = [];
    for (let i = 0; i < 16; i++) V.push([i & 1 ? 1 : -1, i & 2 ? 1 : -1, i & 4 ? 1 : -1, i & 8 ? 1 : -1]);
    const E = [];
    for (let i = 0; i < 16; i++) for (let b = 1; b < 16; b <<= 1) if (!(i & b)) E.push([i, i | b]);
    const P = [];
    for (let i = 0; i < 1100; i++) {
      const e = E[i % 32];
      P.push({ a: V[e[0]], b: V[e[1]], t: Math.random(), x: 0, y: 0, hx: 0, hy: 0 });
    }
    function rs() {
      D = Math.min(devicePixelRatio || 1, 1.5);
      W = hero.clientWidth;
      H = hero.clientHeight;
      c.width = W * D;
      c.height = H * D;
      x.setTransform(D, 0, 0, D, 0, 0);
    }
    rs();
    addEventListener('resize', rs);
    hero.addEventListener('pointermove', e => {
      const r = c.getBoundingClientRect();
      mx = e.clientX - r.left;
      my = e.clientY - r.top;
    });
    hero.addEventListener('pointerleave', () => { mx = my = -999; });
    function boom() {
      P.forEach(p => { p.x = p.hx = Math.random() * W; p.y = p.hy = Math.random() * H; });
      asm = 0;
    }
    function rot(v, A, B, a) {
      const co = Math.cos(a), si = Math.sin(a), p = v[A], q = v[B];
      v[A] = p * co - q * si;
      v[B] = p * si + q * co;
    }
    const VV = [0, 0, 0, 0], sec = hero.parentElement;
    function fr() {
      if (run) {
        x.clearRect(0, 0, W, H);
        if (!RM) T++;
        const sr = sec.getBoundingClientRect();
        const tg = cl(-sr.top / (sr.height - innerHeight) * 1.7, 0, 1);
        asm += (tg - asm) * .08;
        const k = .12, cx = W * .5, cy = H * .46, R = Math.min(W, H) * .34;
        x.fillStyle = '#F6F2E4';
        for (const p of P) {
          p.t = (p.t + .0015) % 1;
          const v = VV;
          v[0] = p.a[0] + (p.b[0] - p.a[0]) * p.t;
          v[1] = p.a[1] + (p.b[1] - p.a[1]) * p.t;
          v[2] = p.a[2] + (p.b[2] - p.a[2]) * p.t;
          v[3] = p.a[3] + (p.b[3] - p.a[3]) * p.t;
          rot(v, 0, 3, T * .006);
          rot(v, 1, 2, T * .004);
          rot(v, 2, 3, T * .003);
          const k4 = 1 / (2.6 - v[3]), X = v[0] * k4, Y = v[1] * k4, Z = v[2] * k4, q = 3 / (3 - Z);
          const e = asm * asm * (3 - 2 * asm);
          const tx = p.hx + (cx + X * q * R - p.hx) * e, ty = p.hy + (cy + Y * q * R - p.hy) * e;
          p.x += (tx - p.x) * k;
          p.y += (ty - p.y) * k;
          const dx = p.x - mx, dy = p.y - my, d = dx * dx + dy * dy;
          if (d < 9000) {
            const l = Math.sqrt(d) || 1, f = (1 - d / 9000) * 14;
            p.x += dx / l * f;
            p.y += dy / l * f;
          }
          x.globalAlpha = .35 + .65 * cl((v[3] + 1) / 2, 0, 1);
          const s = 1.4 * q + .5;
          x.fillRect(p.x, p.y, s, s);
        }
        x.globalAlpha = 1;
      }
      requestAnimationFrame(fr);
    }
    new IntersectionObserver(e => { run = e[0].isIntersecting; }).observe(hero);
    boom();
    fr();
  })();

  /* ===== 8. Parallax, expanding card, horizontal process, mockups, layers, rail ===== */
  const fx = (c, p, m, s) => `<span class="fx ${c}" data-p="${p}" data-m="${m}" style="${s}"></span>`;
  const gh = (t, x, s) => `<b class="fx ghost" data-x="${x}" style="${s}">${t}</b>`;
  const D = {
    '.hero': fx('orb', .3, 40, 'width:48vw;height:48vw;right:-14vw;top:-10vw') +
      fx('ring', -.2, -30, 'width:30vw;height:30vw;left:-8vw;top:16%') +
      fx('ring', .55, 70, 'width:9vw;height:9vw;right:22%;top:30%') +
      fx('dot', .8, 90, 'right:34%;top:22%') +
      fx('dot', -.5, -60, 'left:12%;top:40%'),
    '#services': gh('Services', .3, 'left:-2%;top:2%') + fx('orb', -.2, 30, 'width:34vw;height:34vw;right:-10vw;bottom:-6vw'),
    '#builder': gh('Build', -.3, 'right:-2%;top:2%') + fx('ring', .25, -40, 'width:22vw;height:22vw;left:-6vw;bottom:8%'),
    '#demo': gh('Flow', .3, 'left:-1%;bottom:0') + fx('orb', .25, 40, 'width:36vw;height:36vw;left:-12vw;top:10%'),
    '#work': gh('Ideas', -.3, 'right:-2%;top:0') + fx('ring', -.2, 30, 'width:26vw;height:26vw;right:-8vw;bottom:10%'),
    '#process': gh('Chapters', .25, 'left:-2%;top:0') + fx('orb', .3, -40, 'width:40vw;height:40vw;right:-14vw;top:20%'),
    '.cta': fx('ring', .25, 40, 'width:60vw;height:60vw;left:-15vw;top:-20vw') +
      fx('ring', -.25, -40, 'width:44vw;height:44vw;right:-10vw;bottom:-18vw') +
      fx('ring', .4, 60, 'width:14vw;height:14vw;right:18%;top:12%')
  };
  for (const k in D) {
    const s = $(k);
    if (s) {
      s.classList.add('px');
      s.insertAdjacentHTML('afterbegin', D[k]);
    }
  }
  $$('.lt,.cta').forEach(s => s.classList.add('zm'));
  $$('#services .rows').forEach(r => [...r.children].forEach((c, i) => {
    c.dataset.r = 1;
    c.style.setProperty('--d', i * .09 + 's');
  }));
  ['.bld svg', '.phone', '.chips', '.out', '.cta small'].forEach(s => {
    const e = $(s);
    if (e) e.dataset.r = 1;
  });
  $('.phone').dataset.p = -.06;
  $('.phone').dataset.t = 9;
  $('.bld svg').dataset.p = .04;
  $('.bld svg').dataset.t = 7;

  $$('h2:not(.eb):not(.vc-h)').forEach(hEl => {
    hEl.setAttribute('aria-label', hEl.textContent);
    let k = 0;
    hEl.classList.add('sp');
    hEl.innerHTML = hEl.innerHTML.replace(/<i>.*?<\/i>|[^\s<]+/g, m =>
      `<span class="w" aria-hidden="true"><span style="transition-delay:${(k++ * .08).toFixed(2)}s">${m}</span></span>`
    );
  });
  const revealIO = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('in');
      revealIO.unobserve(e.target);
    }
  }), { threshold: .15, rootMargin: '0px 0px -6% 0px' });
  $$('[data-r],h2:not(.eb):not(.vc-h)').forEach(e => revealIO.observe(e));

  $('#map').insertAdjacentHTML('afterbegin',
    '<circle class="spin" cx="260" cy="200" r="168" fill="none" stroke="#B9FF1F" stroke-opacity=".35" stroke-dasharray="2 12" stroke-linecap="round"/>' +
    '<circle class="spin r" cx="260" cy="200" r="120" fill="none" stroke="#F6F2E4" stroke-opacity=".14" stroke-dasharray="1 9"/>'
  );
  $$('.nd').forEach((nEl, i) => nEl.style.animationDelay = -i * 1.3 + 's');

  const mt = $('#mt');
  mt.innerHTML += mt.innerHTML;
  $('.mq').insertAdjacentHTML('afterend',
    '<div class="mq b" aria-hidden="true"><div class="mt mt2" id="mt2"><span>Capture</span><span>Connect</span><span>Automate</span><span>Support</span></div></div>'
  );
  const m2 = $('#mt2');
  m2.innerHTML += m2.innerHTML;

  // Aurora + 3D cube in hero + expanding system card
  const hero = $('.hero');
  hero.insertAdjacentHTML('afterbegin',
    '<span class="fx au a1"></span><span class="fx au a2"></span><span class="fx au a3"></span>' +
    '<span class="fx cb"><span class="cube"><b>Web</b><b>AI</b><b>Auto</b><b>API</b><b>Data</b><b>Ops</b></span></span>'
  );
  const CH = [
    ['New enquiry captured', 'left:8%;top:22%'],
    ['WhatsApp reply sent · 2s', 'right:9%;top:28%'],
    ['Lead qualified', 'left:14%;bottom:24%'],
    ['Call booked · Thu 4pm', 'right:12%;bottom:20%'],
    ['Dashboard updated', 'left:42%;top:12%'],
    ['Follow-up scheduled', 'right:34%;bottom:10%']
  ];
  const vc = document.createElement('section');
  vc.id = 'system';
  vc.className = 'vc';
  vc.innerHTML = '<div class="stk"><div class="card"><span class="fx au a1"></span><span class="fx au a2"></span><span class="fx au a3"></span>' +
    CH.map((c, i) => `<span class="ch" style="${c[1]};animation-delay:${-i * .8}s">${c[0]}</span>`).join('') +
    '<h2 class="vc-h">One system.<br><i>Everything</i> connected.</h2></div></div>';
  hero.after(vc);
  const card = $('.vc .card'), chs = $$('.vc .ch'), vt = $('.vc h2'), cb = $('.cb');

  // Horizontal process section
  const pr = $('#process');
  let tr, wrap, trv = 0, ems = [], hzp;
  if (!RM) {
    const rows = $$('#process .row'), h2 = $('#process h2');
    wrap = document.createElement('div');
    wrap.className = 'hzs';
    wrap.append(h2);
    wrap.insertAdjacentHTML('beforeend',
      '<div class="hzt">' +
      rows.map((r, i) => `<div class="hc${i % 2 ? ' d' : ''}"><em>0${i + 1}</em><div><h3>${r.querySelector('h3').textContent}</h3><p>${r.querySelector('p').textContent}</p></div></div>`).join('') +
      '</div><div class="hzp"></div>'
    );
    $('#process .rows').remove();
    pr.append(wrap);
    tr = $('.hzt');
    ems = $$('.hc em');
    hzp = $('.hzp');
    const size = () => {
      const pad = parseFloat(getComputedStyle(wrap).paddingLeft) || 0;
      trv = Math.max(0, tr.scrollWidth - innerWidth + pad * 2);
      pr.style.height = innerHeight + trv + 'px';
    };
    size();
    addEventListener('resize', size);
    addEventListener('load', size);
  }

  // Work mockups
  const dots = Array.from({ length: 21 }, (_, i) => `<i${[4, 10, 16].includes(i) ? ' class="on" style="animation-delay:' + (i % 3) * .4 + 's"' : ''}></i>`).join('');
  const bars = [60, 95, 45, 110, 75, 100].map((hVal, i) => `<i style="height:${hVal}px;animation-delay:${-i * .5}s"></i>`).join('');
  const lines = [100, 86, 94, 70, 90, 60].map(w => `<div class="ln" style="width:${w}%"></div>`).join('');
  const tbls = Array.from({ length: 8 }, (_, i) => `<i${[1, 6].includes(i) ? ' class="on" style="animation-delay:' + (i % 3) * .4 + 's"' : ''}></i>`).join('');
  const sky = [55, 90, 70, 115, 60, 100, 80].map((hVal, i) => `<i${i === 3 ? ' class="on"' : ''} style="height:${hVal}px;animation-delay:${-i * .45}s"></i>`).join('');
  const bub = [[58, 0], [44, 1], [70, 0], [38, 1], [52, 0]].map(([w, r]) => `<div class="bub${r ? ' r' : ''}" style="width:${w}%"></div>`).join('');
  const mk = (t, s, b, f, i) => `<div class="mk" data-r style="--d:${i * .12}s"><div class="scr"><div class="tb"><i></i><i></i><i></i></div>${b}<span class="fl">${f}</span></div><p class="cap">${t}<span>${s}</span></p></div>`;
  $('#work .rows').insertAdjacentHTML('beforebegin',
    '<div class="mks">' +
    mk('Restaurant desk', 'Concept', '<div class="cal tbl">' + tbls + '</div>', 'Table 4 · Booked', 0) +
    mk('Property enquiries', 'Concept', '<div class="sky">' + sky + '</div>', 'Site visit · Sat', 1) +
    mk('Clinic booking', 'Concept', '<div class="cal">' + dots + '</div>', 'Booked · 4:30pm', 2) +
    mk('Shop orders', 'Concept', bub, 'Order confirmed', 3) +
    mk('Trade quotes', 'Concept', '<div class="mbars">' + bars + '</div>', 'Quote sent', 4) +
    mk('Document desk', 'Concept', lines + '<div class="scan"></div>', 'Summary ready', 5) +
    '</div>'
  );
  const mkIO = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('in');
      mkIO.unobserve(e.target);
    }
  }), { threshold: .15 });
  $$('.mk').forEach(e => mkIO.observe(e));
  const fls = $$('.fl');

  // Single magnetic handler (no duplicate .btn listener)
  $$('.btn,.chip,.cta a').forEach(b => {
    b.addEventListener('pointermove', e => {
      const r = b.getBoundingClientRect();
      b.style.translate = `${(e.clientX - r.left - r.width / 2) * .25}px ${(e.clientY - r.top - r.height / 2) * .35}px`;
    });
    b.addEventListener('pointerleave', () => { b.style.translate = ''; });
  });

  // Goo blobs, click pops, exploded layers, chapter rail, speed lines
  document.body.insertAdjacentHTML('beforeend',
    '<nav class="rail" aria-label="Sections"></nav><div class="sl" aria-hidden="true"></div>'
  );
  const SZ = [130, 96, 72, 54, 38, 26];
  hero.insertAdjacentHTML('afterbegin', '<span class="fx goo">' + SZ.map(s => `<i style="width:${s}px;height:${s}px"></i>`).join('') + '</span>');
  const bl = $$('.goo i'), bp = SZ.map(() => ({ x: innerWidth * .6, y: 300 }));
  hero.addEventListener('click', e => {
    if (e.target.closest('a,button')) return;
    ['+1 lead', 'Booked ✓', 'Replied', 'New enquiry', '✦']
      .sort(() => Math.random() - .5)
      .slice(0, 4)
      .forEach((t, i) => {
        const s = document.createElement('span');
        s.className = 'pop';
        s.textContent = t;
        s.style.cssText = `left:${e.clientX}px;top:${e.clientY}px;--dx:${(Math.random() - .5) * 160}px;animation-delay:${i * .06}s`;
        document.body.append(s);
        setTimeout(() => s.remove(), 1400);
      });
  });

  const L = [
    ['Website', 'The front door customers actually see.'],
    ['Chat', 'Replies and captures enquiries on WhatsApp.'],
    ['Automation', 'Routes every lead, books the call, sends the follow-up.'],
    ['Data', 'Everything lands in one tidy place.'],
    ['Dashboard', 'You see what is working, and what is not.']
  ];
  const pd = document.createElement('section');
  pd.id = 'layers';
  pd.className = 'pd';
  pd.innerHTML = `<div class="stk"><div class="pl"><small>How it fits together</small><h2>One system,<br><i>taken apart.</i></h2><p class="cap2">Scroll to pull it apart.</p><ol>${L.map((l, i) => `<li><em>0${i + 1}</em>${l[0]}</li>`).join('')}</ol></div><div class="stage"><div class="stack">${L.map(() => '<div class="ly"></div>').join('')}</div></div></div>`;
  $('#work').before(pd);
  const stack = $('.stack'), lys = $$('.ly'), lis = $$('.pl li'), cap = $('.cap2');
  let aiPrev = -2;
  function pdu(p, mxNorm) {
    const e = 1 - Math.pow(1 - cl(p / .35, 0, 1), 3);
    const g = 6 + 68 * e;
    const ai = p > .3 ? cl(Math.floor((p - .3) / .7 * 5), 0, 4) : -1;
    stack.style.transform = `rotateX(58deg) rotateZ(${-28 - p * 36 + mxNorm * 5}deg)`;
    lys.forEach((l, i) => l.style.transform = `translateZ(${(2 - i) * g + (i === ai ? 36 : 0)}px)`);
    if (ai !== aiPrev) {
      aiPrev = ai;
      lys.forEach((l, i) => l.classList.toggle('on', i === ai));
      lis.forEach((l, i) => l.classList.toggle('on', i === ai));
      cap.textContent = ai < 0 ? 'Scroll to pull it apart.' : L[ai][1];
    }
  }
  if (RM) pdu(.6, 0);

  // Side rail (excludes #ds which is removed after intro; uses real fragment IDs)
  const S = [
    ['#top', 'Intro'],
    ['#system', 'System'],
    ['#services', 'Services'],
    ['#layers', 'Layers'],
    ['#builder', 'Builder'],
    ['#demo', 'Demo'],
    ['#work', 'Work'],
    ['#process', 'Process'],
    ['#contact', 'Contact']
  ].map(([s, t]) => [$(s), s, t]).filter(x => x[0]);
  const rail = $('.rail');
  rail.innerHTML = S.map(([, href, t], i) => `<a href="${href}" data-i="${i}"><b>${t}</b><i></i></a>`).join('');
  rail.addEventListener('click', e => {
    const a = e.target.closest('a');
    if (!a) return;
    e.preventDefault();
    S[a.dataset.i][0].scrollIntoView({ behavior: 'smooth' });
  });
  const ra = $$('.rail a');
  let curRail = -1;

  const sl = $('.sl');
  sl.innerHTML = Array.from({ length: 16 }, (_, i) =>
    `<i style="left:${(i * 6.3 + Math.random() * 4) % 100}%;top:${Math.random() * 80}%;height:${14 + Math.random() * 22}vh;--o:${.4 + Math.random() * .5}"></i>`
  ).join('');

  // Consolidated main animation loop
  const P = $$('[data-p],[data-x],[data-t]');
  const Z = $$('.zm');
  const ws = $$('h1 .w');
  const meta = $('.meta'), hm = $('.hm'), hd = $('header'), mqs = $$('.mq');
  const PG = $('#pg');
  const darkZones = $$('.tsx, .vc .card, .cta, footer');
  const isOverDark = y => darkZones.some(el => {
    const r = el.getBoundingClientRect();
    return r.top <= y && r.bottom >= y;
  });

  let tx = 0, ty = 0, mxN = 0, myN = 0, ppx = innerWidth * .6, ppy = 300;
  let last = scrollY, sk = 0, mp = 0, mp2 = 0, HW = 0, H2 = 0, SH = 1;
  const resetWidths = () => { HW = 0; H2 = 0; };
  addEventListener('resize', resetWidths);
  addEventListener('load', resetWidths);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(resetWidths);
  new ResizeObserver(() => { SH = Math.max(1, document.documentElement.scrollHeight - innerHeight); }).observe(document.body);
  addEventListener('pointermove', e => {
    ppx = e.clientX;
    ppy = e.clientY;
    tx = e.clientX / innerWidth * 2 - 1;
    ty = e.clientY / innerHeight * 2 - 1;
  }, { passive: true });

  function mainLoop(t) {
    if (lenis) lenis.raf(t);
    vel *= .92;
    const vh = innerHeight;
    const dv = scrollY - last;
    last = scrollY;

    // Progress bar
    PG.style.transform = `scaleX(${scrollY / SH})`;

    // Rail active marker
    let k = 0;
    S.forEach(([el], i) => {
      if (el.getBoundingClientRect().top <= vh * .4) k = i;
    });
    if (k !== curRail) {
      curRail = k;
      ra.forEach((a, i) => {
        const active = i === k;
        a.classList.toggle('on', active);
        if (active) a.setAttribute('aria-current', 'true');
        else a.removeAttribute('aria-current');
      });
    }

    if (!RM) {
      mxN += (tx - mxN) * .06;
      myN += (ty - myN) * .06;

      // Marquees
      const hw = HW || (HW = mt.scrollWidth / 2);
      const sp = (1.1 + Math.abs(vel) * .6) * (vel < 0 ? -1 : 1);
      mp -= sp;
      if (mp <= -hw) mp += hw;
      if (mp > 0) mp -= hw;
      mt.style.transform = `translateX(${mp}px)`;

      const hw2 = H2 || (H2 = m2.scrollWidth / 2);
      mp2 += 1.2 + Math.abs(dv) * .5;
      if (mp2 > 0) mp2 -= hw2;
      m2.style.transform = `translateX(${mp2}px)`;

      sk += (cl(-dv * .35, -10, 10) - sk) * .1;
      mqs.forEach(m => m.style.transform = `skewX(${sk}deg)`);

      // Parallax elements
      P.forEach(e => {
        const r = e.parentElement.getBoundingClientRect();
        if (r.bottom < -300 || r.top > vh + 300) return;
        const c = r.top + r.height / 2 - vh / 2, m = +e.dataset.m || 0, ti = +e.dataset.t || 0;
        e.style.transform = `translate3d(${-c * (+e.dataset.x || 0) + mxN * m}px,${-c * (+e.dataset.p || 0) + myN * m}px,0) rotateY(${mxN * ti}deg) rotateX(${-myN * ti * .7}deg)`;
      });

      // Hero parallax & cube
      const p = cl(scrollY / vh, 0, 1);
      if (scrollY < vh * 1.3) {
        ws.forEach((w, i) => {
          w.style.transform = `translate3d(${mxN * (6 + i * 5)}px,${p * vh * (.12 + (i % 3) * .08) + myN * (3 + i * 2)}px,${(i % 3) * 28}px) rotate(${p * (i % 2 ? 4 : -4)}deg)`;
          w.style.opacity = 1 - p * .9;
        });
        h1.style.transform = `rotateY(${mxN * 4}deg) rotateX(${-myN * 3}deg)`;
        meta.style.transform = `translateY(${-p * 50}px)`;
        meta.style.opacity = 1 - p * 1.2;
        hm.style.transform = meta.style.transform;
        hm.style.opacity = meta.style.opacity;
        cb.style.transform = `translate3d(${mxN * -24}px,${scrollY * -.12 + myN * -18}px,0) rotateY(${mxN * 16}deg) rotateX(${-myN * 10}deg)`;
      }

      // Goo blobs in hero
      const hr = hero.getBoundingClientRect();
      if (hr.bottom > 0) {
        const inH = ppy >= hr.top && ppy <= hr.bottom;
        let gx = inH ? ppx - hr.left : hr.width * .62 + Math.sin(t / 1400) * hr.width * .12;
        let gy = inH ? ppy - hr.top : hr.height * .4 + Math.cos(t / 1100) * hr.height * .1;
        bl.forEach((b, i) => {
          const pt = bp[i];
          pt.x += (gx - pt.x) * (.28 - i * .035);
          pt.y += (gy - pt.y) * (.28 - i * .035);
          gx = pt.x;
          gy = pt.y;
          b.style.transform = `translate3d(${pt.x - SZ[i] / 2}px,${pt.y - SZ[i] / 2}px,0)`;
        });
      }

      // Zoom sections
      Z.forEach(s => {
        const r = s.getBoundingClientRect();
        if (r.bottom < -100 || r.top > vh + 100) return;
        const q = cl(1 - r.top / (vh * .85), 0, 1);
        s.style.transform = q < 1 ? `scale(${.88 + .12 * q})` : '';
        s.style.borderRadius = q < 1 ? `${(1 - q) * 56}px` : '';
        if (s.classList.contains('cta')) {
          const a = s.querySelector(':scope>div');
          a.style.transform = `scale(${.7 + .3 * q})`;
          a.style.opacity = .2 + .8 * q;
        }
      });

      // Expanding system card
      let r = vc.getBoundingClientRect();
      if (r.bottom > -100 && r.top < vh + 100) {
        const vp = cl(-r.top / (vc.offsetHeight - vh), 0, 1);
        const q = cl(vp * 2.2, 0, 1), e = 1 - Math.pow(1 - q, 3);
        card.style.clipPath = `inset(${(1 - e) * 20}vh ${(1 - e) * 22}vw round ${44 * (1 - e)}px)`;
        const vtT = cl((vp - .4) * 3, 0, 1);
        vt.style.opacity = vtT;
        vt.style.transform = `translateY(${(1 - vtT) * 40}px)`;
        chs.forEach((c, i) => c.style.translate = `${mxN * (i % 2 ? 18 : -18)}px ${(.5 - vp) * (i % 2 ? 160 : -160)}px`);
      }

      // Horizontal process
      r = pr.getBoundingClientRect();
      if (tr && r.bottom > -100 && r.top < vh + 100) {
        const pp = cl(-r.top / (pr.offsetHeight - vh), 0, 1);
        tr.style.transform = `translateX(${-pp * trv}px)`;
        ems.forEach((m, i) => m.style.translate = `${(pp * 3 - i) * 40}px 0`);
        hzp.style.setProperty('--pp', pp);
      }

      // Exploded layers
      r = pd.getBoundingClientRect();
      if (r.bottom > -100 && r.top < vh + 100) pdu(cl(-r.top / (pd.offsetHeight - vh), 0, 1), mxN);

      // Work floating badges
      fls.forEach(l => {
        const s = l.parentElement.getBoundingClientRect();
        if (s.bottom < -100 || s.top > vh + 100) return;
        l.style.translate = `${mxN * 14}px ${myN * 10 - (s.top + s.height / 2 - vh / 2) * .06}px`;
      });

      // Header hide on scroll down
      if (Math.abs(dv) > 1.5) hd.style.transform = (dv > 0 && scrollY > 400) ? 'translateY(-110%)' : '';

      // Speed lines on fast scroll over dark sections
      const spL = cl(Math.abs(dv) / 45, 0, 1);
      sl.style.opacity = spL > .02 ? spL * (isOverDark(vh / 2) ? 1 : 0) : 0;
      sl.style.transform = `scaleY(${1 + spL * .8})`;
    }
    requestAnimationFrame(mainLoop);
  }
  requestAnimationFrame(mainLoop);

  /* ===== 9. Header letter-roll & Story Globe ===== */
  const roll = el => {
    const t = el.textContent;
    el.setAttribute('aria-label', t);
    el.innerHTML = '<span class="lr" aria-hidden="true">' +
      [...t].map((ch, idx) => `<span style="--n:${idx}"><i>${ch === ' ' ? '&nbsp;' : ch}</i><i>${ch === ' ' ? '&nbsp;' : ch}</i></span>`).join('') +
      '</span>';
  };
  roll($('header .logo b'));
  $$('header .links a').forEach(roll);
  $$('header a[href^="#"]').forEach(a => a.addEventListener('click', e => {
    const href = a.getAttribute('href');
    if (href === '#top') {
      e.preventDefault();
      window.__lenis ? window.__lenis.scrollTo(0) : scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const target = $(href);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }));

  (() => {
    const cta = $('.cta');
    cta.insertAdjacentHTML('beforeend', '<canvas class="gl" aria-hidden="true"></canvas><p class="ey"><span>The story</span><span>Drag the globe</span></p>');
    const cv = $('.cta .gl'), c = cv.getContext('2d'), P = [];
    const MK = Uint8Array.from(atob('AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADI/wMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADA/v8/IOb//z8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMD+///P////////AAAAAAAAAAB4AAAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAPj//3/+//////8fAAAAwB0AAHz/AwAAAD8AAAAAAAAAAAAAAAAAAAAAAAAAGPD//wf8//////8DAACA/z8AAAAAAAAAAP8EAAAAAAAAAAAAAAAAAAAAAAB4+N3///n//////38AAACA/wcAAAAAAAAAAIBfAAAAAAAAAAAAAAAAAAAAAOA4RHjyP/D///////8DAAAAPA4AAAAAAAAAAAA8AAAAAAAAAAAAAAAAAAAAAP7H+Pv/P8D///////8DAAAAEAAAAAAA8gEAALj/HwAAAAAAAAAAAAAAAAAAAOD//7//HwAA/v////8DAAAAAAAAAADgDwAA4P//PwAA6N8BAAAAAAAAAAAAAA8cAHD/DwAA+P////8BAAAAAAAAAAD4AAAA/P//HwAAAAEAAAAAAAAAAAAAgP8Dx/f5fwAA8P////8AAAAAAAAAAAA+AAzw/////4cfAAcAAAAAAAAAAAAAwP9/x3/8/wEA8P///z8AAAAAAAAAAAAPAJ7+//////8/gP8BAAAAAwCAAAAAAO//D3/8/x8A8P///z8AAAAAAAAAAAAPgP////////8///8PAACAAAD4/wAAEMD/P/j4//8A4P///z8AAAAAAPwHAAAcgN//////////////DwAAAAD+///z/5//f/7D//8B4P///w8AAAAA4P8/ADCAn9///////////////99/A+D/////////H/7Ph/8BgP///wMAAAAA/P//B4P/////////////////////HwD/////////////h/kfwP//BwAAAAAA/P//H/P//9///////////////////8P/////////////A/x/wP//AyAYAAAA/v////////////////////////////H/////////////gf8dgP9/APA/AAAA//N/8P//////////////////////4MD/////////////w/8HAP8PAOA/AADA//P//v////////////////////9/AAf+///////////jRPAPAP4HAIADAADw//z///////////////////////9/AID///////////8Aw+cPAP4DAAAAAAD8P/7/////////////////////////AMD//////////38AwB8AAPgDAAAAAAD+H/7/////////////////////+f8DAOD//////////z8AwH8IAOABAAAAAAT+f/7/////////////////////wH8AAAD8N4D//////x8AwH8cAAAAAAAAAAD+f/j///////////////////9/8AAAAAD0DwD8/////38A4P8/AAAAAAAAoAGcH/z//////////////////wMAeAAAAADADgDw//////8AgP9/AAAAAAAA8APAX/b//////////////////wAAfgAAAAAwAgDg//////8PkP9/AAAAAAAA4ANwH/7/////////////////PwAAfwAAAAAeAADA////////wP//AAAAAAAA8AfwB/7/////////////////HwCAPwAAAIABAACA/v//////8///BwAAAAAA/A/w8///////////////////PwCAPwAAADgAAACA/v//////4///DwAAAAAAPA/+/////////////////////wUADwAAAAAAAAAA+f//////5///DwAAAAAAvD///////////////////////w8ABwAADAAAAAAA8P//////////HwAAAAAAjJ///////////////////////w8AAwAAAAAAAAAA8P//////////DQAAAAAAgOf//////////////////////w2AAAAAAAAAAAAA4P////////8xPAAAAAAAAPz//////////////////////w0AAAAAAAAAAAAAgP////////8PfgAAAAAAgP///////////////////////wQAAAAAAAAAAAAAgP////////8P/gAAAAAAAP7/////////////////////fwQAAAAAAAAAAAAAAP////////+fQAAAAAAAAPz//////R/+////////////PwwAAAAAAAAAAAAAAP//////////AAAAAAAAAPj////j/w/+////////////PwIBAAAAAAAAAAAAAP////////8fAAAAAAAAAPj//f9h/of/////////////Dw4AAAAAAAAAAAAAAP///////z8EAAAAAAAA+P/H8/8B8If/////////////Bz4AAAAAAAAAAAAAgP///////z8AAAAAAAAA+H/gx/8A4A/+//////////9/AA8AAAAAAAAAAAAAAP///////z8AAAAAAAAA+H8gn//54R/8//////////8/AAEAAAAAAAAAAAAAAP///////wcAAAAAAAAA+B8wvP///z/+/////////98fAAMAAAAAAAAAAAAAAP///////wMAAAAAAAAA+I8wEM///x/8/////////28OAAMAAAAAAAAAAAAAAP///////wEAAAAAgAAA+A8AGN///x/8/////////wMegAMAAAAAAAAAAAAAAP7//////wEAAAAAAAAA+AcADv7//x/8/////////38cwAEAAAAAAAAAAAAAAPz//////wAAAAAAAAAAwOJ/AIT3/////////////x888AEAAAAAAAAAAAAAAPj//////wEAAAAAAAAAQPx/ADAg/////////////w88/gEAAAAAAAAAAAAAAPj/////fwAAAAAAAAAA4P9/AAAA/////////////w+MfwAAAAAAAAAAAAAAAOD/////HwAAAAAAAAAA8P//AACA/////////////x/kDwAAAAAAAAAAAAAAAID/////DwAAAAAAAAAA+P//BweA/////////////x/AAAAAAAAAAAAAAAAAAID/////BwAAAAAAAAAA/P//D3/M/////////////z9AAAAAAAAAAAAAAAAAAAD7////BwAAAAAAAAAA/P///////////////////z8AAAAAAAAAAAAAAAAAAAD//78HBwAAAAAAAAAA/P///////9///////////z8AAAAAAAAAAAAAAAAAAAD0/w8ADgAAAAAAAAAM/////////5///////////z8AAAAAAAAAAAAAAAAAAADu/wcADgAAAAAAAACA//////+//x///////////x8AAAAAAAAAAAAAAAAAAADY/wcATAAAAAAAAADA//////8//z/s/////////w8AAAAAAAAAAAAAAAAAAACQ/wcADAAAAAAAAADg//////9//v/Y/////////w8AAAAAAAAAAAAAAAAAAAAw/wcAYAAAAAAAAADg//////9//v8egP///////zcAAAAAAAAAAAAAAAAAAABg/gMAAAEAAAAAAADw/////////P9/AP///////zEAAAAAAAAAAAAAAAAAAAAA/AMAPwIAAAAAAAD4////////+f//AP7/////fxAAAAAAAAAAAAAAAAAAAAAA/Acc8AAAAAAAAAD4////////+f//AP7/H///HwAAAAAAAAAAAACAAAAAAAAA/AcewAMAAAAAAAD4////////+f9/AOD/B/9/BAAAAAAAAAAAAAAAAQAAAAAA+A8eAHgAAAAAAAD4////////4f8/AOD/A/4/BgAAAAAAAAAAAAAAAAAAAAAA8P8PQPwCAAAAAADw////////4/8fAOD/APw/AiAAAAAAAAAAAAAAAAAAAAAAwP8PAAAAAAAAAADw////////x/8PAOB/APx/AHAAAAAAAAAAAAAAAAAAAAAAAP8PAABAAAAAAAD4////////x/8BAOA/APz/ADAAAAAAAAAAAAAAAAAAAAAAAMj/AQAAAAAAABD4////////z/8AAMAfAMD/ATAAAAAAAAAAAAAAAAAAAAAAAAD/AQAAAAAAAAD4////////nz8AAMAPAMD/AXAAAAAAAAAAAAAAAAAAAAAAAAD8AQAAAAAAAAD4/////////wcAAIAfAMD/A/AAAAAAAAAAAAAAAAAAAAAAAADgARAAAAAAAAD4/////////wAAAIAPAMH+A6ABAAAAAAAAAAAAAAAAAAAAAADAAHwAAAAAAADw/////////3AAAIAPAMD4AcgDAAAAAAAAAAAAAAAAAAAAAADAAf9/AAAAAADg/////////38AAAAPAED4AMgDAAAAAAAAAAAAAAAAAAAAAACAE/9/AAAAAADA/////////38AAAAfAMBgAMQDAAAAAAAAAAAAAAAAAAAAAAAA////AQAAAACA/////////z8AAAASAMAAAIIHAAAAAAAAAAAAAAAAAAAAAAAAzP//AwAAAACA/////////z8AAAAwAIABAMAHAAAAAAAAAAAAAAAAAAAAAAAAwP//BwAAAAAA/v///////x8AAAAwAAADAAMDAAAAAAAAAAAAAAAAAAAAAAAAwP//fwAAAAAA/A/+/////x8AAAAAABgHgAcAAAAAAAAAAAAAAAAAAAAAAAAAwP///wEAAAAAEAD8/////w8AAAAAADAPwAcAAAAAAAAAAAAAAAAAAAAAAAAAwP///wEAAAAAAADw/////wcAAAAAAOAO4AMAAAAAAAAAAAAAAAAAAAAAAAAA4P///wMAAAAAAADA/////wMAAAAAAOAP+AMQAAAAAAAAAAAAAAAAAAAAAAAA4P///wMAAAAAAADg/////wEAAAAAAIAf/gcYAAAAAAAAAAAAAAAAAAAAAAAA8P///wMAAAAAAADg////fwAAAAAAAIAP/vMZAAAAAAAAAAAAAAAAAAAAAAAD+P///x8AAAAAAADg////fwAAAAAAAAAf/ivIAwAAAAAAAAAAAAAAAAAAAAAA+P///38AAAAAAADg////PwAAAAAAAAA//vnAMwAAAAAAAAAAAAAAAAAAAAAA+P////8DAAAAAADA////HwAAAAAAAAB+/DkA9wEEAAAAAAAAAAAAAAAAAAAA+P////8fAAAAAACA////DwAAAAAAAAA80Hl8/g8AAAAAAAAAAAAAAAAAAAAA/P////9/AAAAAACA////DwAAAAAAAAA4AHgA+D8YAAAAAAAAAAAAAAAAAAAA+P//////AQAAAAAA////DwAAAAAAAAAwAFgAxL9PAAAAAAAAAAAAAAAAAAAA+P//////AQAAAAAA////DwAAAAAAAADgDQAAxP+AAAAAAAAAAAAAAAAAAAAA8P//////AQAAAAAA/v//DwAAAAAAAACAPwCEwP8AAAAAAAAAAAAAAAAAAAAA4P//////AQAAAAAA/v//DwAAAAAAAAAA+P8HQM8BCgAAAAAAAAAAAAAAAAAA4P//////AQAAAAAA/v//DwAAAAAAAAAAABgBAIAHMAAAAAAAAAAAAAAAAAAAwP//////AAAAAAAA/v//HwAAAAAAAAAAAIAAAAQGIAAAAAAAAAAAAAAAAAAAwP////9/AAAAAAAA/P//HwAAAAAAAAAAAADAEwQAAAAAAAAAAAAAAAAAAAAAgP////8/AAAAAAAA/v//HyAAAAAAAAAAAADAHw4AAAAAgAAAAAAAAAAAAAAAAP////8fAAAAAAAA////HzAAAAAAAAAAAADAHw4AAAAAAAAAAAAAAAAAAAAAAP////8fAAAAAAAA////HzgAAAAAAAAAAADuDx4AAAAAAAAAAAAAAAAAAAAAAP7///8fAAAAAAAA////H3wAAAAAAAAAAAD/Hz4AAAgAAAAAAAAAAAAAAAAAAPj///8fAAAAAAAA////Dz8AAAAAAAAAAID/vz4AABiAAAAAQAAAAAAAAAAAAPD///8fAAAAAACA////Az8AAAAAAAAAAMD//z8AAABgAAAAAAAAAAAAAAAAAOD///8fAAAAAAAA////AT8AAAAAAAAAAMD//38AAAAAAAAAAAAAAAAAAAAAAMD///8PAAAAAAAA/v9/AB8AAAAAAAAAAOD///8AAAAAAAAAAAAAAAAAAAAAAMD///8PAAAAAAAA/v9/AB8gAAAAAAAAAP7///8BAAEAAAAAAAAAAAAAAAAAAMD///8HAAAAAAAA/P9/gA8IAAAAAAAAgP////8DAAIAAAAAAAAAAAAAAAAAAMD///8HAAAAAAAA/P//gA8AAAAAAAAAwP////8HAAQAAAAAAAAAAAAAAAAAAOD//38AAAAAAAAA/P//gA8AAAAAAAAA4P////8HAAAAAAAAAAAAAAAAAAAAAOD//x8AAAAAAAAA/P9/AA8AAAAAAAAA4P////8PAAAAAAAAAAAAAAAAAAAAAOD//w8AAAAAAAAA+P8fAAMAAAAAAAAA4P////8fAAAAAAAAAAAAAAAAAAAAAOD//w8AAAAAAAAA+P8fAAAAAAAAAAAA4P////8fAAAAAAAAAAAAAAAAAAAAAOD//w8AAAAAAAAA+P8fAAAAAAAAAAAAwP////8/AAAAAAAAAAAAAAAAAAAAAPD//wcAAAAAAAAA8P8fAAAAAAAAAAAAwP////8/AAAAAAAAAAAAAAAAAAAAAPD//wMAAAAAAAAA4P8PAAAAAAAAAAAAgP////8/AAAAAAAAAAAAAAAAAAAAAPD//wMAAAAAAAAA4P8HAAAAAAAAAAAAgP////8fAAAAAAAAAAAAAAAAAAAAAPD//wEAAAAAAAAAwP8DAAAAAAAAAAAAgP////8fAAAAAAAAAAAAAAAAAAAAAPD//wAAAAAAAAAAwP8BAAAAAAAAAAAAgP8H/P8fAAAAAAAAAAAAAAAAAAAAAPD/fwAAAAAAAAAAwP8AAAAAAAAAAAAAgP8A+P8PAAAAAAAAAAAAAAAAAAAAAPD/PwAAAAAAAAAAgAMAAAAAAAAAAAAAgAcA6P8HAAAAAAAAAAAAAAAAAAAAAPj/BwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4P8HAAAGAAAAAAAAAAAAAAAAAPj/BwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgP8DAAAMAAAAAAAAAAAAAAAAAPz/BwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP8DAAAIAAAAAAAAAAAAAAAAAPz/AwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH4AAAA8AAAAAAAAAAAAAAAAAPg/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcAAAAAAAAAAAAAAAAAPw/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABABAAAZAAAAAAAAAAAAAAAAAPwHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOABAAAPAAAAAAAAAAAAAAAAAPwfAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAAAIADCAAAAAAAAAAAAAAAAP4HAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAAAOABAAAAAAAAAAAAAAAAAP4HAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPAAAAAAAAAAAAAAAAAAAP4BAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHwAAAAAAAAAAAAAAAAAAP8BAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAAAAAAAAAAAAAAAAAAP4DAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP8DAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP8AAAAAAAAAAAAAAAAAAAAAAAYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH6AAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPAPAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAHgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADwBwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4AAAAAAAAAAAAAAAAAAAAAAAAAAAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/AAAAAAAAAAAAAAAAAMAfAAAAgP//fIDn/wAAAAAAAAAAAAAAAAAAAAAAAIAHAAAAAAAAAAAAAAAAAP7/PwDA/////////z8AAAAAAAAAAAAAAAAAAAAAAAAeAAAAAAAAAAAAAAAg8P///wP8//////////9/AAAAAAAAAAAAAAAAAAAAAPg/AAAAAAAAAAAAAADg+////wP/////////////DwAAAAAAAAAAAAAAAAAAAPN/AAAAAAAAIIJ//17///////H/////////////3wcAAAAAAAAAAAAAAAAAAP9/AAAAAAAA//////////////j//////////////38AAAAAAAAAAAAAoA8AAHr/AAAAAACA////////////f////////////////z8AAAAAAAAAYAYA4P///f//AAAAAAD4/////////////////////////////y8AAAAAAACA8f43gP////9/AAAAAAD8/////////////////////////////wEAAAAAAPT///////////8fAAAAAOD/////////////////////////////fwAAAAAA4P///////////38AAAAAwP//////////////////////////////fwAAAADg/////////////wcAAAAA/v///////////////////////////////xwAAAAA////////////P4AAAPwA/////////////////////////////////wcAAAAf8v///////////3ADAP4B+///////////////////////////////HwAAAAAAwP///////////yH6wT8A////////////////////////////////HwAAAACA//////////////8PAAD8////////////////////////////////PwAAAAAA/P////////////9/8P///////////////////////////////////wMAAP7///////////////////////////////////////////////////////8B/4//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////'), ch => ch.charCodeAt(0));
    const land = (la, lo) => {
      const j = Math.min(179, Math.floor(90 - la)), i = Math.min(359, Math.floor(lo + 180)), k = j * 360 + i;
      return MK[k >> 3] >> (k & 7) & 1;
    };
    const ll = (la, lo) => {
      la *= Math.PI / 180;
      lo *= Math.PI / 180;
      return [Math.cos(la) * Math.sin(lo), Math.sin(la), Math.cos(la) * Math.cos(lo)];
    };
    for (let i = 0; i < 15000; i++) {
      const y = 1 - 2 * (i + .5) / 15000, r = Math.sqrt(1 - y * y), th = i * 2.399963, x = Math.cos(th) * r, z = Math.sin(th) * r;
      const la = Math.asin(y) * 180 / Math.PI, lo = Math.atan2(x, z) * 180 / Math.PI;
      if (land(la, lo)) P.push([x, y, z]);
    }
    const CITY = [[19.08, 72.88], [51.5, -.12], [40.71, -74.0], [25.2, 55.27], [1.35, 103.82], [-33.87, 151.21]];
    const PIN = CITY.map(([a, b]) => ll(a, b));
    let W, H, R, rx = .42, ry = -1.27, vx = RM ? 0 : .0022, drag = false, lx = 0, ly = 0, vis = true;
    const rs = () => {
      const d = Math.min(devicePixelRatio || 1, 1.5);
      W = cv.clientWidth;
      H = cv.clientHeight;
      cv.width = W * d;
      cv.height = H * d;
      c.setTransform(d, 0, 0, d, 0, 0);
      R = Math.min(W, H) * .4;
    };
    rs();
    addEventListener('resize', rs);
    cv.addEventListener('pointerdown', e => { drag = true; lx = e.clientX; ly = e.clientY; cv.setPointerCapture(e.pointerId); });
    cv.addEventListener('pointermove', e => {
      if (!drag) return;
      vx = (e.clientX - lx) * .005;
      ry += vx;
      rx = cl(rx + (e.clientY - ly) * .004, -.9, .9);
      lx = e.clientX;
      ly = e.clientY;
    });
    cv.addEventListener('pointerup', () => drag = false);
    cv.addEventListener('pointercancel', () => drag = false);
    new IntersectionObserver(e => vis = e[0].isIntersecting).observe(cta);
    const pj = (p, k = 1) => {
      const cy = Math.cos(ry), sy = Math.sin(ry), cx = Math.cos(rx), sx = Math.sin(rx);
      const x1 = p[0] * cy + p[2] * sy, z1 = -p[0] * sy + p[2] * cy, y2 = p[1] * cx - z1 * sx, z2 = p[1] * sx + z1 * cx;
      return [W / 2 + x1 * R * k, H / 2 - y2 * R * k, z2];
    };
    const ST = Array.from({ length: 150 }, () => [Math.random(), Math.random(), Math.random()]);
    const RG = [[1.3, .45, .3, .00045], [1.52, -.85, 1.25, -.0003]];
    function rp(th, k, a, w) {
      const x = Math.cos(th), z = Math.sin(th), x1 = x * Math.cos(w) + z * Math.sin(w), z1 = -x * Math.sin(w) + z * Math.cos(w);
      const x2 = x1 * Math.cos(a), y2 = x1 * Math.sin(a), cx = Math.cos(rx), sx = Math.sin(rx);
      return [W / 2 + x2 * R * k, H / 2 - (y2 * cx - z1 * sx) * R * k, y2 * sx + z1 * cx];
    }
    function rings(front, t) {
      for (const [k, a, w, sp] of RG) {
        c.lineWidth = 1;
        c.strokeStyle = front ? '#B9FF1F66' : '#B9FF1F22';
        let pen = false;
        c.beginPath();
        for (let i = 0; i <= 120; i++) {
          const [x, y, z] = rp(i / 120 * 6.2832, k, a, w);
          if ((z >= 0) === front) {
            pen ? c.lineTo(x, y) : c.moveTo(x, y);
            pen = true;
          } else pen = false;
        }
        c.stroke();
        for (let n = 0; n < 2; n++) {
          const th = t * sp + n * 3.1416, [x, y, z] = rp(th, k, a, w);
          if ((z >= 0) !== front) continue;
          const u = (z + 1) / 2;
          c.fillStyle = front ? '#F6F2E4' : '#ffffff55';
          c.beginPath();
          c.arc(x, y, 1.6 + 2 * u, 0, 7);
          c.fill();
          if (front) {
            c.strokeStyle = '#B9FF1F55';
            c.beginPath();
            for (let j = 1; j <= 14; j++) {
              const [tx, ty] = rp(th - Math.sign(sp) * j * .018, k, a, w);
              j === 1 ? c.moveTo(tx, ty) : c.lineTo(tx, ty);
            }
            c.stroke();
          }
        }
      }
    }
    function draw(t) {
      if (vis) {
        c.clearRect(0, 0, W, H);
        for (const p of ST) {
          const x = ((p[0] * W + ry * p[2] * 70) % W + W) % W, y = p[1] * H + Math.sin(rx) * p[2] * 30;
          c.fillStyle = `rgba(255,255,255,${(.12 + .5 * p[2]) * (.7 + .3 * Math.sin(t / 700 + p[0] * 60))})`;
          c.beginPath();
          c.arc(x, y, .4 + p[2], 0, 7);
          c.fill();
        }
        const g = c.createRadialGradient(W / 2, H / 2, R * .9, W / 2, H / 2, R * 1.45);
        g.addColorStop(0, '#B9FF1F30');
        g.addColorStop(.35, '#B9FF1F10');
        g.addColorStop(1, '#B9FF1F00');
        c.fillStyle = g;
        c.beginPath();
        c.arc(W / 2, H / 2, R * 1.45, 0, 7);
        c.fill();
        rings(false, t);
        const b = c.createRadialGradient(W / 2 - R * .35, H / 2 - R * .4, R * .1, W / 2, H / 2, R);
        b.addColorStop(0, '#1d2310');
        b.addColorStop(.6, '#0f130a');
        b.addColorStop(1, '#090a07');
        c.fillStyle = b;
        c.beginPath();
        c.arc(W / 2, H / 2, R, 0, 7);
        c.fill();
        const rm = c.createRadialGradient(W / 2, H / 2, R * .86, W / 2, H / 2, R * 1.01);
        rm.addColorStop(0, '#B9FF1F00');
        rm.addColorStop(1, '#B9FF1F3a');
        c.fillStyle = rm;
        c.beginPath();
        c.arc(W / 2, H / 2, R * 1.01, 0, 7);
        c.fill();
        c.strokeStyle = '#B9FF1F40';
        c.lineWidth = 1;
        c.beginPath();
        c.arc(W / 2, H / 2, R, 0, 7);
        c.stroke();
        if (!drag && !RM) { vx += (.0022 - vx) * .02; ry += vx; }
        const dr = Math.max(.9, R / 230), bk = [[], [], [], []];
        const gcy = Math.cos(ry), gsy = Math.sin(ry), gcx = Math.cos(rx), gsx = Math.sin(rx);
        for (let pi = 0; pi < P.length; pi++) {
          const p = P[pi], x1 = p[0] * gcy + p[2] * gsy, z1 = -p[0] * gsy + p[2] * gcy, z = p[1] * gsx + z1 * gcx;
          if (z < .02) continue;
          const x = W / 2 + x1 * R, y = H / 2 - (p[1] * gcx - z1 * gsx) * R;
          const lit = Math.max(0, (x - W / 2) / R * -.45 + (H / 2 - y) / R * .5 + z * .75);
          const a = Math.min(1, .18 + .82 * lit * z ** .35);
          bk[Math.min(3, a * 4 | 0)].push(x, y, z);
        }
        bk.forEach((arr, idx) => {
          c.fillStyle = `rgba(246,242,228,${[.22, .42, .66, .92][idx]})`;
          c.beginPath();
          for (let i = 0; i < arr.length; i += 3) {
            const r = dr * (.45 + .75 * arr[i + 2]);
            c.rect(arr[i] - r, arr[i + 1] - r, 2 * r, 2 * r);
          }
          c.fill();
        });
        const q = PIN.map(p => pj(p));
        c.strokeStyle = '#B9FF1F99';
        c.lineWidth = 1.2;
        for (let i = 0; i < 6; i += 2) {
          const a = PIN[i], bb = PIN[i + 1], m = [a[0] + bb[0], a[1] + bb[1], a[2] + bb[2]], l = Math.hypot(...m) || 1;
          const [cx, cy] = pj(m.map(v => v / l), 1.38);
          if (q[i][2] > -.1 || q[i + 1][2] > -.1) {
            c.beginPath();
            c.moveTo(q[i][0], q[i][1]);
            c.quadraticCurveTo(cx, cy, q[i + 1][0], q[i + 1][1]);
            c.stroke();
            for (let n = 0; n < 4; n++) {
              const u = (t / 2400 + i * .19 + n * .045) % 1, w = 1 - u;
              const px = w * w * q[i][0] + 2 * w * u * cx + u * u * q[i + 1][0];
              const py = w * w * q[i][1] + 2 * w * u * cy + u * u * q[i + 1][1];
              c.fillStyle = `rgba(185,255,31,${.18 * (1 - n * .2)})`;
              c.beginPath();
              c.arc(px, py, 7 - n * 1.5, 0, 7);
              c.fill();
              c.fillStyle = n ? `rgba(255,255,255,${.7 - n * .15})` : '#F6F2E4';
              c.beginPath();
              c.arc(px, py, 2.6 - n * .45, 0, 7);
              c.fill();
            }
          }
        }
        q.forEach(([x, y, z], i) => {
          if (z < .05) return;
          const [tx, ty] = pj(PIN[i], 1.14);
          c.strokeStyle = '#B9FF1FCC';
          c.lineWidth = 1.2;
          c.beginPath();
          c.moveTo(x, y);
          c.lineTo(tx, ty);
          c.stroke();
          c.fillStyle = '#F6F2E4';
          c.beginPath();
          c.arc(tx, ty, 2.4, 0, 7);
          c.fill();
        });
        q.forEach(([x, y, z], i) => {
          if (z < 0) return;
          c.fillStyle = '#B9FF1F';
          c.beginPath();
          c.arc(x, y, 3.5, 0, 7);
          c.fill();
          const k = ((t / 40 + i * 25) % 60) / 60;
          c.strokeStyle = `rgba(185,255,31,${.6 * (1 - k)})`;
          c.beginPath();
          c.arc(x, y, 4 + k * 22, 0, 7);
          c.stroke();
        });
        rings(true, t);
      }
      requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
  })();

  /* ===== 10. Bottom dock (theme, sound, goo hover, back to desk) ===== */
  (() => {
    document.body.insertAdjacentHTML('beforeend',
      '<nav class="dock has-goo" aria-label="Page controls">' +
      '<svg class="dock-goo" aria-hidden="true"><defs><filter id="dock-goo" x="-20%" y="-60%" width="140%" height="220%"><feGaussianBlur in="SourceGraphic" stdDeviation="3"/><feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7"/></filter></defs><g filter="url(#dock-goo)"><rect/><rect/></g></svg>' +
      '<button type="button" class="dk-ic dk-bk" aria-label="Back to the 3D desk"><span aria-hidden="true">←</span><span>Desk</span><span class="dock-tip" aria-hidden="true">Back to desk</span></button><span class="dock-divider" aria-hidden="true"></span>' +
      '<div class="dock-versions" role="radiogroup" aria-label="Theme"><button type="button" role="radio" class="dock-option is-active" aria-checked="true">Light</button><button type="button" role="radio" class="dock-option" aria-checked="false">Dark</button></div><span class="dock-divider" aria-hidden="true"></span>' +
      '<button type="button" class="dk-ic dock-sound" aria-pressed="false" aria-label="Sound"><span class="bars" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span class="dock-tip" aria-hidden="true">Ambient sound</span></button><span class="dock-divider" aria-hidden="true"></span>' +
      '<a class="dk-ic" href="mailto:yellllcode@gmail.com" aria-label="Email"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg><span class="dock-dot" aria-hidden="true"></span><span class="dock-tip" aria-hidden="true">Say hi</span></a><span class="dock-divider" aria-hidden="true"></span>' +
      '<a class="dk-cta" href="#contact">Start a project <span aria-hidden="true">→</span></a></nav>'
    );
    const dock = $('.dock'), html = document.documentElement, opts = $$('.dock-option');
    const snb = $('.dock-sound'), bars = $('.bars'), rs = $$('.dock-goo rect');
    const themeMeta = $('meta[name="theme-color"]');

    const P = [{}, {}];
    let tg = null, run = false;
    const aim = el => {
      const d = dock.getBoundingClientRect(), r = el.getBoundingClientRect();
      return { x: r.left - d.left - 1, y: r.top - d.top - 1, width: r.width, height: r.height };
    };
    function step() {
      if (!dock.classList.contains('is-hover')) { run = false; return; }
      rs.forEach((r, i) => {
        const p = P[i], k = i ? .12 : .3;
        for (const a in tg) {
          p[a] = p[a] === undefined ? tg[a] : p[a] + (tg[a] - p[a]) * k;
          r.setAttribute(a, p[a]);
        }
        r.setAttribute('rx', (p.height || 0) / 2);
      });
      requestAnimationFrame(step);
    }
    $$('.dock .dk-ic,.dock .dock-option').forEach(el => el.addEventListener('pointerenter', () => {
      tg = aim(el);
      dock.classList.add('is-hover');
      if (!run) { run = true; requestAnimationFrame(step); }
    }));
    dock.addEventListener('pointerleave', () => dock.classList.remove('is-hover'));
    $('.dk-cta').addEventListener('click', e => {
      e.preventDefault();
      $('#contact').scrollIntoView({ behavior: 'smooth' });
    });

    const dk = () => {
      const y = innerHeight - 8;
      const dark = html.classList.contains('dk') || isOverDark(y);
      dock.classList.toggle('is-dark', dark);
    };
    opts.forEach(o => o.addEventListener('click', () => {
      const isDark = o.textContent === 'Dark';
      html.classList.toggle('dk', isDark);
      if (themeMeta) themeMeta.content = isDark ? '#07080D' : '#F6F2E4';
      opts.forEach(x => {
        x.classList.toggle('is-active', x === o);
        x.setAttribute('aria-checked', x === o);
      });
      dk();
    }));
    let dkT;
    addEventListener('scroll', () => { clearTimeout(dkT); dkT = setTimeout(dk, 80); }, { passive: true });
    dk();

    let ac, mg, on = false, suspendTimer = 0;
    snb.addEventListener('click', () => {
      on = !on;
      snb.setAttribute('aria-pressed', on);
      bars.classList.toggle('on', on);
      clearTimeout(suspendTimer);
      if (on) {
        if (!ac) {
          ac = new (window.AudioContext || window.webkitAudioContext)();
          mg = ac.createGain();
          mg.gain.value = 0;
          const lp = ac.createBiquadFilter();
          lp.type = 'lowpass';
          lp.frequency.value = 700;
          lp.connect(mg);
          mg.connect(ac.destination);
          [110, 164.81, 220, 277.18].forEach((f, i) => {
            const o = ac.createOscillator();
            o.type = i % 2 ? 'triangle' : 'sine';
            o.frequency.value = f;
            o.detune.value = (i - 1.5) * 6;
            const g = ac.createGain();
            g.gain.value = .25;
            o.connect(g);
            g.connect(lp);
            o.start();
            const l = ac.createOscillator(), lg = ac.createGain();
            l.frequency.value = .05 + i * .03;
            lg.gain.value = .12;
            l.connect(lg);
            lg.connect(g.gain);
            l.start();
          });
        }
        ac.resume();
        mg.gain.cancelScheduledValues(ac.currentTime);
        mg.gain.linearRampToValueAtTime(.16, ac.currentTime + 2.5);
      } else if (ac) {
        mg.gain.cancelScheduledValues(ac.currentTime);
        mg.gain.linearRampToValueAtTime(0, ac.currentTime + .6);
        suspendTimer = setTimeout(() => {
          if (!on && ac && ac.state === 'running') ac.suspend();
        }, 650);
      }
    });
  })();

  /* ===== 11. Fullscreen menu & FAB ===== */
  (() => {
    const mn = $('#mn'), fab = $('.fab'), btns = [$('.mbtn'), fab], root = document.documentElement;
    let open = false, lastBtn = null;
    const setO = b => {
      const r = b.getBoundingClientRect();
      mn.style.setProperty('--ox', (r.left + r.width / 2) + 'px');
      mn.style.setProperty('--oy', (r.top + r.height / 2) + 'px');
    };
    const toggle = (v, b) => {
      if (v === open) return;
      open = v;
      if (v) {
        lastBtn = b || fab;
        setO(lastBtn);
        mn.removeAttribute('inert');
      } else {
        setO(fab.classList.contains('on') || fab.classList.contains('open') ? fab : (lastBtn || fab));
        mn.setAttribute('inert', '');
      }
      mn.classList.toggle('open', v);
      fab.classList.toggle('open', v);
      root.classList.toggle('mo', v);
      btns.forEach(x => {
        x.setAttribute('aria-expanded', v);
        x.setAttribute('aria-label', v ? 'Close menu' : 'Open menu');
      });
      if (v) mn.querySelector('a').focus({ preventScroll: true });
      else (lastBtn || fab).focus({ preventScroll: true });
    };
    btns.forEach(b => b.addEventListener('click', () => toggle(!open, b)));
    addEventListener('keydown', e => { if (e.key === 'Escape' && open) toggle(false); });
    $$('#mn .mn-list a').forEach(a => a.addEventListener('click', e => {
      const t = $(a.getAttribute('href'));
      e.preventDefault();
      toggle(false);
      setTimeout(() => t && t.scrollIntoView({ behavior: 'smooth' }), 450);
    }));
    const scFab = () => fab.classList.toggle('on', scrollY > innerHeight * .2);
    addEventListener('scroll', scFab, { passive: true });
    scFab();
  })();

  /* ===== 12. Contact form, validation, copy-email & reveal ===== */
  (() => {
    const f = document.getElementById('cf'), st2 = f.querySelector('.st2');
    const copyBtn = document.getElementById('copyEmail');
    const nameIn = f.querySelector('[name="n"]'), emailIn = f.querySelector('[name="e"]');

    [nameIn, emailIn].forEach(el => {
      if (el) el.addEventListener('input', () => el.removeAttribute('aria-invalid'));
    });

    if (copyBtn) {
      copyBtn.addEventListener('click', async () => {
        const orig = copyBtn.textContent;
        try {
          await navigator.clipboard.writeText('yellllcode@gmail.com');
          copyBtn.textContent = 'Copied!';
          st2.classList.remove('err');
          st2.textContent = 'Email copied: yellllcode@gmail.com';
        } catch {
          st2.classList.remove('err');
          st2.textContent = 'Email: yellllcode@gmail.com';
        }
        setTimeout(() => { copyBtn.textContent = orig; }, 2200);
      });
    }

    f.addEventListener('submit', async e => {
      e.preventDefault();
      const d = new FormData(f), nm = (d.get('n') || '').trim(), em = (d.get('e') || '').trim();
      const badName = !nm, badEmail = !/^\S+@\S+\.\S+$/.test(em);
      if (badName) nameIn.setAttribute('aria-invalid', 'true');
      if (badEmail) emailIn.setAttribute('aria-invalid', 'true');
      if (badName || badEmail) {
        st2.classList.add('err');
        st2.textContent = 'Please add your name and a valid email.';
        (badName ? nameIn : emailIn).focus();
        return;
      }
      st2.classList.remove('err');
      const endpoint = f.dataset.endpoint;
      if (endpoint) {
        st2.textContent = 'Sending your enquiry...';
        try {
          const res = await fetch(endpoint, { method: 'POST', body: d, headers: { Accept: 'application/json' } });
          if (res.ok) {
            f.reset();
            st2.textContent = 'Received! A real person will reply within 24 hours.';
            return;
          }
        } catch { /* fall through to mailto fallback */ }
      }
      const b = 'Name: ' + nm + '\nEmail: ' + em + '\nNeed: ' + d.get('t') + '\n\n' + (d.get('m') || '');
      st2.textContent = 'Opening your email app. If nothing opens, click Copy email or write to yellllcode@gmail.com.';
      location.href = 'mailto:yellllcode@gmail.com?subject=' + encodeURIComponent('New project: ' + d.get('t')) + '&body=' + encodeURIComponent(b);
    });

    const rvIO = new IntersectionObserver(es => es.forEach(x => {
      if (x.isIntersecting) {
        x.target.style.transitionDelay = (x.target.dataset.i || 0) * 80 + 'ms';
        x.target.classList.add('in');
        rvIO.unobserve(x.target);
      }
    }), { threshold: .15 });
    $$('.rv').forEach((el, i) => { el.dataset.i = i % 4; rvIO.observe(el); });
  })();

  /* ===== 13. Side-by-side swipe tracks (for #work & RM fallback) ===== */
  (() => {
    const servicesRows = $('#services .rows');
    if (servicesRows) servicesRows.classList.add('grid4');

    $$('#work .rows, #process .rows').forEach(t => {
      const cs = [...t.children].filter(c => c.matches('.row,li'));
      if (!cs.length) return;
      cs.forEach((c, i) => c.style.setProperty('--i', i));
      t.classList.add('sbs');
      t.tabIndex = 0;
      const bar = document.createElement('div');
      bar.className = 'sbs-ctl';
      bar.innerHTML = '<div class="sbs-pg"><i></i></div><button type="button" aria-label="Previous">\u2190</button><button type="button" aria-label="Next">\u2192</button>';
      t.after(bar);
      const [pvBtn, nxBtn] = bar.querySelectorAll('button'), fl = bar.querySelector('i');
      const stp = () => cs[0].getBoundingClientRect().width + 16;
      const up = () => {
        const m = t.scrollWidth - t.clientWidth;
        fl.style.transform = 'scaleX(' + Math.min(1, (t.scrollLeft + t.clientWidth) / t.scrollWidth) + ')';
        pvBtn.disabled = t.scrollLeft < 4;
        nxBtn.disabled = t.scrollLeft > m - 4;
        bar.style.display = m > 8 ? 'flex' : 'none';
      };
      t.addEventListener('scroll', up, { passive: true });
      addEventListener('resize', up);
      pvBtn.onclick = () => t.scrollBy({ left: -stp(), behavior: 'smooth' });
      nxBtn.onclick = () => t.scrollBy({ left: stp(), behavior: 'smooth' });
      t.addEventListener('keydown', e => {
        if (e.key === 'ArrowRight') nxBtn.click();
        if (e.key === 'ArrowLeft') pvBtn.click();
      });
      let d = 0, x0 = 0, s0 = 0;
      t.addEventListener('pointerdown', e => {
        if (e.pointerType !== 'mouse') return;
        d = 1; x0 = e.clientX; s0 = t.scrollLeft;
      });
      addEventListener('pointermove', e => {
        if (!d) return;
        const dx = e.clientX - x0;
        if (Math.abs(dx) > 4) t.classList.add('drag');
        t.scrollLeft = s0 - dx;
      });
      addEventListener('pointerup', () => {
        if (!d) return;
        d = 0; t.classList.remove('drag');
      });
      new IntersectionObserver((es, o) => {
        es.forEach(e => {
          if (e.isIntersecting) { t.classList.add('go'); o.disconnect(); }
        });
      }, { threshold: .15 }).observe(t);
      up();
    });
  })();

  /* ===== 14. Intro lifecycle & fallback lockscreen ===== */
  (() => {
    const root = document.documentElement, body = document.body, L = window.__lenis;
    try { history.scrollRestoration = 'manual'; } catch { /* ignore */ }
    scrollTo(0, 0);
    root.classList.add('intro');
    L && L.stop();
    let ended = 0;
    window.__introBegin = () => {
      ended = 0;
      root.classList.add('intro');
      body.classList.remove('rdy');
      L && L.stop();
      try { L && L.scrollTo(0, { immediate: true, force: true }); } catch { /* ignore */ }
      scrollTo(0, 0);
    };
    window.__introEnd = () => {
      if (ended) return;
      ended = 1;
      root.classList.remove('intro');
      L && L.start();
      scrollTo(0, 0);
      body.classList.add('rdy');
    };
    window.__introFallback = () => {
      if (ended || window.__fbOn) return;
      window.__fbOn = 1;
      const ds = document.getElementById('ds');
      ds && ds.remove();
      const it = document.getElementById('intro'), b = document.getElementById('inB');
      if (!it || !b) { window.__introEnd(); return; }
      it.hidden = false;
      const t = document.getElementById('inT'), d = document.getElementById('inD');
      const tick = () => {
        const n = new Date();
        t.textContent = String(n.getHours()).padStart(2, '0') + ':' + String(n.getMinutes()).padStart(2, '0');
        d.textContent = n.toLocaleDateString('en', { weekday: 'long', day: 'numeric', month: 'long' });
      };
      tick();
      const ci = setInterval(tick, 30000);
      let done = 0;
      b.addEventListener('click', () => {
        if (done) return;
        done = 1;
        clearInterval(ci);
        const r = it.getBoundingClientRect(), q = b.getBoundingClientRect();
        it.style.setProperty('--cx', (((q.left + q.width / 2 - r.left) / r.width * 100) || 50).toFixed(1) + '%');
        it.style.setProperty('--cy', (((q.top + q.height / 2 - r.top) / r.height * 100) || 62).toFixed(1) + '%');
        it.classList.add('open');
        window.__introEnd();
        setTimeout(() => it.remove(), 1100);
      });
    };
    setTimeout(() => { if (!window.__dsUp) window.__introFallback(); }, 20000);
    document.addEventListener('click', e => {
      const t = e.target;
      if (t.closest && t.closest('.dk-bk')) window.__dsBack && window.__dsBack();
    });
  })();
})();
