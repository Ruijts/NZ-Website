// Het weinige JavaScript dat elke pagina nodig heeft:
// open/gesloten tonen, het mobiele menu, de melding sluiten, de fotostrook
// schuiven, video's afspelen en de reserveerwidget van Tebi laden.

import { exceptions, hours, hoursNote, site } from '../data/site';
import { dateInThisWeek, formatHours, getStatus, hoursOn, nowInNL } from '../lib/hours';

// ---- open of gesloten -------------------------------------------------------
function showStatus(): void {
  const now = nowInNL();
  const status = getStatus(hours, now, exceptions);

  document.querySelectorAll<HTMLElement>('[data-status]').forEach((el) => {
    el.textContent = el.dataset.status === 'long' ? status.long : status.short;
  });
  document.querySelectorAll<HTMLElement>('[data-dot]').forEach((el) => {
    el.classList.toggle('is-open', status.open);
  });
  document.querySelectorAll<HTMLElement>('[data-today-hours]').forEach((el) => {
    el.textContent = formatHours(hoursOn(hours, exceptions, now.date, now.day));
  });
  document.querySelectorAll<HTMLElement>('[data-day]').forEach((row) => {
    const today = Number(row.dataset.day) === now.day;
    row.classList.toggle('is-today', today);
    const tag = row.querySelector<HTMLElement>('.hours__today');
    if (tag) tag.hidden = !today;
    // De lijst toont de week van vandaag: een afwijkende dag krijgt zijn eigen tijden.
    const day = Number(row.dataset.day);
    const times = row.querySelector('dd');
    if (times) times.textContent = formatHours(hoursOn(hours, exceptions, dateInThisWeek(now, day), day));
  });
  document.querySelectorAll<HTMLElement>('[data-hours-note]').forEach((el) => {
    el.hidden = !hoursNote || now.date > hoursNote.until;
  });
}

showStatus();
setInterval(showStatus, 60_000);

// ---- mobiel menu ------------------------------------------------------------
// Een laag over de hele pagina. Zolang hij open is, scrolt de pagina eronder niet
// (zie `html:has(.menu[open])` in global.css) en blijft de focus in het menu.
const toggle = document.querySelector<HTMLButtonElement>('[data-nav-toggle]');
const panel = document.querySelector<HTMLDialogElement>('[data-nav-panel]');
if (toggle && panel && typeof panel.showModal === 'function') {
  toggle.addEventListener('click', () => {
    panel.showModal();
    toggle.setAttribute('aria-expanded', 'true');
  });
  panel.querySelector('[data-nav-close]')?.addEventListener('click', () => panel.close());
  // Na een keuze gaat het menu dicht: ook bij "Reserveer een tafel", waar de
  // reserveerwidget anders achter het menu zou openen.
  panel.querySelectorAll('a').forEach((item) => item.addEventListener('click', () => panel.close()));
  panel.addEventListener('close', () => toggle.setAttribute('aria-expanded', 'false'));
  // wordt het scherm breed genoeg voor de gewone menubalk, dan is het menu niet meer nodig
  window.matchMedia('(min-width: 901px)').addEventListener('change', (event) => {
    if (event.matches && panel.open) panel.close();
  });
}

// ---- melding sluiten --------------------------------------------------------
document.querySelector('[data-notice-close]')?.addEventListener('click', () => {
  document.documentElement.classList.add('melding-dicht');
  try {
    sessionStorage.setItem('nz-melding', 'dicht');
  } catch {
    // Opslag kan geblokkeerd zijn; dan komt de melding bij de volgende pagina terug.
  }
});

// ---- fotostrook op de homepage ---------------------------------------------
const strip = document.querySelector<HTMLElement>('[data-strip]');
document.querySelectorAll<HTMLButtonElement>('[data-strip-move]').forEach((button) => {
  button.addEventListener('click', () => {
    strip?.scrollBy({ left: Number(button.dataset.stripMove) * Math.round(strip.clientWidth * 0.7), behavior: 'smooth' });
  });
});

