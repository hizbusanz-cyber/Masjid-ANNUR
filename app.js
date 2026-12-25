const byId = (id) => document.getElementById(id);

const icons = {
  parking: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 17.5v-6l2-4h10l2 4v6"/><path d="M5 12h14M7.5 17.5h9M7.5 20v-2.5M16.5 20v-2.5M8 14.5h2M14 14.5h2"/></svg>',
  water: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5s5.5 6.2 5.5 10.1a5.5 5.5 0 0 1-11 0C6.5 9.7 12 3.5 12 3.5Z"/><path d="M9.5 14a2.5 2.5 0 0 0 2.5 2.5"/></svg>',
  wifi: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 9a13.1 13.1 0 0 1 17 0M6.8 12.4a8 8 0 0 1 10.4 0M10 15.7a3.1 3.1 0 0 1 4 0M12 19.2h.01"/></svg>',
  charging: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="4.5" width="12" height="15" rx="1.8"/><path d="M10 2.8v1.7M14 2.8v1.7M13.2 7.5 9.8 12h2.7l-1.1 4.3 3.5-5h-2.6l.9-3.8Z"/></svg>',
  rest: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 18.5v-9M4 14h16v4.5M6 14V9.5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2V14M18 14v-2.5a2 2 0 0 0-2-2h-2"/><path d="M4 18.5v2M20 18.5v2"/></svg>'
};

function mapsUrls(content) {
  const destinationText = content.coordinates
    ? `${content.coordinates.lat},${content.coordinates.lng}`
    : content.mapQuery;
  const destination = encodeURIComponent(destinationText);
  return {
    directions: `https://www.google.com/maps/dir/?api=1&destination=${destination}`,
    embed: `https://maps.google.com/maps?q=${destination}&z=16&output=embed`
  };
}

function renderFacilities(facilities) {
  const list = byId('facility-list');
  const state = byId('facilities-state');
  list.replaceChildren();

  if (!Array.isArray(facilities) || facilities.length === 0) {
    state.textContent = 'Daftar fasilitas belum tersedia.';
    state.hidden = false;
    list.hidden = true;
    return;
  }

  for (const facility of facilities) {
    const item = document.createElement('li');
    item.className = 'facility-item';

    const icon = document.createElement('span');
    icon.className = 'facility-icon';
    icon.setAttribute('aria-hidden', 'true');
    icon.innerHTML = icons[facility.icon] ?? icons.rest;

    const label = document.createElement('span');
    label.textContent = facility.label;
    item.append(icon, label);
    list.append(item);
  }

  list.hidden = false;
  state.hidden = true;
}

function renderPhotos(photos) {
  const gallery = byId('gallery-grid');
  const state = byId('gallery-state');
  gallery.replaceChildren();

  if (!Array.isArray(photos) || photos.length === 0) {
    state.textContent = 'Foto galeri belum tersedia.';
    state.hidden = false;
    gallery.hidden = true;
    return;
  }

  for (const photo of photos) {
    const figure = document.createElement('figure');
    figure.className = 'gallery-item';
    figure.dataset.category = photo.category ?? 'masjid';

    const image = document.createElement('img');
    image.src = photo.src;
    image.alt = photo.alt;
    image.width = photo.width;
    image.height = photo.height;
    image.loading = 'lazy';
    image.decoding = 'async';

    const caption = document.createElement('figcaption');
    caption.textContent = photo.caption;
    figure.append(image, caption);
    gallery.append(figure);
  }

  gallery.hidden = false;
  state.hidden = true;
  setupGalleryFilters();
}

function renderContacts(contacts) {
  const list = byId('contact-list');
  list.replaceChildren();

  for (const contact of contacts) {
    const item = document.createElement('li');
    const name = document.createElement('strong');
    const phone = document.createElement('a');

    name.textContent = contact.name;
    phone.href = `tel:${contact.phone}`;
    phone.textContent = contact.phone;
    item.append(name, phone);
    list.append(item);
  }
}

const sermonLabels = {
  kliwon: "Jum'at Kliwon",
  wage: "Jum'at Wage",
  legi: "Jum'at Legi",
  pahing: "Jum'at Pahing",
  pon: "Jum'at Pon"
};

function renderSermons(sermons) {
  const list = byId('sermon-list');
  const state = byId('sermon-state');
  list.replaceChildren();

  if (!Array.isArray(sermons) || sermons.length === 0) {
    state.textContent = 'Jadwal khutbah belum tersedia.';
    state.hidden = false;
    list.hidden = true;
    return;
  }

  for (const sermon of sermons) {
    const item = document.createElement('li');
    const pasaran = document.createElement('strong');
    const speaker = document.createElement('span');

    pasaran.textContent = sermonLabels[sermon.pasaran] ?? sermon.pasaran;
    speaker.textContent = sermon.speaker;
    item.append(pasaran, speaker);
    list.append(item);
  }

  list.hidden = false;
  state.hidden = true;
}

function setupGalleryFilters() {
  const buttons = document.querySelectorAll('[data-gallery-filter]');
  const gallery = byId('gallery-grid');

  for (const button of buttons) {
    button.addEventListener('click', () => {
      const filter = button.dataset.galleryFilter;
      for (const control of buttons) {
        control.setAttribute('aria-pressed', String(control === button));
      }

      for (const item of gallery.querySelectorAll('.gallery-item')) {
        item.hidden = filter !== 'all' && item.dataset.category !== filter;
      }
    });
  }
}

