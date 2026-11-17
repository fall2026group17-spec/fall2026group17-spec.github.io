const intro = document.querySelector('.intro');
const stage = document.querySelector('.stage');
const header = document.querySelector('.bar');
const letters = [...document.querySelectorAll('.opening i')];
const links = [...document.querySelectorAll('nav a')];
const chapterTargets = new Set(links.map(link => link.hash));
const chapters = [...document.querySelectorAll('.chapters [id]')]
  .filter(chapter => chapterTargets.has(`#${chapter.id}`));
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const offsets = [[-22, -14], [-13, 18], [-7, -22], [2, 21], [9, -19], [16, 17], [24, -12]];
let frame;

function render() {
  frame = undefined;
  const headerHeight = header.offsetHeight;
  const distance = headerHeight - intro.getBoundingClientRect().top;
  const progress = Math.min(1, Math.max(0, distance / (stage.offsetHeight * .62)));

  if (!motion.matches) {
    stage.style.setProperty('--title-opacity', 1 - progress ** 2);
    letters.forEach((letter, index) => {
      const [x, y] = offsets[index];
      letter.style.setProperty('--x', `${x * progress}vw`);
      letter.style.setProperty('--y', `${y * progress}vh`);
      letter.style.setProperty('--rotation', `${x * progress * .8}deg`);
    });
  }

  const active = chapters.findLast(section => section.getBoundingClientRect().top <= headerHeight + 40);
  links.forEach(link => {
    if (active && link.hash === `#${active.id}`) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}

function scheduleRender() {
  frame ??= requestAnimationFrame(render);
}

addEventListener('scroll', scheduleRender, { passive: true });
addEventListener('resize', scheduleRender);
motion.addEventListener('change', scheduleRender);
render();
