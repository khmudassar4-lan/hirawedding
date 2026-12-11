/* =====================================================
   WEDDING INVITATION — main script
   Data: js/config.js  |  Text: js/i18n.js
   ===================================================== */
(function () {
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => [...document.querySelectorAll(s)];
  const W = WEDDING;
  const weddingDate = new Date(W.date);

  let lang = 'en';
  try { lang = localStorage.getItem('wlang') || 'en'; } catch (e) {}

  const T = (o) => (typeof o === 'string' ? o : (o && (o[lang] || o.en)) || '');
  const S = (k) => I18N[lang][k] || I18N.en[k] || '';
  const fmt = (d, opts) =>
    new Intl.DateTimeFormat(lang === 'ur' ? 'ur-PK-u-nu-latn' : 'en-GB', Object.assign({ timeZone: 'Asia/Karachi' }, opts)).format(d);
  const pad = (n) => String(n).padStart(2, '0');
  const ltr = (s) => '\u2066' + s + '\u2069';   // Urdu mein time seedha dikhane ke liye

  /* ---------- Render (language ke mutabiq text) ---------- */
  function render() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ur' ? 'rtl' : 'ltr';

    $$('[data-i18n]').forEach((el) => (el.textContent = S(el.dataset.i18n)));
    $$('[data-ph]').forEach((el) => (el.placeholder = S(el.dataset.ph)));
    $('#tapText').textContent = S('tap');
    $('#langBtn').textContent = S('langBtn');

    const b = T(W.bride), g = T(W.groom);
    document.title = `${W.bride.en} & ${W.groom.en} | Wedding Invitation`;
    $('#heroBride').textContent = b;
    $('#heroGroom').textContent = g;
    $('#brideParents').textContent = T(W.brideParents);
    $('#groomParents').textContent = T(W.groomParents);
    $('#honorText').textContent = S('honor').replace('{bride}', b).replace('{groom}', g);
    $('#footNames').textContent = `${b} & ${g}`;

    // date reveal
    $('#revDate').textContent = fmt(weddingDate, { day: 'numeric', month: 'long', year: 'numeric' });
    $('#revDay').textContent = fmt(weddingDate, { weekday: 'long' });
    $('#revTime').textContent = ltr(fmt(weddingDate, { hour: 'numeric', minute: '2-digit', hour12: true }));
    $('#footDate').textContent = fmt(weddingDate, { day: 'numeric', month: 'long', year: 'numeric' });

    // timeline
    $('#timeline').innerHTML = W.events.map((e) => {
      const d = new Date(e.date);
      return `<div class="tl-item rv in">
        <div class="tl-dot">${e.icon}</div>
        <div class="tl-name">${T(e.name)}</div>
        <div class="tl-date">${fmt(d, { weekday: 'long', day: 'numeric', month: 'long' })} · ${ltr(fmt(d, { hour: 'numeric', minute: '2-digit', hour12: true }))}</div>
        <div class="tl-note">${T(e.note)}</div>
      </div>`;
    }).join('');

    // venue
    $('#venueName').textContent = T(W.venue.name);
    $('#venueAddr').textContent = T(W.venue.address);

    // details cards
    $('#details').innerHTML = (W.details || []).map((d) => `
      <div class="d-card rv in">
        <span class="ic">${d.icon}</span>
        <h3>${T(d.title)}</h3>
        ${d.lines.map((l) => `<p>${T(l)}</p>`).join('')}
      </div>`).join('');
  }

  /* ---------- One-time setup ---------- */
  function setupStatic() {
    // map
    const q = encodeURIComponent(`${W.venue.name.en}, ${W.venue.address.en}`);
    $('#mapFrame').src = `https://maps.google.com/maps?q=${q}&z=15&output=embed`;
    $('#mapBtn').href = W.venue.mapLink || `https://www.google.com/maps/search/?api=1&query=${q}`;

    // photos
    if (W.photos && W.photos.length) {
      $('#photosSec').hidden = false;
      $('#photoGrid').innerHTML = W.photos.map((p) => `<img class="rv" loading="lazy" src="${p}" alt="" />`).join('');
    }
    // rsvp
    if (W.rsvp && W.rsvp.enabled) $('#rsvpSec').hidden = false;

    // audio
    $('#bgm').src = W.music;
  }

  /* ---------- Seal (scalloped medallion) ---------- */
  function buildSeal() {
    const ns = 'http://www.w3.org/2000/svg';
    let s = `<svg viewBox="0 0 200 200" xmlns="${ns}">
      <defs><radialGradient id="sg" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="#fffdf6"/><stop offset=".7" stop-color="#f4ead6"/><stop offset="1" stop-color="#e2d3b3"/></radialGradient></defs>`;
    for (let i = 0; i < 22; i++) {
      const a = (i / 22) * Math.PI * 2;
      s += `<circle cx="${100 + Math.cos(a) * 80}" cy="${100 + Math.sin(a) * 80}" r="17" fill="url(#sg)" stroke="#cdbb92" stroke-width="1"/>`;
    }
    s += `<circle cx="100" cy="100" r="82" fill="url(#sg)"/>
      <circle cx="100" cy="100" r="70" fill="none" stroke="#b99a5b" stroke-width="1.4"/>
      <circle cx="100" cy="100" r="64" fill="none" stroke="#b99a5b" stroke-width=".6" stroke-dasharray="2 4"/>
      <text x="100" y="112" text-anchor="middle" class="seal-name">${W.bride.en[0]} &amp; ${W.groom.en[0]}</text>
      <text x="100" y="140" text-anchor="middle" font-size="10" letter-spacing="3" fill="#8c9b72" font-family="Playfair Display,serif">WEDDING</text>
      <path d="M100 52 q-8 -10 -16 0 q-4 8 16 22 q20 -14 16 -22 q-8 -10 -16 0z" fill="#8c9b72" opacity=".85"/>
    </svg>`;
    $('#sealSvg').innerHTML = s;
  }

  /* ---------- Opening: pull thread / tap seal ---------- */
  const gate = $('#gate'), seal = $('#seal'), thread = $('#thread');
  let opened = false;

  function openGate() {
    if (opened) return;
    opened = true;
    gate.classList.add('opening');
    seal.classList.add('pop');
    const bgm = $('#bgm');
    bgm.volume = 0.6;
    bgm.play().then(() => $('#musicBtn').classList.add('playing')).catch(() => {});

    setTimeout(() => gate.classList.add('open'), 500);                    // darwaza + parday
    setTimeout(() => document.body.classList.add('revealed'), 3200);      // names nazar aayein
    setTimeout(() => {
      document.body.classList.remove('locked');
      gate.classList.add('done');
      observe();
    }, 4600);
  }

  seal.addEventListener('click', openGate);
  let startY = null;
  thread.addEventListener('pointerdown', (e) => {
    e.stopPropagation();
    startY = e.clientY;
    thread.classList.add('drag');
    thread.setPointerCapture(e.pointerId);
  });
  thread.addEventListener('pointermove', (e) => {
    if (startY === null) return;
    const dy = Math.max(0, Math.min(90, e.clientY - startY));
    thread.style.transform = `translateY(${dy}px)`;
    if (dy > 55) { startY = null; openGate(); }
  });
  const endDrag = () => {
    if (startY === null) return;
    startY = null;
    thread.classList.remove('drag');
    thread.style.transform = '';
    openGate();               // sirf tap se bhi khul jaye
  };
  thread.addEventListener('pointerup', endDrag);
  thread.addEventListener('pointercancel', endDrag);

  /* ---------- Music / language ---------- */
  $('#musicBtn').addEventListener('click', () => {
    const bgm = $('#bgm'), btn = $('#musicBtn');
    if (bgm.paused) { bgm.play().catch(() => {}); btn.classList.add('playing'); }
    else { bgm.pause(); btn.classList.remove('playing'); }
  });
  $('#langBtn').addEventListener('click', () => {
    lang = lang === 'en' ? 'ur' : 'en';
    try { localStorage.setItem('wlang', lang); } catch (e) {}
    render();
    observe();
  });

  /* ---------- Scroll reveal ---------- */
  let io;
  function observe() {
    if (!io) {
      io = new IntersectionObserver((es) => es.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      }), { threshold: 0.15 });
    }
    $$('.rv:not(.in)').forEach((el) => io.observe(el));
  }

  /* ---------- Countdown ---------- */
  const cd = { d: $('#cd-d'), h: $('#cd-h'), m: $('#cd-m'), s: $('#cd-s') };
  function setVal(el, v) {
    if (el.textContent !== v) {
      el.textContent = v;
      el.classList.remove('tick'); void el.offsetWidth; el.classList.add('tick');
    }
  }
  function tick() {
    let diff = Math.max(0, weddingDate - new Date());
    setVal(cd.d, pad(Math.floor(diff / 864e5)));
    setVal(cd.h, pad(Math.floor((diff % 864e5) / 36e5)));
    setVal(cd.m, pad(Math.floor((diff % 36e5) / 6e4)));
    setVal(cd.s, pad(Math.floor((diff % 6e4) / 1e3)));
  }

  /* ---------- Confetti ---------- */
  const cv = $('#confetti'), cx = cv.getContext('2d');
  let parts = [], running = false;
  function sizeConfetti() { cv.width = innerWidth; cv.height = innerHeight; }
  sizeConfetti(); addEventListener('resize', sizeConfetti);
  function confetti(x, y) {
    const cols = ['#8c9b72', '#b7c39d', '#e8c9b8', '#b99a5b', '#f4ead6', '#5f7050'];
    for (let i = 0; i < 150; i++) {
      const a = Math.random() * Math.PI * 2, sp = 3 + Math.random() * 9;
      parts.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 6, w: 5 + Math.random() * 6, h: 3 + Math.random() * 5,
        r: Math.random() * 6, vr: (Math.random() - .5) * .4, c: cols[(Math.random() * cols.length) | 0], life: 1, round: Math.random() < .3 });
    }
    if (!running) { running = true; requestAnimationFrame(loop); }
  }
  function loop() {
    cx.clearRect(0, 0, cv.width, cv.height);
    parts = parts.filter((p) => p.life > 0 && p.y < cv.height + 20);
    parts.forEach((p) => {
      p.x += p.vx; p.y += p.vy; p.vy += .22; p.vx *= .985; p.r += p.vr; p.life -= .006;
      cx.save(); cx.globalAlpha = Math.max(0, Math.min(1, p.life * 1.6));
      cx.translate(p.x, p.y); cx.rotate(p.r); cx.fillStyle = p.c;
      if (p.round) { cx.beginPath(); cx.arc(0, 0, p.w / 2, 0, 6.3); cx.fill(); } else cx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      cx.restore();
    });
    if (parts.length) requestAnimationFrame(loop); else running = false;
  }

  /* ---------- Scratch to reveal ---------- */
  const sc = $('#scratch'), sctx = sc.getContext('2d', { willReadFrequently: true });
  let scW = 0, scH = 0, dpr = 1, revealed = false, drawing = false, last = null, moves = 0, total = 0;

  function heartPath(c, w, h) {
    const X = (v) => v * w, Y = (v) => v * h;
    c.beginPath();
    c.moveTo(X(.5), Y(.92));
    c.bezierCurveTo(X(.18), Y(.68), X(0), Y(.5), X(0), Y(.3));
    c.bezierCurveTo(X(0), Y(.12), X(.13), Y(.02), X(.27), Y(.02));
    c.bezierCurveTo(X(.4), Y(.02), X(.47), Y(.1), X(.5), Y(.2));
    c.bezierCurveTo(X(.53), Y(.1), X(.6), Y(.02), X(.73), Y(.02));
    c.bezierCurveTo(X(.87), Y(.02), X(1), Y(.12), X(1), Y(.3));
    c.bezierCurveTo(X(1), Y(.5), X(.82), Y(.68), X(.5), Y(.92));
    c.closePath();
  }
  function initScratch() {
    if (revealed) return;
    const r = sc.getBoundingClientRect();
    if (!r.width) return;
    dpr = Math.min(devicePixelRatio || 1, 2);
    scW = sc.width = Math.round(r.width * dpr);
    scH = sc.height = Math.round(r.height * dpr);
    sctx.globalCompositeOperation = 'source-over';
    sctx.clearRect(0, 0, scW, scH);
    sctx.save();
    heartPath(sctx, scW, scH); sctx.clip();
    const g = sctx.createRadialGradient(scW * .35, scH * .3, 10, scW * .5, scH * .5, scW * .75);
    g.addColorStop(0, '#c4cfa9'); g.addColorStop(.55, '#98a77d'); g.addColorStop(1, '#6f7f58');
    sctx.fillStyle = g; sctx.fillRect(0, 0, scW, scH);
    for (let i = 0; i < 1400; i++) {
      const x = Math.random() * scW, y = Math.random() * scH, s = (Math.random() * 2.2 + .6) * dpr;
      sctx.globalAlpha = Math.random() * .8 + .15;
      sctx.fillStyle = Math.random() < .6 ? '#ffffff' : '#f1e2b0';
      sctx.fillRect(x, y, s, s);
    }
    sctx.globalAlpha = 1; sctx.restore();
    total = countOpaque();
  }
  function countOpaque() {
    const d = sctx.getImageData(0, 0, scW, scH).data, step = 6 * dpr | 0 || 6;
    let n = 0;
    for (let y = 0; y < scH; y += step) for (let x = 0; x < scW; x += step) if (d[(y * scW + x) * 4 + 3] > 40) n++;
    return n;
  }
  function pos(e) {
    const r = sc.getBoundingClientRect();
    return { x: (e.clientX - r.left) * dpr, y: (e.clientY - r.top) * dpr };
  }
  function scratchTo(p) {
    sctx.globalCompositeOperation = 'destination-out';
    sctx.lineCap = 'round'; sctx.lineJoin = 'round'; sctx.lineWidth = 46 * dpr;
    sctx.beginPath(); sctx.moveTo(last.x, last.y); sctx.lineTo(p.x, p.y); sctx.stroke();
    last = p;
    if (++moves % 10 === 0 && total) {
      const left = countOpaque();
      if (left / total < 0.5) finishScratch();
    }
  }
  function finishScratch() {
    if (revealed) return;
    revealed = true;
    sc.classList.add('gone');
    $('#scratchHint').style.display = 'none';
    $('#saveBtn').hidden = false;
    const r = $('#heartWrap').getBoundingClientRect();
    confetti(r.left + r.width / 2, r.top + r.height * .45);
    setTimeout(() => confetti(innerWidth * .2, innerHeight * .6), 250);
    setTimeout(() => confetti(innerWidth * .8, innerHeight * .6), 450);
  }
  sc.addEventListener('pointerdown', (e) => { if (revealed) return; drawing = true; sc.setPointerCapture(e.pointerId); last = pos(e); scratchTo(last); });
  sc.addEventListener('pointermove', (e) => { if (drawing && !revealed) scratchTo(pos(e)); });
  ['pointerup', 'pointercancel'].forEach((ev) => sc.addEventListener(ev, () => { drawing = false; }));
  let rz; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(initScratch, 200); });

  /* ---------- Save the Date (.ics) ---------- */
  $('#saveBtn').addEventListener('click', () => {
    const f = (d) => d.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
    const end = new Date(weddingDate.getTime() + (W.durationHours || 4) * 36e5);
    const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Wedding//EN', 'BEGIN:VEVENT',
      `UID:${Date.now()}@wedding`, `DTSTAMP:${f(new Date())}`, `DTSTART:${f(weddingDate)}`, `DTEND:${f(end)}`,
      `SUMMARY:Wedding of ${W.bride.en} & ${W.groom.en}`, `LOCATION:${W.venue.name.en}, ${W.venue.address.en}`,
      'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }));
    a.download = 'wedding.ics'; a.click();
  });

  /* ---------- RSVP via WhatsApp ---------- */
  $('#rsvpForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const msg = `Assalam o Alaikum\n*RSVP — ${W.bride.en} & ${W.groom.en} Wedding*\n\nName: ${$('#gName').value}\nGuests: ${$('#gCount').value}\nAttendance: ${$('#gAttend').selectedOptions[0].textContent}\nMessage: ${$('#gMsg').value || '-'}`;
    window.open(`https://wa.me/${W.rsvp.whatsapp}?text=${encodeURIComponent(msg)}`, '_blank');
  });

  /* ---------- Init ---------- */
  setupStatic();
  buildSeal();
  render();
  tick(); setInterval(tick, 1000);
  observe();
  // scratch canvas tab tayyar karna (jab nazar aaye)
  new IntersectionObserver((es, ob) => { if (es[0].isIntersecting) { initScratch(); ob.disconnect(); } }, { threshold: 0.1 }).observe($('#heartWrap'));
  addEventListener('load', initScratch);
})();