// ---- video's -----------------------------------------------------------------
// Video's spelen zonder geluid en worden pas opgehaald als ze bijna in beeld
// zijn. Wie bewegend beeld heeft uitgezet of data wil besparen, ziet de foto.
const videos = document.querySelectorAll<HTMLVideoElement>('video[data-video]');
const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;
const lessMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (videos.length > 0 && !saveData && !lessMotion && 'IntersectionObserver' in window) {
  const stopped = new WeakSet<HTMLVideoElement>(); // door de bezoeker zelf gepauzeerd

  const inView = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const video = entry.target as HTMLVideoElement;
        if (!entry.isIntersecting) {
          video.pause();
          continue;
        }
        if (!video.src && video.dataset.video) {
          // telefoons krijgen de kleinere versie, als die er is
          const small = window.matchMedia('(max-width: 700px)').matches ? video.dataset.videoSmall : undefined;
          video.src = small ?? video.dataset.video;
        }
        if (!stopped.has(video)) video.play().catch(() => undefined);
      }
    },
    // ruim voordat de video in beeld komt: dan is hij al geladen en speelt hij al als je erlangs scrolt
    { rootMargin: '600px 0px' },
  );

  videos.forEach((video) => {
    video.muted = true;
    const button = video.parentElement?.querySelector<HTMLButtonElement>('[data-video-toggle]');

    video.addEventListener(
      'playing',
      () => {
        video.classList.add('is-playing');
        if (button) button.hidden = false;
      },
      { once: true },
    );

    button?.addEventListener('click', () => {
      const pause = !video.paused;
      if (pause) {
        stopped.add(video);
        video.pause();
      } else {
        stopped.delete(video);
        video.play().catch(() => undefined);
      }
      button.classList.toggle('is-paused', pause);
      button.setAttribute('aria-label', pause ? 'Video afspelen' : 'Video pauzeren');
    });

    inView.observe(video);
  });
}

// ---- reserveren via Tebi ----------------------------------------------------
// Het script van Tebi wordt meteen geladen, zodat de zwevende reserveerbalk er
// direct staat als iemand op de site komt. Het laadt naast de pagina (async) en
// houdt de opbouw van de pagina zelf niet tegen.
let widget: Promise<void> | undefined;

function loadWidget(): Promise<void> {
  widget ??= new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.id = 'tebi';
    script.src = site.reservations.widgetSrc;
    script.dataset.widgetToken = site.reservations.widgetToken;
    script.dataset.noMinify = '1';
    script.addEventListener('load', () => resolve());
    script.addEventListener('error', () => reject(new Error('Tebi-widget niet geladen')));
    document.head.append(script);
  });
  return widget;
}

// Tebi zet zijn widget in iframes zonder titel. Voor schermlezers krijgen ze er hier een,
// ook de vensters die later bij het reserveren opengaan.
function nameWidgetFrames(): void {
  document.querySelectorAll<HTMLIFrameElement>('iframe[src*="tebi.co"]:not([title])').forEach((frame) => {
    frame.title = `Reserveren bij ${site.name}`;
  });
}
new MutationObserver(nameWidgetFrames).observe(document.body, { childList: true, subtree: true });

// Klikt iemand op een reserveerknop terwijl de widget nog laadt, dan wordt de
// klik herhaald zodra hij er is. Kan de widget niet laden (bijvoorbeeld door
// een advertentieblokker), dan opent de losse reserveerpagina van Tebi.
let widgetReady = false;
loadWidget()
  .then(() => setTimeout(() => (widgetReady = true), 120))
  .catch(() => undefined);
document.querySelectorAll<HTMLAnchorElement>('[data-reserve]').forEach((link) => {
  link.addEventListener('click', (event) => {
    if (widgetReady) return;
    event.preventDefault();
    loadWidget()
      .then(() => {
        widgetReady = true;
        setTimeout(() => link.click(), 120);
      })
      .catch(() => {
        location.href = site.reservations.fallbackUrl;
      });
  });
});
