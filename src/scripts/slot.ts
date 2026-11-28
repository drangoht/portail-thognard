// Le sous-domaine du titre défile entre les sites, et prend celui de la ligne survolée ou sélectionnée au clavier.
// Sans JavaScript, le titre affiche simplement le premier site.

const CYCLE_MS = 3200;
const LEAVE_MS = 220;

export function startSlot(): void {
  const slot = document.querySelector<HTMLElement>('[data-slot]');
  const text = document.querySelector<HTMLElement>('[data-slot-text]');
  const list = document.querySelector<HTMLElement>('[data-sites]');
  if (!slot || !text || !list) return;

  const rows = Array.from(list.querySelectorAll<HTMLElement>('[data-subdomain]'));
  const names = rows.map((row) => row.dataset.subdomain ?? '');
  if (names.length === 0) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let index = 0;
  let pinned = false;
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

  const show = (next: number) => {
    if (next === index && text.textContent === names[next]) return;
    index = next;
    const name = names[next];
    rows.forEach((row, i) => row.classList.toggle('is-current', i === next));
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
    if (reduceMotion.matches || pinned) return;
    timer = window.setInterval(() => show((index + 1) % names.length), CYCLE_MS);
  };

  const pin = (row: HTMLElement) => {
    pinned = true;
    window.clearInterval(timer);
    show(rows.indexOf(row));
  };
  const release = () => {
    pinned = false;
    schedule();
  };

  rows.forEach((row) => {
    row.addEventListener('pointerenter', () => pin(row));
    row.addEventListener('pointerleave', release);
    row.addEventListener('focusin', () => pin(row));
    row.addEventListener('focusout', release);
  });

  // Onglet masqué : inutile de faire défiler.
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) window.clearInterval(timer);
    else schedule();
  });
  reduceMotion.addEventListener('change', schedule);
  // La police chargée change les largeurs : on recale la fente.
  document.fonts?.ready.then(() => {
    if (slot.style.width) slot.style.width = `${widthOf(names[index])}px`;
  });

  rows[0]?.classList.add('is-current');
  schedule();
}
