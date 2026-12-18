const q = selector => document.querySelector(selector);
const all = selector => document.querySelectorAll(selector);
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
const menu = q('#menu');
function setMenu(open) {
  q('#links').classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
}
menu.onclick = () => setMenu(menu.getAttribute('aria-expanded') !== 'true');
document.addEventListener('click', e => { if (!menu.contains(e.target)) setMenu(false); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menu.focus();
  }
});

// Content stays visible if animation support or JavaScript is unavailable.
if ('IntersectionObserver' in window && !reduced.matches) {
  const reveal = new IntersectionObserver(entries => {
    for (const {target, isIntersecting} of entries) {
      if (!isIntersecting) continue;
      target.classList.add('revealed');
      reveal.unobserve(target);
    }
  }, {rootMargin:'0px 0px 24px'});
  all('[data-reveal]').forEach(section => reveal.observe(section));
}
function activate(group, selected) {
  for (const button of group) button.setAttribute('aria-pressed', String(button === selected));
}

if (q('[data-plans]')) {
  const types = all('[data-plan]');
  const terms = all('[data-term]');
  const notice = q('#copyStatus');
  const help = notice.textContent;
  const copy = q('#copy');
  const manual = q('#copyText');
  let copyTimer;
  function resetCopy() {
    clearTimeout(copyTimer);
    copy.classList.remove('copied');
    copy.querySelector('span').textContent = 'Copy';
    manual.hidden = true;
    notice.textContent = help;
  }
  let type = q('[data-plan][aria-pressed=true]');
  let term = q('[data-term][aria-pressed=true]');
  let request;
  function update(animate = true) {
    activate(types, type);
    activate(terms, term);
    const kind = type.dataset.plan;
    const duration = term.dataset.term;
    const priceFor = button => '$' + button.dataset[kind.toLowerCase()];
    for (const button of terms) button.querySelector('strong').textContent = priceFor(button);
    q('#kind').textContent = kind + ' key';
    q('#duration').textContent = duration;
    q('#slots').textContent = kind === 'Service' ? 'Up to 5 accounts' : '1 account';
    q('#selection').textContent = kind + ' key · ' + duration;
    q('#price').textContent = priceFor(term);
    q('#timing').textContent = duration === 'Lifetime' ? 'This key has no scheduled expiry.' :
      'Your ' + duration + ' start when we issue the key.';
    request = `Edgyx ${kind} key · ${duration} · ${q('#slots').textContent} · ${priceFor(term)} USD`;
    resetCopy();
    if (animate && !reduced.matches) {
      const ticket = q('.ticket');
      ticket.classList.remove('flash');
      requestAnimationFrame(() => requestAnimationFrame(() => ticket.classList.add('flash')));
    }
  }
  for (const button of types) button.onclick = () => { type = button; update(); };
  for (const button of terms) button.onclick = () => { term = button; update(); };
  copy.onclick = async () => {
    const text = request;
    resetCopy();
    try {
      await navigator.clipboard.writeText(text);
      if (request !== text) return;
      copy.classList.add('copied');
      copy.querySelector('span').textContent = 'Copied';
      notice.textContent = 'Copied. Paste your selection in Discord to ask about availability.';
      copyTimer = setTimeout(resetCopy, 4000);
    } catch {
      if (request !== text) return;
      notice.textContent = 'Clipboard access is blocked. Copy the selected text below.';
      manual.value = text;
      manual.hidden = false;
      manual.focus();
      manual.select();
    }
  };
  update(false);
}

if (q('#colors')) {
  const palette = {Blue:'#2383f6', Indigo:'#7269db', Purple:'#9859ec', Pink:'#eb6296', Orange:'#f48138', Teal:'#11a99e'};
  for (const [name, color] of Object.entries(palette)) {
    const button = document.createElement('button');
    button.title = name;
    button.setAttribute('aria-label', name);
    button.setAttribute('aria-pressed', String(name === 'Blue'));
    button.style.setProperty('--swatch', color);
    button.onclick = () => {
      q('.theme-demo').style.setProperty('--chip',color);
      q('.theme-label b').textContent = name;
      activate(all('#colors button'), button);
      document.dispatchEvent(new CustomEvent('edgyx-theme', {detail:name}));
    };
    q('#colors').append(button);
  }
}

const search = q('input[type=search]');
if (search) {
  const groups = all('[data-filter]');
  let group = 'All';
  function filter() {
    const query = search.value.trim().toLowerCase();
    let visible = 0;
    for (const card of all('[data-group]')) {
      card.hidden = (group !== 'All' && card.dataset.group !== group) || !card.textContent.toLowerCase().includes(query);
      if (!card.hidden) visible++;
    }
    q('#empty').hidden = visible > 0;
  }
  for (const button of groups) button.onclick = () => {
    group = button.dataset.filter;
    activate(groups, button);
    filter();
  };
  search.oninput = filter;
  q('#empty button').onclick = () => { search.value = ''; groups[0].click(); search.focus(); };
}

const browsers = all('[data-browser]');
for (const button of browsers) button.onclick = () => {
  const browser = button.dataset.browser;
  activate(browsers, button);
  q('#browser').textContent = browser;
  q('#permission').textContent = browser === 'Firefox' ?
    'Open Add-ons and themes, select Extensions and check that Tampermonkey is enabled and can access your course site.' :
    `Open ${browser.toLowerCase()}://extensions and select Tampermonkey details. Turn on Allow User Scripts if shown and check site access for your course.`;
};
browsers[0]?.click();

// The three strokes shrink as the trailing point catches up with the mouse.
function addPointerEffects() {
  const enabled = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
  const strokes = document.createElement('div');
  strokes.className = 'pointer-strokes';
  strokes.setAttribute('aria-hidden', 'true');
  for (let i = 0; i < 3; i++) strokes.append(document.createElement('i'));
  document.body.append(strokes);
  let x, y, tailX, tailY, last, frame;
  function paint(now) {
    frame = 0;
    const dx = x - tailX, dy = y - tailY;
    const distance = Math.hypot(dx,dy);
    if (distance < 8) {
      tailX = x;
      tailY = y;
      strokes.style.opacity = '0';
      return;
    }
    const length = Math.min(1, (distance-8)/76);
    strokes.style.transform = `translate3d(${x}px,${y}px,0) rotate(${Math.atan2(dy,dx)}rad) translateX(-10px) scaleX(${length})`;
    strokes.style.opacity = String(Math.min(.78,length*1.4));
    const follow = 1 - Math.exp(-Math.max(0,now-last)/64);
    tailX += dx * follow;
    tailY += dy * follow;
    last = now;
    frame = requestAnimationFrame(paint);
  }
  function hide() {
    cancelAnimationFrame(frame);
    frame = 0;
    tailX = undefined;
    strokes.style.opacity = '0';
  }
  window.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse' || !enabled.matches || e.buttons) return;
    x = e.clientX;
    y = e.clientY;
    if (tailX === undefined) {
      tailX = x;
      tailY = y;
    } else if (!frame) {
      last = performance.now();
      frame = requestAnimationFrame(paint);
    }
  }, {passive:true});
  q('.demo iframe')?.addEventListener('pointerenter', hide);
  window.addEventListener('pointerdown', hide);
  window.addEventListener('scroll', hide, {passive:true});
  document.documentElement.addEventListener('pointerleave', hide);
  window.addEventListener('blur', hide);
  enabled.addEventListener('change', hide);
}
addPointerEffects();
