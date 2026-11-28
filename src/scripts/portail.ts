// Ce qui bouge sur la page :
// - le sous-domaine du titre défile entre les sites ; l'accroche, la pile de captures et la teinte le suivent ;
// - survoler ou sélectionner un raccourci affiche ce site-là ;
// - plus bas, la teinte de la page prend celle de la vitrine qu'on est en train de lire.
// Sans JavaScript : le premier site au titre, la pile dans l'ordre, la teinte du premier site.

const CYCLE_MS = 3400;
const LEAVE_MS = 220;

export function demarrer(): void {
  const root = document.documentElement;
  const slot = document.querySelector<HTMLElement>('[data-slot]');
  const text = document.querySelector<HTMLElement>('[data-slot-text]');
  const hero = document.querySelector<HTMLElement>('[data-hero]');
  const cartes = Array.from(document.querySelectorAll<HTMLElement>('[data-pile] > *'));
  const pilotes = Array.from(document.querySelectorAll<HTMLElement>('[data-pilote]'));
  const accroches = Array.from(document.querySelectorAll<HTMLElement>('[data-accroches] > *'));
  const vitrines = Array.from(document.querySelectorAll<HTMLElement>('[data-vitrine]'));
  if (!slot || !text || !hero || pilotes.length === 0) return;

  const names = pilotes.map((p) => p.dataset.site ?? '');
  const hues = pilotes.map((p) => getComputedStyle(p).getPropertyValue('--site-hue').trim());
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  let index = 0;
  let pinned = false;
  let heroVisible = true;
  let timer: number | undefined;
  let pending: number | undefined;

  // Mesure la largeur d'un nom avec la police du titre, pour que la fente s'élargisse ou se resserre en douceur.
  const ruler = text.cloneNode() as HTMLElement;
  ruler.removeAttribute('data-slot-text');
  ruler.classList.add('slot__ruler');
  slot.append(ruler);
  const widthOf = (name: string) => {
    ruler.textContent = name;
    return ruler.getBoundingClientRect().width;
  };

  const setHue = (hue: string) => {
    if (hue) root.style.setProperty('--hue', hue);
  };

  const placerPile = () => {
    cartes.forEach((carte, i) => {
      const pos = (i - index + cartes.length) % cartes.length;
      carte.style.setProperty('--pos', String(pos));
      carte.classList.toggle('is-front', pos === 0);
    });
  };

  const show = (next: number) => {
    if (next === index && text.textContent === names[next]) return;
    index = next;
    const name = names[next];
    pilotes.forEach((p, i) => p.classList.toggle('is-current', i === next));
    accroches.forEach((a, i) => a.classList.toggle('is-current', i === next));
    placerPile();
    if (heroVisible) setHue(hues[next]);
    window.clearTimeout(pending);

    if (reduceMotion.matches) {
      text.textContent = name;
      slot.style.width = '';
      return;
    }
    slot.style.width = `${slot.getBoundingClientRect().width}px`;
    text.classList.remove('is-entering');
    text.classList.add('is-leaving');
    pending = window.setTimeout(() => {
      text.textContent = name;
      slot.style.width = `${widthOf(name)}px`;
      text.classList.remove('is-leaving');
      text.classList.add('is-entering');
    }, LEAVE_MS);
  };

  const schedule = () => {
    window.clearInterval(timer);
    if (reduceMotion.matches || pinned || !heroVisible || document.hidden) return;
    timer = window.setInterval(() => show((index + 1) % names.length), CYCLE_MS);
  };

  pilotes.forEach((pilote, i) => {
    const pin = () => {
      pinned = true;
      window.clearInterval(timer);
      show(i);
    };
    const release = () => {
      pinned = false;
      schedule();
    };
    pilote.addEventListener('pointerenter', pin);
    pilote.addEventListener('pointerleave', release);
    pilote.addEventListener('focusin', pin);
    pilote.addEventListener('focusout', release);
  });

  // Le titre ne défile que tant qu'il est visible ; plus bas, c'est la vitrine lue (celle qui traverse le milieu de
  // l'écran) qui donne la teinte. On la retient, car elle peut y entrer avant que le titre ne sorte.
  let vitrineLue: Element | null = null;
  const hueOf = (el: Element) => getComputedStyle(el).getPropertyValue('--site-hue').trim();

  new IntersectionObserver(([entry]) => {
    heroVisible = entry.isIntersecting;
    if (heroVisible) setHue(hues[index]);
    else if (vitrineLue) setHue(hueOf(vitrineLue));
    schedule();
  }, { threshold: 0.25 }).observe(hero);

  const lecture = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) vitrineLue = entry.target;
        else if (vitrineLue === entry.target) vitrineLue = null;
      }
      if (!heroVisible && vitrineLue) setHue(hueOf(vitrineLue));
    },
    { rootMargin: '-45% 0px -45% 0px' },
  );
  vitrines.forEach((v) => lecture.observe(v));

  document.addEventListener('visibilitychange', schedule);
  reduceMotion.addEventListener('change', schedule);
  document.fonts?.ready.then(() => {
    if (slot.style.width) slot.style.width = `${widthOf(names[index])}px`;
  });

  pilotes[0]?.classList.add('is-current');
  placerPile();
  schedule();
}