async function loadSiteContent() {
  try {
    const response = await fetch('data/site-content.json', { cache: 'force-cache' });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const content = await response.json();
    const maps = mapsUrls(content);

    byId('hero-directions').href = maps.directions;
    byId('location-directions').href = maps.directions;
    byId('location-map').src = maps.embed;
    byId('site-address').textContent = content.address;
    renderContacts(content.contacts);
    renderSermons(content.sermons);

    renderFacilities(content.facilities);
    renderPhotos(content.photos);
  } catch {
    byId('facilities-state').textContent = 'Informasi fasilitas belum dapat dimuat. Muat ulang halaman untuk mencoba lagi.';
    byId('gallery-state').textContent = 'Foto belum dapat dimuat. Muat ulang halaman untuk mencoba lagi.';
  }
}

function jakartaDateKey(date) {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Jakarta',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).formatToParts(date);
  const values = Object.fromEntries(parts.map(({ type, value }) => [type, value]));
  return `${values.year}-${values.month}-${values.day}`;
}

function jakartaClock(date) {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Jakarta',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hourCycle: 'h23'
  }).formatToParts(date);
  const values = Object.fromEntries(parts.map(({ type, value }) => [type, value]));
  return {
    hour: Number(values.hour),
    minute: Number(values.minute),
    second: Number(values.second)
  };
}

function timeInMinutes(value) {
  const [hour, minute] = value.split(':').map(Number);
  return (hour * 60) + minute;
}

function renderNextPrayer(row) {
  const labels = [
    ['subuh', 'Subuh'],
    ['dzuhur', 'Dzuhur'],
    ['ashar', 'Ashar'],
    ['maghrib', 'Maghrib'],
    ['isya', 'Isya']
  ];
  const clock = jakartaClock(new Date());
  const currentMinutes = (clock.hour * 60) + clock.minute + (clock.second / 60);
  const next = labels.find(([key]) => timeInMinutes(row[key]) >= currentMinutes);

  if (!next) {
    byId('next-prayer-name').textContent = 'Jadwal selesai hari ini';
    byId('next-prayer-time').textContent = '--:--';
    return;
  }

  const [key, label] = next;
  byId('next-prayer-name').textContent = label;
  byId('next-prayer-time').textContent = row[key];
  byId('next-prayer-time').dateTime = row[key];
}

function renderUnavailableNextPrayer() {
  byId('next-prayer-name').textContent = 'Belum tersedia';
  byId('next-prayer-time').textContent = '--:--';
}

function renderSchedule(row, dateKey) {
  const labels = ['subuh', 'dzuhur', 'ashar', 'maghrib', 'isya'];
  for (const name of labels) {
    const time = byId(`time-${name}`);
    time.textContent = row[name];
    time.dateTime = row[name];
  }

  const date = new Date(`${dateKey}T12:00:00+07:00`);
  byId('prayer-date').textContent = new Intl.DateTimeFormat('id-ID', {
    timeZone: 'Asia/Jakarta',
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  }).format(date);

  const weekday = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Jakarta',
    weekday: 'short'
  }).format(date);
  byId('friday-note').hidden = weekday !== 'Fri';
  byId('prayer-times').hidden = false;
  byId('prayer-state').hidden = true;
  renderNextPrayer(row);
}

async function loadPrayerSchedule() {
  const dateKey = jakartaDateKey(new Date());
  const year = dateKey.slice(0, 4);

  try {
    const response = await fetch(`data/prayer-times-${year}.json`, { cache: 'force-cache' });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    const row = data.schedule?.[dateKey];

    if (!row) {
      byId('prayer-state').textContent = 'Jadwal untuk tanggal ini belum tersedia. Tanyakan jadwal kepada takmir.';
      renderUnavailableNextPrayer();
      return;
    }

    renderSchedule(row, dateKey);
  } catch {
    byId('prayer-state').textContent = 'Jadwal belum dapat dimuat. Muat ulang halaman untuk mencoba lagi.';
    renderUnavailableNextPrayer();
  }
}

function setupNavigation() {
  const button = document.querySelector('.menu-toggle');
  const nav = byId('site-nav');
  const label = button.querySelector('.menu-label');

  const closeMenu = (restoreFocus = false) => {
    button.setAttribute('aria-expanded', 'false');
    label.textContent = 'Menu';
    nav.hidden = narrow.matches;
    if (restoreFocus) window.setTimeout(() => button.focus({ preventScroll: true }), 0);
  };

  const narrow = window.matchMedia('(max-width: 680px)');
  const updateForViewport = () => {
    if (narrow.matches) {
      nav.hidden = button.getAttribute('aria-expanded') !== 'true';
    } else {
      closeMenu();
    }
  };

  button.addEventListener('click', () => {
    const isOpen = button.getAttribute('aria-expanded') === 'true';
    button.setAttribute('aria-expanded', String(!isOpen));
    label.textContent = isOpen ? 'Menu' : 'Tutup menu';
    nav.hidden = isOpen;
  });

  nav.addEventListener('click', (event) => {
    const link = event.target instanceof Element ? event.target.closest('a[href^="#"]') : null;
    if (link && narrow.matches) closeMenu(true);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && button.getAttribute('aria-expanded') === 'true') {
      closeMenu();
      button.focus();
    }
  });

  narrow.addEventListener('change', updateForViewport);
  updateForViewport();
}

setupNavigation();
loadSiteContent();
loadPrayerSchedule();
