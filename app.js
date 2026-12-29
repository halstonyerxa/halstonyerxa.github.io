// THE HY LIFE — nested wheels + lateral pods.
(() => {
  let ROOT = window.WHEEL;
  const POSTS = window.POSTS;
  let side = 'life'; // 'life' = THE HY LIFE (studio), 'style' = THE HY LIFESTYLE (personal)

  const $ = s => document.querySelector(s);
  const stage = $('#stage'), row = $('#row'), label = $('#label'), life = $('#life');
  const pod = $('#pod'), track = $('#track'), crumbs = $('#crumbs');
  const slug = s => s.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const STEP = 24; // degrees between names on a drum

  // ---------------- DRUMS ----------------
  const drums = []; // { node, el, items, pos, target, level }
  let podOpen = false;

  function fontPx() { return parseFloat(getComputedStyle(row).fontSize); }
  const probe = Object.assign(document.createElement('span'), { style: 'position:absolute;visibility:hidden;font-size:var(--fs)' });
  document.body.appendChild(probe);
  function baseFs() { return parseFloat(getComputedStyle(probe).fontSize); }
  // inner wheels are smaller: categories are big handwriting, what is inside them is numbered caps
  const scaleFor = level => level === 0 ? 1 : 0.56;
  const SQ = 0.82; // the bold caps are squeezed narrower (matches the "THINGS WE DO" reference)
  const sxFor = level => level === 0 ? 1 : SQ;
  const labelW = () => label.getBoundingClientRect().width;

  function lineH(d) { return fontPx() * (d ? d.scale : 1) * 0.95; }

  function buildDrum(node, level, startIndex = 0) {
    const el = document.createElement('div');
    el.className = `drum lvl-${Math.min(level, 2)}`;
    const scale = scaleFor(level);
    el.style.fontSize = scale + 'em';
    el.dataset.level = level;
    const items = node.children.map((ch, i) => {
      const it = document.createElement('div');
      it.className = 'it';
      // handwritten word + a scribbled underline that draws itself when the word is chosen
      it.innerHTML = `${ch.label}<span class="n">${String(i + 1).padStart(2, '0')}</span><svg class="scrib" viewBox="0 0 300 24" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M3 14 C 50 6, 95 20, 150 11 S 240 5, 297 12 M 20 19 C 90 13, 170 22, 280 15"/></svg>`;
      it.addEventListener('click', e => { e.stopPropagation(); clickItem(level, i); });
      el.appendChild(it);
      return it;
    });
    el.classList.add('entering'); // fades and slides in from the left instead of popping
    row.appendChild(el);
    requestAnimationFrame(() => requestAnimationFrame(() => el.classList.remove('entering')));
    const w = Math.max(...items.map(it => it.offsetWidth)) * sxFor(level);

    el.style.width = w + 'px';
    const d = { node, el, items, level, scale, sx: sxFor(level), pos: startIndex - 3.2, target: startIndex };

    drums[level] = d;
    attachDrag(d);
    layoutRow();
    return d;
  }

  function closeFrom(level) {
    while (drums.length > level) {
      const d = drums.pop();
      // lift it out of the row where it stands, so the words before it glide instead of jumping when it goes
      Object.assign(d.el.style, { position: 'absolute', left: d.el.offsetLeft + 'px', top: d.el.offsetTop + 'px', pointerEvents: 'none' });
      d.el.classList.add('closing');
      setTimeout(() => d.el.remove(), 450);
    }
    setTimeout(layoutRow, 10);
  }

  function layoutRow() {
    if (typeof updateBack === 'function') updateBack();

    // keep the newest wheel on screen: slide the whole row left as wheels open
    // widths are kept in em, so the whole sentence can shrink to fit as wheels open
    // the title is squeezed (scaleX) but still takes its full width in the row: pull the wheels back so the gap and the centering match what you see
    label.style.marginRight = ''; label.style.marginRight = (labelW() - label.offsetWidth) / parseFloat(getComputedStyle(label).fontSize) + 'em'; // in em so it scales with the title
    const pad = parseFloat(getComputedStyle(row).left);
    const cur = fontPx();
    const ems = drums.map((d, i) => {
      const parent = i < drums.length - 1;
      d.el.classList.toggle('parent', parent);
      const px = (parent ? d.items[activeIndex(d)].offsetWidth : Math.max(...d.items.map(it => it.offsetWidth))) * d.sx;

      d.el.style.width = px / (cur * d.scale) + 'em'; // in the wheel's own (smaller) em
      return px / cur;
    });
    const gapEm = 0.28;
    const widthEm = labelW() / cur + ems.reduce((s, w) => s + w, 0) + gapEm * ems.length;

    // phones: only the newest wheel shows, centered; the path above it becomes a small "you are here" line
    const mobile = innerWidth <= 760 && drums.length > 0;
    row.classList.toggle('m-stack', mobile);
    let crumb = document.getElementById('crumb');
    if (!crumb) { crumb = document.createElement('div'); crumb.id = 'crumb'; stage.appendChild(crumb); }
    crumb.textContent = mobile ? [label.textContent.trim(), ...drums.slice(0, -1).map(d => d.items[activeIndex(d)].firstChild.textContent.trim())].join(' · ') : '';
    crumb.classList.toggle('show', mobile);
    if (mobile) {
      const lastPx = ems[ems.length - 1];
      const fs = Math.max(baseFs() * 0.45, Math.min(baseFs() * (drums.length > 1 ? 1.7 : 1), (innerWidth - 40) / lastPx));
      row.style.fontSize = fs + 'px';
      row.style.marginLeft = "0px"; // the newest wheel is pinned to the middle by CSS (.row.m-stack)
      return;
    }

    if (!drums.length) { row.style.fontSize = ''; centerLabel(); return; }
    // the newest wheel sits in the middle of the screen; the words before it slide off to the left
    const room = innerWidth - pad * 2;
    const natural = baseFs();
    const lastEm = ems[ems.length - 1];
    const fs = Math.max(natural * 0.5, Math.min(natural, room / lastEm));
    const centerEm = widthEm - lastEm / 2;
    row.style.fontSize = fs + 'px';
    row.style.marginLeft = `${innerWidth / 2 - pad - centerEm * fs}px`;
  }

  function renderDrum(d) {
    const lh = lineH(d);
    const R = lh / Math.sin(STEP * Math.PI / 180);
    d.items.forEach((it, i) => {
      const off = i - d.pos;
      const ang = off * STEP;
      if (Math.abs(ang) > 95) { it.style.visibility = 'hidden'; return; }
      it.style.visibility = 'visible';
      const rad = ang * Math.PI / 180;
      const y = Math.sin(rad) * R, z = (Math.cos(rad) - 1) * R;
      it.style.transform = `translate3d(0, ${y}px, ${z}px) rotateX(${-ang}deg) scaleX(${d.sx})`;

      const a = Math.abs(off);
      it.classList.toggle('on', i === activeIndex(d));
      it.style.opacity = a < .5 ? 1 : Math.max(0, .42 - (a - 1) * .12);
    });
  }

  function activeIndex(d) { return clamp(Math.round(d.target), 0, d.items.length - 1); }

  function setTarget(d, t) {
    const before = activeIndex(d);
    d.target = clamp(t, -0.4, d.items.length - 0.6);
    const after = activeIndex(d);
    if (after !== before) {
      if (drums.length > d.level + 1) closeFrom(d.level + 1); // spinning a parent folds its children
      updatePeek();
    }
  }
  function snap(d) { d.target = activeIndex(d); }

  function clickItem(level, i) {
    const d = drums[level];
    if (!d) return;
    if (activeIndex(d) !== i) { setTarget(d, i); snap(d); return; } // first click spins it to the middle
    if (drums.length > level + 1) { closeFrom(level + 1); setHash(); updatePeek(); return; } // clicking an open word folds back to it
    open(level); // clicking the middle name opens it
  }

  function open(level, { silent } = {}) {
    const d = drums[level];
    const node = d.node.children[activeIndex(d)];
    if (node.children) {
      if (drums.length > level + 1) { closeFrom(level + 1); setTimeout(() => buildDrum(node, level + 1), 200); } // overlap the fade-out and fade-in
      else buildDrum(node, level + 1);
      if (!silent) setHash();
    } else if (node.pod) {
      openPod(level, activeIndex(d));
    }
    updatePeek();
  }

  // ---------------- INPUT ----------------
  let idle;
  function focusDrum(e) {
    const el = e && e.target.closest && e.target.closest('.drum');
    return el ? drums[+el.dataset.level] : drums[drums.length - 1];
  }
  addEventListener('wheel', e => {
    if (podOpen) return;
    e.preventDefault();
    if (isGate()) { if (Math.abs(e.deltaY) > 4) gateScroll(e.deltaY); return; }
    const d = focusDrum(e);

    if (!d) return;
    const dy = clamp(e.deltaMode === 1 ? e.deltaY * 33 : e.deltaY, -110, 110); // one mouse notch ≈ one name
    setTarget(d, d.target + dy / 100);
    clearTimeout(idle);
    idle = setTimeout(() => snap(d), 140);
  }, { passive: false });

  function attachDrag(d) {
    let y0 = null, t0 = 0, moved = false;
    d.el.addEventListener('pointerdown', e => { y0 = e.clientY; t0 = d.target; moved = false; });
    addEventListener('pointermove', e => {
      if (y0 === null) return;
      const dy = e.clientY - y0;
      if (Math.abs(dy) > 6) moved = true;
      if (moved) setTarget(d, t0 - dy / lineH(d));
    });
    addEventListener('pointerup', () => { if (y0 !== null && moved) snap(d); y0 = null; });
    d.el.addEventListener('click', e => { if (moved) e.stopPropagation(); }, true);
  }

  addEventListener('keydown', e => {
    if (e.target.closest && e.target.closest('input, textarea, select')) return;
    if (podOpen) {
      if (e.key === 'Escape') closePod();
      if (e.key === 'ArrowRight' && e.shiftKey) step(1);
      if (e.key === 'ArrowLeft' && e.shiftKey) step(-1);
      return;
    }
    if (isGate()) {
      if (e.key === 'Enter' || e.key === 'ArrowRight') leaveGate();
      if (e.key === 'ArrowDown') setSide('style');
      if (e.key === 'ArrowUp') setSide('life');
      return;
    }

    const d = drums[drums.length - 1];
    if (!d) return;
    if (drums.length === 1 && (e.key === 'ArrowLeft' || e.key === 'Escape')) { enterGate(); return; }
    if (e.key === 'ArrowDown') { setTarget(d, activeIndex(d) + 1); snap(d); }
    if (e.key === 'ArrowUp') { setTarget(d, activeIndex(d) - 1); snap(d); }
    if (e.key === 'Enter' || e.key === 'ArrowRight') open(drums.length - 1);
    if ((e.key === 'ArrowLeft' || e.key === 'Escape') && drums.length > 1) { closeFrom(drums.length - 1); setHash(); }
  });

  // ---------------- ENTRY: only THE HY LIFE in the middle, "click to enter" ----------------
  const isGate = () => stage.classList.contains('at-gate');
  const gateTrack = $('#gateTrack'), gateHint = $('#gateHint');
  // switch between the two sides: the whole site inverts for THE HY LIFESTYLE
  function setSide(s) {

    side = s;
    ROOT = s === 'style' ? window.WHEEL_STYLE : window.WHEEL;
    document.body.classList.toggle('lifestyle', s === 'style');

    gateTrack.style.setProperty('--sel', s === 'style' ? 1 : 0);
    gateTrack.querySelectorAll('.side').forEach(b => b.classList.toggle('on', b.dataset.side === s));
    gateHint.setAttribute('aria-label', s === 'style' ? 'Up to the HY Life' : 'Down to the HY Lifestyle');

    gateHint.classList.toggle('up', s === 'style');

    life.textContent = s === 'style' ? 'LIFESTYLE' : 'LIFE';
    // top menu changes with the side: "Let's work together" for the studio, "Join the movement" for the lifestyle
    NAV = s === 'style' ? window.NAV_STYLE : window.NAV;
    $('.topnav').innerHTML = NAV.children.map((c, i, a) =>
      `<a href="#/${slug(c.label)}"${i === a.length - 1 ? ' class="cta"' : ''}>${c.label}</a>`).join('');

  }
  gateTrack.querySelectorAll('.side').forEach(b => b.addEventListener('click', e => {
    e.stopPropagation();
    if (b.dataset.side !== side) setSide(b.dataset.side); else leaveGate();
  }));
  gateHint.addEventListener('click', () => setSide(side === 'style' ? 'life' : 'style'));
  let gateLock = 0;

  function gateScroll(dir) {
    const now = Date.now();
    if (now < gateLock) return;
    gateLock = now + 700;
    setSide(dir > 0 ? 'style' : 'life');
  }
  let touchY = null;
  addEventListener('touchstart', e => { touchY = e.touches[0].clientY; }, { passive: true });
  addEventListener('touchend', e => {
    if (touchY === null || !isGate()) return;
    const dy = touchY - e.changedTouches[0].clientY; touchY = null;
    if (Math.abs(dy) > 40) gateScroll(dy);
  });
  const backBtn = $('#back');
  const ICON_BACK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>';
  const ICON_HOME = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11.5L12 5l8 6.5M6.5 10v9h11v-9"/></svg>';

  function goBack() {
    if (podOpen) { closePod(); return; }
    if (drums.length > 1) { closeFrom(drums.length - 1); setHash(); updatePeek(); }
    else enterGate();
  }
  backBtn.addEventListener('click', e => { e.stopPropagation(); goBack(); });
  function updateBack() {
    const inside = !isGate() && drums.length > 0;
    backBtn.classList.toggle('show', inside);
    if (!inside) return;
    const to = drums.length > 1 ? drums[drums.length - 2].node.children[activeIndex(drums[drums.length - 2])].label
      : (side === 'style' ? 'The HY Lifestyle' : 'The HY Life');
    backBtn.innerHTML = drums.length > 1 ? ICON_BACK : ICON_HOME;
    backBtn.title = drums.length > 1 ? `Back to ${to}` : 'Home';
    backBtn.setAttribute('aria-label', backBtn.title);

  }
  function enterGate() {

    if (podOpen) closePod();
    closeFrom(0);
    stage.classList.add('at-gate');

    clearTimeout(bgTimer); clearTimeout(reelTimer); reel = []; bgKey = ''; showClip(); // no reel on the entry screen
    setTimeout(centerLabel, 20);
    setHash();
  }
  function leaveGate() {
    stage.classList.remove('at-gate');
    setTimeout(layoutRow, 30);

    if (!drums.length) buildDrum(ROOT, 0);
    updatePeek();
  }
  label.addEventListener('click', () => {
    if (stage.classList.contains('intro')) return;
    if (isGate()) leaveGate();
    else if (drums.length > 1) { closeFrom(1); setHash(); updatePeek(); }
    else enterGate();
  });

// ---------------- BACKGROUND COLLAGE (pink-tinted, changes as you spin) ----------------
const bg = $("#bg");
let bgKey = "", bgTimer;
function postsUnder(node, out = []) {
  if (node.pod) [...(node.pod.posts || []), ...(node.pod.sections || []).flatMap(x => x.posts || [])].forEach(k => { const p = POSTS[k]; if (p) out.push(p); });

  (node.children || []).forEach(c => postsUnder(c, out));
  return out;
}
const views = p => { const m = /([\d,]+) views/.exec(p.nums || ""); return m ? +m[1].replace(/,/g, "") : 0; };
// The highlight reel: the most-viewed videos in whatever is in the middle of the wheel (photos if there are no videos).
// The highlight reel: the best-performing videos (by views) in whatever is in the middle of the wheel,
// one at a time, full screen, crossfading every few seconds.
const CLIP_SECONDS = 6;
let reel = [], reelAt = 0, reelTimer;
function pickReel(node, others = [], photos = false) {
  if (node.reelPosts) return node.reelPosts.map(k => POSTS[k]).filter(Boolean); // hand-picked by Halston
  // what this spot has that its neighbours on the wheel do not, so every category shows its own work
  const elsewhere = new Set(others.flatMap(o => postsUnder(o)).map(p => p.src));
  const all = [...new Map(postsUnder(node).map(p => [p.src, p])).values()];
  const own = all.filter(p => !elsewhere.has(p.src));
  const kind = list => (photos ? list.filter(p => p.t !== "video") : list.filter(p => p.t === "video")).sort((a, b) => views(b) - views(a));
  const mine = kind(own), shared = kind(all).filter(p => !mine.includes(p));
  const picks = [...mine, ...shared].slice(0, 6);
  return picks; // videos only (Halston, Dec 8): no photos in the highlight reel
}
function updatePeek() { clearTimeout(bgTimer); bgTimer = setTimeout(drawCollage, 220); }
function drawCollage() {
  const d = drums[drums.length - 1];
  if (!d || podOpen) return;
  const node = d.node.children[activeIndex(d)];
  const others = d.node.children.filter(c => c !== node);
  let picks = pickReel(node, others, false);
  if (!picks.length) picks = pickReel(d.node, [], false); // nothing to play here yet: borrow the best videos from the level above
  if (!picks.length) return; // keep whatever is already playing
  const key = picks.map(p => p.src).join("|");
  if (key === bgKey) return;
  bgKey = key; reel = picks; reelAt = 0;
  clearTimeout(reelTimer);
  showClip();
}
function showClip() {
  // Halston, Dec 9: no flash between clips. The old clip keeps playing underneath until the new one
  // has fully dissolved in on top, then it is removed.
  const old = [...bg.querySelectorAll(".layer")];
  const drop = el => { if (el.tagName === "VIDEO") { el.pause(); el.removeAttribute("src"); el.load(); } el.remove(); };
  if (!reel.length) { old.forEach(el => { el.classList.remove("show"); setTimeout(() => drop(el), 1600); }); return; }
  const p = reel[reelAt % reel.length];
  const el = document.createElement(p.t === "video" ? "video" : "img");
  el.className = "layer";
  if (p.t === "video") { Object.assign(el, { muted: true, playsInline: true, loop: true, autoplay: true, poster: p.poster || "" }); el.src = p.src; el.play().catch(() => {}); }
  else el.src = p.src;
  bg.appendChild(el);
  let shown = false;
  const reveal = () => { if (shown) return; shown = true; requestAnimationFrame(() => el.classList.add("show")); setTimeout(() => old.forEach(drop), 1800); };
  if (p.t === "video") el.addEventListener("loadeddata", reveal, { once: true }); else el.onload = reveal;
  setTimeout(reveal, 1500);
  if (reel.length > 1) reelTimer = setTimeout(() => { reelAt++; showClip(); }, CLIP_SECONDS * 1000);
}

  // ---------------- POD ----------------
  let current = null; // { level (number, or "nav" for the top menu), parent, index }
  let NAV = window.NAV;


  function siblingsWithPods(parent) {
    return parent.children.map((c, i) => [c, i]).filter(([c]) => c.pod);
  }

  function openPod(level, index, parent = drums[level].node) {
    current = { level, index, parent };
    podOpen = true;
    fillPod();
    pod.classList.add('open');
    pod.setAttribute('aria-hidden', 'false');
    stage.classList.add('away');
    bg.querySelectorAll('video').forEach(v => v.pause()); clearTimeout(reelTimer); bgKey = ""; // rest the reel while a pod is open
    setHash();
  }

  function closePod() {
    podOpen = false;
    pod.classList.remove('open');
    pod.setAttribute('aria-hidden', 'true');
    stage.classList.remove('away');
    bg.querySelectorAll('video').forEach(v => v.play().catch(() => {}));
    updatePeek();
    track.querySelectorAll('video').forEach(v => v.pause());
    setHash();
  }

  function step(dir) {
    const sibs = siblingsWithPods(current.parent);
    const at = sibs.findIndex(([, i]) => i === current.index);
    const [, nextIndex] = sibs[(at + dir + sibs.length) % sibs.length];
    pod.classList.add(dir > 0 ? 'swap-out-left' : 'swap-out-right');
    setTimeout(() => {
      current.index = nextIndex;
      if (current.level !== "nav") drums[current.level].target = nextIndex; // keep the wheel in sync behind the pod
      fillPod();
      track.scrollLeft = 0; track.scrollTop = 0;
      // jump (unseen) to the far side, then glide in, so the next one arrives from the direction you are going
      pod.classList.remove('swap-out-left', 'swap-out-right');
      pod.classList.add('swap-in', dir > 0 ? 'swap-out-right' : 'swap-out-left');
      void track.offsetWidth;
      pod.classList.remove('swap-in', 'swap-out-left', 'swap-out-right');
      setHash();
    }, 380);
  }

  function pathLabels() {
    const out = [];
    if (current && current.level === "nav") return [{ lvl: -1, label: current.parent.children[current.index].label }];
    drums.forEach((d, lvl) => {
      if (!current || lvl <= current.level) out.push({ lvl, label: d.node.children[lvl === current?.level ? current.index : activeIndex(d)].label });
    });
    return out;
  }

  function fillPod() {
    const node = current.parent.children[current.index];
    const p = node.pod;
    const sibs = siblingsWithPods(current.parent);
    const at = sibs.findIndex(([, i]) => i === current.index);
    const next = sibs[(at + 1) % sibs.length][0];

    // breadcrumb: THE HY LIFE / Category / Item
    crumbs.innerHTML = '';
    const home = document.createElement('button');
    home.textContent = side === 'style' ? 'The HY Lifestyle' : 'The HY Life';

    home.onclick = () => { closePod(); closeFrom(1); setHash(); };
    crumbs.append(home);
    pathLabels().forEach((c, k, arr) => {
      const sep = document.createElement('i'); sep.textContent = '/'; crumbs.append(sep);
      if (k === arr.length - 1) { const b = document.createElement('b'); b.textContent = c.label; crumbs.append(b); }
      else { const b = document.createElement('button'); b.textContent = c.label; b.onclick = () => { closePod(); closeFrom(c.lvl + 2); }; crumbs.append(b); }
    });
    $('#count').textContent = `${String(at + 1).padStart(2, '0')} / ${String(sibs.length).padStart(2, '0')}`;

    track.scrollLeft = 0; track.scrollTop = 0;
    track.innerHTML = POD[p.kind](p) + (sibs.length > 1
      ? `<div class="panel next-panel" id="nextp"><small>Next</small><strong>${next.label}</strong></div>` : '');
    const np = $('#nextp'); if (np) np.onclick = () => step(1);
    track.querySelectorAll('.chapters button').forEach(b => b.onclick = () => {
      const t = $('#sec-' + b.dataset.sec);
      if (!t) return;
      // desktop pods scroll sideways, phones scroll down: go to the section either way
      const a = t.getBoundingClientRect(), b0 = track.getBoundingClientRect(), cs = getComputedStyle(track);
      const down = cs.flexDirection === 'column';
      track.scrollTo({ behavior: 'smooth', ...(down
        ? { top: track.scrollTop + a.top - b0.top }
        : { left: track.scrollLeft + a.left - b0.left - parseFloat(cs.paddingLeft) }) });
    });

    wireMedia();
    wireForm();
  }

  const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const num = (p, what) => { const m = new RegExp('([\\d,]+) ' + what).exec(p.nums || ''); return m ? +m[1].replace(/,/g, '') : 0; };
  // performance: views first, then comments as the tie-breaker (some posts only have comment counts)
  const score = p => num(p, 'views') * 1000 + num(p, 'likes') * 10 + num(p, 'comments');
  const metric = p => { const v = /([\d,]+) views/.exec(p.nums || '') || /([\d,]+) likes/.exec(p.nums || ''); if (v) return v[0]; const c = /([\d,]+) comments/.exec(p.nums || ''); return c ? c[0] : ''; };

  const statsHTML = stats => stats && stats.length
    ? `<div class="stats">${stats.map(([k, v]) => `<div><b>${esc(v)}</b><span>${esc(k)}</span></div>`).join('')}</div>` : '';

// partner logos drift by in a loop (their Instagram profile pictures, saved in media/logos/p/); the name shows if a logo is missing
const partnersHTML = list => {
  if (!list || !list.length) return "";
  const one = list.map(x => Array.isArray(x) ? x : [x, ""]).map(([name, h]) =>
    `<li title="${esc(name.replace(/\n/g, " "))}">${h ? `<img src="media/logos/p/${h}.jpg" alt="" loading="lazy" onerror="this.remove()">` : ""}<span>${esc(name).replace(/\n/g, "<br>")}</span></li>`).join("");
  const label = `<p class="mq-label">Partners</p>`;
  // a few logos just sit still, each once; a longer list drifts in a loop (one copy trails the other so it never jumps)
  if (list.length <= 6) return `${label}<div class="mq still" aria-label="Partners"><ul>${one}</ul></div>`;
  return `${label}<div class="mq" aria-label="Partners"><ul style="--mq:${Math.max(18, list.length * 4)}s">${one}${one}</ul></div>`;
};
// brands Halston has worked with, as a moving logo strip on About
const WORKED = [['Nostalgia & Noise', 'nostalgiaandnoise'], ['Insomniac Radio', 'insomniacradio'], ['Breakaway', 'breakaway'], ['Nostalgia Airways', 'nostalgiaairways'],
  ['NoiseHouse', 'noisehouse'], ['Epic Western', 'epicwestern'], ['STIMA', 'take.stima'], ['Caption Collection', 'thecaption.co'], ['Beautyfor', 'beautyfor']];
// client line: brand mark (their Instagram picture) next to the name (Halston, Dec 9)
const CLIENT_MARK = { 'Nostalgia & Noise': 'nostalgiaandnoise', 'Nostalgia Airways': 'nostalgiaairways', 'Breakaway': 'breakaway' };
const clientHTML = c => { if (!c) return ''; const L = (window.LOGOS || {})[c]; if (L) return `<img class="logo" src="${L}" alt="${esc(c)}">`; const h = CLIENT_MARK[c.split(' · ')[0]];
  return `<p class="client">${h ? `<img class="client-mark" src="media/logos/p/${h}.jpg" alt="" onerror="this.remove()">` : ''}<span>${esc(c)}</span></p>`; };
const workedHTML = () => partnersHTML(WORKED).replace(/Partners/g, 'Brands I’ve worked with');
const POD = {
    gallery: p => {
      const sections = (p.sections || [{ posts: p.posts }])
        .map(s => ({ ...s, items: (s.posts || []).map(k => POSTS[k] && { ...POSTS[k], key: k }).filter(Boolean).sort((a, b) => ((p.pin || []).includes(b.key) - (p.pin || []).includes(a.key)) || score(b) - score(a)) }))

        .filter(s => s.items.length);
      if (!sections.length) return POD.soon({ title: p.title, brief: 'Coming soon.' }); // nothing sorted in yet
      const logo = p.client && (window.LOGOS || {})[p.client];
      return `
        <div class="panel intro-panel">
          ${clientHTML(p.client)}
          <h1>${esc(p.title)}</h1>
          <p class="brief">${esc(p.brief)}</p>
          ${p.role ? `<p class="role">${esc(p.role)}</p>` : ""}
          ${partnersHTML(p.partners)}
          ${sections.length > 1 ? `<ol class="chapters">${sections.map((s, i) => `<li><button data-sec="${i}">${esc(s.title)}</button></li>`).join('')}</ol>` : ''}
          ${statsHTML(p.stats)}
        </div>
        ${sections.map((s, i) => `${s.title ? `<div class="panel sec-label" id="sec-${i}"><span>${esc(s.title)}</span></div>` : ''}<div class="grid">${s.items.map(card).join('')}</div>`).join('')}`;
    },

    text: p => `
      <div class="panel text-panel"><h1>${esc(p.title)}</h1>${p.body.map(t => `<p>${esc(t)}</p>`).join('')}</div>`,
// Halston's feed (the look she picked): every post of hers, oldest first from Feb 23, with a name and its views.
    feedHers: p => {
      const items = [...((window.FEEDS || {})[p.account] || [])].reverse();
      const name = x => { const q = x.k && POSTS[x.k]; return (x.k && (window.NAMES || {})[x.k]) || (q && q.cap) || ''; };
      const stat = x => { const q = x.k && POSTS[x.k]; return (q && metric(q)) || (x.v ? `${x.v} views` : x.cm ? `${x.cm} comments` : ''); };
      return `
        <div class="panel intro-panel">
          ${clientHTML(p.client)}
          <h1>${esc(p.title)}</h1>
          <p class="brief">${esc(p.brief)}</p>
          ${statsHTML(p.stats)}
        </div>
        <div class="feed">
          <div class="feed-head"><b>${esc(p.handle || '')}</b><span>${items.length} posts · from the first one</span></div>
          <div class="feed-grid">${items.map(x => `<figure class="tile${x.vid ? ' vid' : ''}" ${x.vid ? `data-src="${x.vid}"` : ''} data-url="https://www.instagram.com/p/${x.c}/" title="Open on Instagram">
            <img src="${x.img}" alt="" loading="lazy">
            <figcaption><b>${esc(name(x))}</b><span>${esc(stat(x))}</span></figcaption></figure>`).join('')}</div>
        </div>`;
    },
// the earlier feed (oldest first, only posts already on the site); open the site with ?oldfeed to compare
    feedOld: p => {
      const MONTHS = { Jan: 1, Feb: 2, Mar: 3, Apr: 4, May: 5, Jun: 6, Jul: 7, Aug: 8, Sep: 9, Oct: 10, Nov: 11, Dec: 12 };
      const when = x => { const m = /(\w{3}) (\d+)/.exec(x.date || ''); return m ? MONTHS[m[1]] * 100 + +m[2] : 9999; };
      const keys = p.account === 'nostalgiaandnoise' ? Object.keys(POSTS).filter(k => /^(nn|ig|ph)-/.test(k)) : (window.CAMPAIGNS.hangar || {}).posts || [];
      const items = keys.map(k => POSTS[k] && { ...POSTS[k], key: k }).filter(Boolean).sort((a, b) => when(a) - when(b));
      return `
        <div class="panel intro-panel">
          ${clientHTML(p.client)}
          <h1>${esc(p.title)}</h1>
          <p class="brief">${esc(p.brief)}</p>
          ${statsHTML(p.stats)}
        </div>
        <div class="feed">
          <div class="feed-head"><b>${esc(p.handle || '')}</b><span>${items.length} posts · from the first one</span></div>
          <div class="feed-grid">${items.map(x => `<figure class="tile${x.t === 'video' ? ' vid' : ''}" ${x.t === 'video' ? `data-src="${x.src}"` : ''} ${x.url ? `data-url="${x.url}" title="Open on Instagram"` : ''}>
            <img src="${x.t === 'video' ? (x.poster || '') : x.src}" alt="" loading="lazy">
            <figcaption><b>${esc((window.NAMES || {})[x.key] || x.cap || '')}</b><span>${esc(metric(x))}</span></figcaption></figure>`).join('')}</div>
        </div>`;
    },
    // the real Instagram grid: newest first, scrolling down to the first post Halston made (feed.js)
    feed: p => {
      if (!/igfeed/.test(location.search)) return POD.feedHers(p);
  const items = ((window.FEEDS || {})[p.account] || []);
  const ICON = { c: '<svg viewBox="0 0 24 24"><rect x="7" y="3" width="14" height="14" rx="2"/><path d="M17 21H5a2 2 0 0 1-2-2V7"/></svg>',
                 v: '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M3 8h18M8 3l3 5M14 3l3 5M10 11.5v6l5-3z"/></svg>' };
  return `
    <div class="panel intro-panel">
      ${clientHTML(p.client)}
      <h1>${esc(p.title)}</h1>
      <p class="brief">${esc(p.brief)}</p>
      ${statsHTML(p.stats)}
    </div>
    <div class="feed ig-feed">
      <div class="feed-head"><b>${esc(p.handle || '')}</b><span>${items.length} posts</span></div>
      <div class="feed-grid">${items.map(x => `<a class="tile${x.vid ? ' vid' : ''}" href="https://www.instagram.com/p/${x.c}/" target="_blank" rel="noopener" ${x.vid ? `data-src="${x.vid}"` : ''}>
        <img src="${x.img}" alt="" loading="lazy">${ICON[x.t] ? `<i class="kind">${ICON[x.t]}</i>` : ''}
        ${x.v || x.cm ? `<span class="hover">${x.v ? `${esc(x.v)} views` : `${esc(x.cm)} comments`}</span>` : ''}</a>`).join('')}</div>
    </div>`;
},
    soon: p => `


      <div class="panel text-panel"><h1>${esc(p.title)}</h1><p>${esc(p.brief)}</p></div>`,
    about: () => `
      <img class="portrait" src="media/gh/portrait.jpg" alt="Halston Yerxa">
      <div class="panel text-panel">
        <h1>Halston Yerxa</h1>
        <p>Most brands post. Few get followed. I build brands worth following: strategy, shoots, posting and community, all handled by one person, so you can get back to being the CEO.</p>
        <p>Shot and edited by me in Premiere, CapCut and Canva. Fluent in AI tools.</p>
        <p class="soft">Based in Dallas, working anywhere.</p>
        ${workedHTML()}

      </div>`,
    services: () => `
      <div class="panel text-panel">
        <h1>Services</h1>
        <div class="svc"><h3>Monthly content</h3><b>from $1,800/mo</b><p>Strategy, shoots, editing and posting, handled every month.</p></div>
        <div class="svc"><h3>Shoots</h3><b>from $1,100</b><p>Half or full day. Photo and video, ready to post.</p></div>
        <div class="svc"><h3>Single assets</h3><b>from $450</b><p>A reel, an event recap or a graphic.</p></div>
        <div class="svc"><h3>Behind the scenes</h3><b>$200/hr</b><p>BTS shooting and editing. Two-hour minimum.</p></div>
        <div class="svc tools"><h3>Tools</h3><p>Premiere · CapCut · Canva · AI</p></div>
      </div>`,
    camo: () => `
      <div class="camo-art"></div>
      <div class="panel text-panel">
        <h1>Camo Wednesday</h1>
        <p>Every Wednesday, wear camo. Don't ask why.</p>
        <p class="soft">Started with the NoiseHouse crew. Going worldwide. Merch coming soon.</p>
      </div>`,
    join: () => `
      <div class="panel text-panel" style="width:min(760px,90vw)">
        <h1>Join the movement</h1>

        <form class="form" id="inquiry" novalidate>
          <div class="two"><label>Name<input name="name" required></label><label>Email<input name="email" type="email" required></label></div>
          <label>Instagram<input name="instagram"></label>

          <button class="send" type="submit">I'm in</button>
        </form>
      </div>`,
    contact: () => `

      <div class="panel text-panel" style="width:min(760px,90vw)">
        <h1>Let's work together</h1>
        <form class="form" id="inquiry" novalidate>
          <div class="two"><label>Name<input name="name" required></label><label>Email<input name="email" type="email" required></label></div>
          <div class="two"><label>Brand or company<input name="brand"></label><label>Website or Instagram<input name="link"></label></div>
          <p class="ask">What do you need help with?</p>
          <div class="chips">

            ${['Social media management', 'Strategy', 'Consulting', 'Brand identity', 'Event campaign', 'UGC', 'Interviews', 'Graphics', 'A shoot', 'Not sure yet'].map(n =>
              `<label><input type="checkbox" name="need" value="${n}"><span>${n}</span></label>`).join('')}
          </div>
          <label>Anything else?<textarea name="message" rows="3"></textarea></label>
          <button class="send" type="submit">Send</button>
        </form>
      </div>`
  };

  // boxes: every third item is big (full height), the others stack two to a column, like a collage of boxes
  let cardN = 0;
  const ICON_YT = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="M10 9.2v5.6l4.8-2.8z"/></svg>';
  const ICON_IG = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".6"/></svg>';

  function card(p, i) {
    if (i === 0) cardN = 0;
    const big = cardN++ % 3 === 0;
    const name = (window.NAMES || {})[p.key] || p.cap || '';
    const views = metric(p);

    const yt = /youtube/.test(p.url || '');
    const where = yt ? 'YouTube' : 'Instagram';
    const ig = p.url ? `<a class="ig" href="${p.url}" target="_blank" rel="noopener" title="Open on ${where}" aria-label="Open on ${where}">${yt ? ICON_YT : ICON_IG}</a>` : '';
    const meta = `<figcaption class="meta">${name ? `<b>${esc(name)}</b>` : ''}${views ? `<span>${esc(views)}</span>` : ''}</figcaption>${ig}`;

    const cls = `card ${big ? 'big' : 'small'}${p.t === 'video' ? '' : ' photo'}${p.url ? '" data-url="' + p.url + '" title="Open on ' + where : ''}`;
    if (p.t === 'video') return `<figure class="${cls}"><div class="media"><video data-src="${p.src}" poster="${p.poster || ''}" muted loop playsinline preload="none"></video><span class="sound">Sound off</span>${meta}</div></figure>`;
    return `<figure class="${cls}"><div class="media"><img src="${p.src}" alt="${esc(name)}" decoding="async" fetchpriority="high">${meta}</div></figure>`;
  }


  let io;
  function wireMedia() {
    track.querySelectorAll('.tile.vid').forEach(t => {
      t.onmouseenter = () => { if (!t.querySelector('video')) { const v = Object.assign(document.createElement('video'), { muted: true, loop: true, playsInline: true, src: t.dataset.src }); t.prepend(v); } t.querySelector('video').play().catch(() => {}); t.classList.add('playing'); };
        t.onmouseleave = () => { const v = t.querySelector('video'); if (v) v.pause(); t.classList.remove('playing'); };
      });
      track.querySelectorAll('.tile[data-url]').forEach(t => { t.onclick = () => window.open(t.dataset.url, '_blank', 'noopener'); });
      track.querySelectorAll('.card.photo[data-url]').forEach(c => { c.onclick = e => { if (!e.target.closest('a')) window.open(c.dataset.url, '_blank', 'noopener'); }; });


    if (io) io.disconnect();
    io = new IntersectionObserver(es => es.forEach(e => {
      const v = e.target;
      if (e.isIntersecting) { if (!v.src) v.src = v.dataset.src; v.play().catch(() => {}); }
      else v.pause();
    }), { root: track, rootMargin: '0px 300px' });
    track.querySelectorAll('video').forEach(v => {
      io.observe(v);
      v.parentElement.onclick = e => {
        if (e.target.closest('a')) return; // the Instagram button opens the post instead
        const url = v.closest('.card').dataset.url;
        if (url && !e.target.closest('.sound')) { window.open(url, '_blank', 'noopener'); return; } // the whole card opens the post; the pill toggles sound

        const card = v.closest('.card'), on = v.muted;
        track.querySelectorAll('.card.unmuted').forEach(c => { c.classList.remove('unmuted'); c.querySelector('video').muted = true; c.querySelector('.sound').textContent = 'Sound off'; });
        if (on) { v.muted = false; v.play(); card.classList.add('unmuted'); card.querySelector('.sound').textContent = 'Sound on'; }
      };
    });
  }

  function wireForm() {
    const f = $('#inquiry');
    if (!f) return;
    f.onsubmit = e => {
      e.preventDefault();
      let ok = true;
      f.querySelectorAll('[required]').forEach(i => {
        const bad = !i.value.trim() || (i.type === 'email' && !/^\S+@\S+\.\S+$/.test(i.value));
        i.classList.toggle('invalid', bad); if (bad) ok = false;
      });
      if (!ok) return;
      // send it to Formspree (emails Halston); show thanks either way
      const data = new FormData(f);
      if (side !== 'style') data.set('need', data.getAll('need').join(', '));
      data.set('_subject', side === 'style' ? 'New HY Lifestyle signup' : 'New inquiry: Let’s work together');
      const FORMSPREE = side === 'style' ? 'https://formspree.io/f/mrpkbndr' : 'https://formspree.io/f/mnpvnerr';
      fetch(FORMSPREE, { method: 'POST', headers: { 'Accept': 'application/json' }, body: data }).catch(() => {});
      f.outerHTML = side === 'style' ? `<p class="done">You're in. Welcome to the HY Life.</p>` : `<p class="done">Thank you. I'll be in touch soon.</p>`;

    };
  }

  // vertical scrolling moves the pod sideways
  track.addEventListener('wheel', e => {
    const feed = e.target.closest && e.target.closest('.feed');
    if (feed && feed.scrollHeight > feed.clientHeight) return; // the feed scrolls down like Instagram
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) { track.scrollLeft += e.deltaY; e.preventDefault(); }

  }, { passive: false });

  $('#close').onclick = closePod;
  $('#prev').onclick = () => step(-1);
  $('#next').onclick = () => step(1);

  // ---------------- URL (#/category/item) ----------------
  let hashLock = false;
  function setHash() {
    const parts = [];
    if (podOpen && current && current.level === "nav") parts.push(slug(current.parent.children[current.index].label));
    else
    drums.forEach((d, lvl) => {
      const isOpenParent = lvl < drums.length - 1;
      const isPod = podOpen && current && lvl === current.level;
      if (isOpenParent || isPod) parts.push(slug(d.node.children[isPod ? current.index : activeIndex(d)].label));
    });
    if (side === 'style' && !isGate() && !(podOpen && current && current.level === "nav")) parts.unshift('lifestyle');
    hashLock = true;
    history.replaceState(null, '', parts.length ? '#/' + parts.join('/') : location.pathname);

    setTimeout(() => hashLock = false, 0);
  }
  function goTo(parts) {
    if (podOpen) closePod();
    if (!parts.length) { enterGate(); return; } // empty address = the entry screen
    const inNav = nav => nav.children.findIndex(c => slug(c.label) === parts[0]);

    if (inNav(NAV) < 0) { // a menu link from the other side: flip to that side first
      if (inNav(window.NAV) >= 0) setSide('life');
      else if (inNav(window.NAV_STYLE) >= 0) setSide('style');
    }
    const n = inNav(NAV);
    if (n >= 0) { openPod("nav", n, NAV); return; }

    const wantSide = parts[0] === 'lifestyle' ? 'style' : 'life';
    if (parts[0] === 'lifestyle') parts = parts.slice(1);
    if (wantSide !== side || isGate()) { closeFrom(0); setSide(wantSide); stage.classList.remove('at-gate'); }
    else closeFrom(1);
    if (!parts.length) { setTimeout(() => { if (!drums.length) buildDrum(ROOT, 0); layoutRow(); updatePeek(); setHash(); }, 360); return; }


    let node = ROOT;
    parts.forEach((s, lvl) => {
      const i = node.children.findIndex(c => slug(c.label) === s);
      if (i < 0) return;
      const d = drums[lvl] || buildDrum(node, lvl, i);
      d.target = i; d.pos = i;
      node = node.children[i];
      if (node.children) { if (!drums[lvl + 1]) buildDrum(node, lvl + 1); }
      else if (node.pod) openPod(lvl, i);
    });
    layoutRow();
    updatePeek();
    setHash();
  }
  addEventListener('hashchange', () => {
    if (hashLock) return;
    goTo(location.hash.replace(/^#\/?/, '').split('/').filter(Boolean));
  });

  // ---------------- LOOP ----------------
  function tick() {
    drums.forEach(d => { d.pos += (d.target - d.pos) * 0.16; renderDrum(d); });
    requestAnimationFrame(tick);
  }
  addEventListener('resize', () => {
    layoutRow();
  });

// ---------------- INTRO: THE HY moments… experiences… lands on LIFE, blooms, slides aside ----------------
// Edit these words to change what the intro cycles through.
const INTRO_WORDS = ["Experiences", "Moments", "Connections", "Mindset"];

function start() {
  const parts = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
  if (parts.length) goTo(parts);
  else { setSide('life'); enterGate(); }

}
function centerLabel() {
  const pad = parseFloat(getComputedStyle(row).left);
  row.style.marginLeft = `${(innerWidth - labelW()) / 2 - pad}px`;

}
function intro() {
  requestAnimationFrame(tick);
  const seen = sessionStorage.getItem("hy-intro") || location.hash.length > 2 || matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (seen) { start(); return; }
  sessionStorage.setItem("hy-intro", "1");
  stage.classList.add("intro");
  const words = [...INTRO_WORDS, "LIFE"];
  let k = 0, finished = false, timer;
  const show = w => {
    const old = life.querySelector(".w");
    const nw = document.createElement("span");
    nw.className = "w in"; nw.textContent = w;
    life.appendChild(nw);
    if (old) { old.classList.add("out"); setTimeout(() => old.remove(), 380); }
    life.style.width = nw.offsetWidth + "px";
    requestAnimationFrame(() => { nw.classList.remove("in"); requestAnimationFrame(centerLabel); });
  };
  life.textContent = ""; life.classList.add("rolling");
  const stepNext = () => {
    show(words[k]);
    const last = k === words.length - 1;
    k++;
    if (last) { timer = setTimeout(land, 450); return; }
    timer = setTimeout(stepNext, 330 + k * 35); // slows down as it goes
  };
  const land = () => { timer = setTimeout(finish, 700); }; // settles on LIFE, no glow

  const finish = () => {
    if (finished) return; finished = true;
    clearTimeout(timer);
    life.classList.remove("rolling"); life.style.width = ""; life.textContent = "LIFE";
    stage.classList.remove("intro");

    start();                                // label slides to the side, wheel rolls in
  };
  centerLabel();
  timer = setTimeout(stepNext, 500);
  addEventListener("click", function skip() { finish(); }, { once: true });
}

  (document.fonts ? document.fonts.ready : Promise.resolve()).then(intro);
})();

// Every number on the site counts up from 0 when it comes into view: pod stats, post cards, feed tiles (Halston, Dec 9)
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const SEL = '.stats b, .meta span, .tile figcaption span, .tile .hover';
  const DUR = 2200;
  const parse = el => {
    const txt = el.dataset.n || el.textContent, m = txt.match(/^(\D*?)([\d,]*\.?\d+)(.*)$/s); if (!m) return null;
    el.dataset.n = txt;
    const [, pre, numStr, post] = m, dec = (numStr.split('.')[1] || '').length, commas = numStr.includes(',');
    return { txt, target: parseFloat(numStr.replace(/,/g, '')),
      fmt: n => { let x = n.toFixed(dec); if (commas) x = x.replace(/\B(?=(\d{3})+(?!\d))/g, ','); return pre + x + post; } };
  };
  const run = el => {
    const p = parse(el); if (!p) return;
    const t0 = performance.now();
    const step = now => {
      const k = Math.min(1, (now - t0) / DUR), e = 1 - Math.pow(1 - k, 3);
      el.textContent = k < 1 ? p.fmt(p.target * e) : p.txt;
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { io.unobserve(e.target); run(e.target); } }), { threshold: 0.2 });
  const prime = el => { const p = parse(el); if (!p) return; el.textContent = p.fmt(0); io.observe(el); };
  new MutationObserver(muts => muts.forEach(mu => mu.addedNodes.forEach(n => {
    if (n.nodeType !== 1) return;
    if (n.matches(SEL)) prime(n);
    n.querySelectorAll(SEL).forEach(prime);
  }))).observe(document.body, { childList: true, subtree: true });
})();
