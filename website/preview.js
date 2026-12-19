import { mountEdgyx, renderEdgyxToast } from './edgyx-panel.js?v=7';

// Only the panel UI runs here. Demo settings live for this page view.
const menu = document.getElementById('nexusmenu');
const frame = window.frameElement;
const tabs = menu.querySelectorAll('.tab-button');
const theme = menu.querySelector('#menuTheme');
const collapse = menu.querySelector('#collapseButton');
const header = menu.querySelector('.menu-header');
const toggleMode = menu.querySelector('.theme-toggle');

for (const tab of tabs) {
  tab.addEventListener('click', () => {
    for (const page of menu.querySelectorAll('.tab-content')) {
      page.hidden = page.id !== tab.dataset.tab;
      page.style.display = page.hidden ? 'none' : 'block';
    }
    for (const other of tabs) {
      other.classList.toggle('active', tab === other);
      other.setAttribute('aria-pressed', String(tab === other));
    }
  });
}
tabs[0].click();
theme.onchange = () => {
  const dark = document.body.classList.contains('dark-mode');
  document.body.className = (dark ? 'dark-mode ' : '') + theme.value.toLowerCase() + '-theme';
};
collapse.onclick = () => menu.classList.toggle('collapsed');
toggleMode.onclick = () => document.body.classList.toggle('dark-mode');
function makeButton(element, role = 'button') {
  element.setAttribute('role', role);
  element.tabIndex = 0;
  element.onkeydown = e => {
    if (e.target === element && ['Enter', ' '].includes(e.key)) {
      e.preventDefault();
      element.click();
    }
  };
}
makeButton(toggleMode);
const sample = ['autoAdvanceFeature', 'autoNotesFeature', 'autoInstructionFeature', 'videoControlsFeature'];
for (const row of menu.querySelectorAll('.feature')) {
  const content = row.querySelector('.feature-content');
  const name = content.textContent.trim();
  const settings = content.querySelector('.settings');
  const options = row.querySelector('.feature-options');
  const enabled = sample.includes(row.id);
  row.classList.toggle('on', enabled);
  if (row.dataset.unavailable !== 'true') makeButton(content, 'switch');
  content.setAttribute('aria-label', name);
  content.setAttribute('aria-checked', String(enabled));
  content.onclick = () => {
    if (row.dataset.unavailable === 'true') return;
    const on = row.classList.toggle('on');
    content.setAttribute('aria-checked', String(on));
    renderEdgyxToast(document.querySelector('.nexustoast'), name + (on ? ' enabled' : ' disabled'), 1500, on ? 'success' : 'default');
  };
  if (settings && options) {
    makeButton(settings);
    settings.setAttribute('aria-label', name + ' settings');
    settings.setAttribute('aria-expanded', 'false');
    settings.onclick = e => {
      e.stopPropagation();
      settings.setAttribute('aria-expanded', String(options.classList.toggle('visible')));
    };
  }
}
for (const button of menu.querySelectorAll('.delay-accordion-header')) {
  button.onclick = () => button.parentElement.classList.toggle('open');
}

mountEdgyx(menu, () => {}, frame);
if (frame) {
  const parent = frame.ownerDocument;
  const reset = menu.querySelector('.ex-grip').ondblclick;
  const positions = parent.querySelector('#panelPosition');
  const reposition = () => {
    reset();
    if (!positions || positions.value === 'original') return;
    const win = parent.defaultView;
    const right = positions.value === 'right';
    frame.classList.add('ex-floating');
    const remaining = parent.documentElement.clientWidth - frame.offsetWidth;
    frame.style.left = Math.max(0, right ? remaining - 12 : Math.min(12, remaining)) + 'px';
    frame.style.top = Math.max(0, (win.innerHeight - frame.offsetHeight) / 2) + 'px';
  };
  if (positions) positions.onchange = reposition;
  const returnHome = () => {
    if (positions) positions.value = 'original';
    reset();
  };
  header.ondblclick = e => { if (!e.target.closest('button')) returnHome(); };
  header.addEventListener('pointerup', () => {
    if (positions && frame.classList.contains('ex-moving')) positions.value = 'original';
  });
  parent.querySelector('#resetDemo')?.addEventListener('click', returnHome);
  parent.defaultView.addEventListener('resize', returnHome);
  // Restore the preview before a fixed iframe can overlap the next section.
  // Scrolling within the panel does not scroll its parent window.
  parent.defaultView.addEventListener('scroll', () => {
    if (frame.classList.contains('ex-floating')) returnHome();
  }, {passive:true});
  parent.addEventListener('keydown', e => { if (e.key === 'Escape') returnHome(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') returnHome(); });
  // A detached preview should never cover the pricing or installation links.
  const hero = frame.closest('.hero');
  if (hero && parent.defaultView.IntersectionObserver) new parent.defaultView.IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) returnHome();
  }).observe(hero);
  parent.addEventListener('edgyx-theme', e => {
    theme.value = e.detail;
    theme.dispatchEvent(new Event('change'));
  });
  frame.dataset.ready = 'true';
}
