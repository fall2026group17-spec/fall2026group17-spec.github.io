const splitToggle = document.querySelector('.split-toggle');
const assignmentPanes = document.querySelector('.assignment-panes');
const stage = document.querySelector('.stage');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const divider = document.querySelector('.pane-divider input');
const dividerHandle = divider.parentElement;
const fileIndex = document.querySelector('.file-index');
const ratio = document.querySelector('.pane-ratio');
const reset = document.querySelector('.reset-panes');

function updateWidths() {
  assignmentPanes.style.setProperty('--first-pane', divider.value + '%');
  divider.setAttribute('aria-valuetext', divider.value + '% for A1');
  ratio.textContent = divider.value + ' / ' + (100 - Number(divider.value));
}

function resetWidths() {
  divider.value = '50';
  updateWidths();
}

divider.addEventListener('input', updateWidths);
dividerHandle.addEventListener('dblclick', resetWidths);
reset.addEventListener('click', resetWidths);
updateWidths();

dividerHandle.addEventListener('pointerdown', event => {
  if (event.button !== 0) return;
  divider.focus({ preventScroll: true });
  dividerHandle.setPointerCapture(event.pointerId);
});
dividerHandle.addEventListener('pointermove', event => {
  if (!dividerHandle.hasPointerCapture(event.pointerId)) return;
  const bounds = assignmentPanes.getBoundingClientRect();
  const width = Math.round((event.clientX - bounds.left - 6) / bounds.width * 100);
  divider.value = Math.max(Number(divider.min), Math.min(Number(divider.max), width));
  divider.dispatchEvent(new Event('input'));
});

document.querySelectorAll('#files .assignment-pane .files a').forEach(link => {
  function setIndexColor() {
    fileIndex.classList.toggle('is-a2', link.closest('.assignment-pane').getAttribute('aria-labelledby') === 'pane-a2');
    fileIndex.classList.toggle('is-a3', link.closest('.assignment-pane').getAttribute('aria-labelledby') === 'a3');
  }
  link.addEventListener('pointerenter', setIndexColor);
  link.addEventListener('focus', setIndexColor);
});

addEventListener('scroll', () => {
  stage.style.setProperty('--orbit', motion.matches ? '0deg' : `${Math.min(scrollY / 16, 32)}deg`);
}, { passive: true });

splitToggle.hidden = false;
splitToggle.addEventListener('click', () => {
  const isSplit = assignmentPanes.classList.toggle('is-split');
  splitToggle.setAttribute('aria-pressed', String(isSplit));
  ratio.hidden = !isSplit;
  reset.hidden = !isSplit;
  splitToggle.textContent = isSplit ? 'Stacked view' : 'Split view';
});
