'use strict';

/**
 * Модуль інтеграції звіту ЛР №7 у портал IC-43_appRECORD-AndronovDanilo-FIOT-2026.
 * Структура даних і CSS-класи узгоджені з index.html та js/script.js.
 *
 * Виконавець: Андронов Данило Юрійович, група ІС-43 (№1 у списку, Варіант №1).
 */

function escapeLab7Html(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function renderLab7CodeBlock(rawCode) {
  return `<div class="code-container"><pre>${escapeLab7Html(rawCode)}</pre></div>`;
}

function renderLab7Screenshot(filename, caption) {
  return `<figure style="background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 8px; padding: 12px; text-align: center; margin: 16px 0;">
    <img src="images/lab7/${escapeLab7Html(filename)}" alt="${escapeLab7Html(caption)}" style="max-width: 100%; height: auto; border: 1px solid #cbd5e1; border-radius: 4px;">
    <figcaption style="font-size: 12px; color: #64748b; margin-top: 8px; font-weight: 600;">${escapeLab7Html(caption)}</figcaption>
</figure>`;
}

const LAB7_LINKS = [
  {
    group: '1. Власний WEB-застосунок («MandryStay» — пагінація каталогу та кошик у localStorage)',
    repoLabel: 'Репозиторій на GitHub',
    repoUrl: 'https://github.com/AndronovDanilo/IC-43_appWEB-AndronovDanilo-FIOT-2026',
    liveLabel: 'Жива сторінка (GitHub Pages)',
    liveUrl: 'https://andronovdanilo.github.io/IC-43_appWEB-AndronovDanilo-FIOT-2026/#rooms-catalog',
  },
  {
    group: '2. Звітний HTML-документ (appRECORD)',
    repoLabel: 'Репозиторій на GitHub',
    repoUrl: 'https://github.com/AndronovDanilo/IC-43_appRECORD-AndronovDanilo-FIOT-2026',
    liveLabel: 'Жива сторінка (GitHub Pages)',
    liveUrl: 'https://andronovdanilo.github.io/IC-43_appRECORD-AndronovDanilo-FIOT-2026/',
  },
  {
    group: '3. WEB-застосунок із практичними завданнями ЛР №7 (LR_IC-43_Andronov)',
    repoLabel: 'Репозиторій на GitHub',
    repoUrl: 'https://github.com/AndronovDanilo/LR_IC-43_Andronov',
    liveLabel: 'Навігаційна сторінка ЛР №7 (GitHub Pages)',
    liveUrl: 'https://andronovdanilo.github.io/LR_IC-43_Andronov/lab7.html',
  },
];

const CODE_CATALOG_CART_JS = `const ITEMS_PER_PAGE = 3;
const CART_STORAGE_KEY = 'mandrystay-cart';
const MAX_QUANTITY = 30;

function clampInt(value, min, max, fallback) {
  const num = Number(value);
  if (!Number.isFinite(num)) return fallback;
  return Math.min(Math.max(Math.trunc(num), min), max);
}

function findCatalogItem(itemId, catalog = []) {
  if (!itemId) return null;
  return Array.isArray(catalog)
    ? catalog.find((entry) => entry.id === itemId) || null
    : catalog[itemId] || null;
}

function paginateItems(items, page = 1, perPage = ITEMS_PER_PAGE) {
  const list = Array.isArray(items) ? items : [];
  const safePerPage = Math.max(1, Math.trunc(Number(perPage) || ITEMS_PER_PAGE));
  const totalItems = list.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / safePerPage));
  const currentPage = clampInt(page, 1, totalPages, 1);
  const startZero = (currentPage - 1) * safePerPage;
  const slice = list.slice(startZero, startZero + safePerPage);
  return {
    items: slice,
    currentPage,
    totalPages,
    totalItems,
    startIndex: totalItems === 0 ? 0 : startZero + 1,
    endIndex: startZero + slice.length,
  };
}

function loadCart(storage = localStorage, catalog = []) {
  if (!storage || typeof storage.getItem !== 'function') return [];
  let raw = null;
  try {
    raw = storage.getItem(CART_STORAGE_KEY);
  } catch (error) {
    console.warn('[MandryStay Cart] Помилка читання localStorage:', error);
    return [];
  }
  if (!raw) return [];

  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const normalized = [];
    for (const entry of parsed) {
      if (!entry || typeof entry !== 'object') continue;
      const catalogItem = findCatalogItem(entry.id, catalog);
      if (!catalogItem) continue;
      normalized.push({
        id: catalogItem.id,
        title: catalogItem.modalTitle || catalogItem.title,
        price: catalogItem.price,
        unitLabel: catalogItem.unitLabel,
        quantityNoun: catalogItem.quantityNoun,
        selectValue: catalogItem.selectValue,
        maxGuests: catalogItem.maxGuests,
        quantity: clampInt(entry.quantity, 1, MAX_QUANTITY, 1),
        guests: clampInt(entry.guests, 1, catalogItem.maxGuests, Math.min(2, catalogItem.maxGuests)),
      });
    }
    return normalized;
  } catch (error) {
    console.warn('[MandryStay Cart] Пошкоджений JSON у localStorage, відновлено порожній кошик:', error);
    return [];
  }
}

function calculateCartTotals(cartItems) {
  return cartItems.reduce(
    (acc, item) => {
      const qty = Math.max(0, Math.trunc(Number(item.quantity) || 0));
      const price = Math.max(0, Number(item.price) || 0);
      acc.positionsCount += 1;
      acc.totalUnits += qty;
      acc.totalAmount += qty * price;
      return acc;
    },
    { positionsCount: 0, totalUnits: 0, totalAmount: 0 }
  );
}`;

const CODE_GALLERY_HTML = `<!-- lab7-gallery.html -->
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/basiclightbox@5.0.4/dist/basicLightbox.min.css">
<link rel="stylesheet" href="css/style.css">

<ul class="gallery"></ul>

<script src="https://cdn.jsdelivr.net/npm/basiclightbox@5.0.4/dist/basicLightbox.min.js"></script>
<script src="js/gallery.js"></script>`;

const CODE_GALLERY_JS = `// js/gallery.js
const images = [
  {
    preview: 'images/gallery/item-01-preview.svg',
    original: 'images/gallery/item-01-original.svg',
    description: 'Буковель — автентичне карпатське шале серед смерек',
  },
  // ... ще 8 локацій та номерів «MandryStay»
];

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function buildGalleryMarkup(items = images) {
  return items
    .map(
      ({ preview, original, description }) => \`
      <li class="gallery-item">
        <a class="gallery-link" href="\${escapeHtml(original)}">
          <img
            class="gallery-image"
            src="\${escapeHtml(preview)}"
            data-source="\${escapeHtml(original)}"
            alt="\${escapeHtml(description)}"
          />
        </a>
      </li>\`
    )
    .join('');
}

function initGallery(doc = document, lightboxApi = window.basicLightbox) {
  const galleryEl = doc.querySelector('ul.gallery');
  if (!galleryEl) return false;

  galleryEl.innerHTML = buildGalleryMarkup(images);
  let activeInstance = null;

  function handleEscapeKey(event) {
    if (event.key === 'Escape' && activeInstance) {
      activeInstance.close();
    }
  }

  galleryEl.addEventListener('click', (event) => {
    const linkEl = event.target.closest('a.gallery-link');
    if (!linkEl || !galleryEl.contains(linkEl)) return;

    event.preventDefault();
    const imgEl = linkEl.querySelector('img.gallery-image');
    if (!imgEl) return;

    const largeImageUrl = imgEl.dataset.source;
    const description = imgEl.getAttribute('alt') || '';
    console.log(largeImageUrl);

    activeInstance = lightboxApi.create(
      \`<figure class="gallery-modal-figure">
        <img class="gallery-modal-img" src="\${escapeHtml(largeImageUrl)}" alt="\${escapeHtml(description)}" width="1112" height="640" />
        <figcaption class="gallery-modal-caption">\${escapeHtml(description)}</figcaption>
      </figure>\`,
      {
        onShow: () => doc.addEventListener('keydown', handleEscapeKey),
        onClose: () => {
          doc.removeEventListener('keydown', handleEscapeKey);
          activeInstance = null;
        },
      }
    );
    activeInstance.show();
  });
  return true;
}`;

const CODE_FORM_HTML = `<!-- 2-form.html -->
<form class="feedback-form" autocomplete="off" novalidate>
  <label>
    Email
    <input type="email" name="email" autofocus />
  </label>
  <label>
    Message
    <textarea name="message" rows="8"></textarea>
  </label>
  <button type="submit">Submit</button>
</form>`;

const CODE_FORM_JS = `// js/2-form.js
const FEEDBACK_STORAGE_KEY = 'feedback-form-state';

const formData = {
  email: '',
  message: '',
};

function restoreFeedbackForm(formEl, storage = localStorage) {
  const savedRaw = storage.getItem(FEEDBACK_STORAGE_KEY);
  if (!savedRaw) return false;
  try {
    const parsed = JSON.parse(savedRaw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return false;
    formData.email = typeof parsed.email === 'string' ? parsed.email.trim() : '';
    formData.message = typeof parsed.message === 'string' ? parsed.message.trim() : '';
    formEl.elements.email.value = formData.email;
    formEl.elements.message.value = formData.message;
    return true;
  } catch (error) {
    return false;
  }
}

function initFeedbackForm(doc = document, storage = localStorage) {
  const formEl = doc.querySelector('form.feedback-form');
  if (!formEl) return false;

  restoreFeedbackForm(formEl, storage);

  formEl.addEventListener('input', (event) => {
    const target = event.target;
    if (!target || (target.name !== 'email' && target.name !== 'message')) return;
    formData[target.name] = target.value.trim();
    storage.setItem(FEEDBACK_STORAGE_KEY, JSON.stringify(formData));
  });

  formEl.addEventListener('submit', (event) => {
    event.preventDefault();
    formData.email = formEl.elements.email.value.trim();
    formData.message = formEl.elements.message.value.trim();

    if (formData.email === '' || formData.message === '') {
      alert('Fill please all fields');
      return;
    }

    console.log({ ...formData });
    storage.removeItem(FEEDBACK_STORAGE_KEY);
    formData.email = '';
    formData.message = '';
    formEl.reset();
  });

  return true;
}

document.addEventListener('DOMContentLoaded', () => initFeedbackForm());`;

const LAB7_SUBTABS = [
  {
    id: 'lab7-topic',
    pillLabel: 'Тема. Мета. Постановка задачі. Посилання',
    title: 'Лабораторна робота №7',
    html: `<h2>Лабораторна робота №7</h2>
<div class="info-card">
    <p><strong>Тема:</strong> WEB-СХОВИЩЕ. WEB STORAGE API. МОДУЛЬНІСТЬ КОДУ. СТВОРЕННЯ ГАЛЕРЕЇ ІЗ БІБЛІОТЕКОЮ BASICLIGHTBOX. ПАГІНАЦІЯ ТА КОШИК.</p>
    <p><strong>Мета:</strong> Закріпити роботу з об'єктом <code>localStorage</code> і серіалізацією JSON для збереження стану вебзастосунку між перезавантаженнями сторінки, а також реалізувати клієнтську пагінацію каталогу, кошик бронювання та інтерактивну галерею з модальним вікном <code>basicLightbox</code> на основі делегування подій.</p>
    <p><strong>Виконавець:</strong> Андронов Данило Юрійович, група <strong>ІС-43</strong> (№1 у списку, Варіант №1, платформа бронювання «MandryStay»).</p>
</div>

<h3>Постановка задачі:</h3>
<ol>
    <li>У власному вебзастосунку («MandryStay», <code>IC-43_appWEB-AndronovDanilo-FIOT-2026</code>) розширити каталог до 9 позицій (номери та туристичні тури), організувати пагінацію по 3 картки на сторінку і створити кошик бронювання зі збереженням стану в <code>localStorage["mandrystay-cart"]</code>.</li>
    <li>У репозиторії практичних завдань (<code>LR_IC-43_Andronov</code>) створити сторінку <code>lab7-gallery.html</code> і скрипт <code>js/gallery.js</code>: динамічно згенерувати розмітку 9 елементів у <code>ul.gallery</code>, налаштувати делегування кліку та підключити бібліотеку <code>basicLightbox</code> через CDN jsDelivr.</li>
    <li>Реалізувати форму зворотного зв'язку у <code>2-form.html</code> та <code>js/2-form.js</code> з об'єктом <code>formData = { email: "", message: "" }</code>, збереженням обрізаних значень у <code>localStorage["feedback-form-state"]</code> при події <code>input</code>, відновленням полів після перезавантаження, валідацією порожніх полів та повним очищенням сховища після сабміту.</li>
</ol>

<h3>Файли проєктів:</h3>
<ul>
    <li><strong><code>IC-43_appWEB-AndronovDanilo-FIOT-2026</code>:</strong> <code>index.html</code>, <code>js/catalog-cart.js</code>, <code>js/room-modal.js</code>, <code>css/style.css</code>, 6 нових SVG-ілюстрацій у <code>images/</code>.</li>
    <li><strong><code>LR_IC-43_Andronov</code>:</strong> <code>lab7.html</code>, <code>lab7-gallery.html</code>, <code>js/gallery.js</code>, <code>2-form.html</code>, <code>js/2-form.js</code>, <code>css/style.css</code>, зображення в <code>images/gallery/</code>, навігація в <code>index.html</code> та <code>lab6.html</code>.</li>
    <li><strong><code>IC-43_appRECORD-AndronovDanilo-FIOT-2026</code>:</strong> <code>index.html</code>, <code>js/lab7-record-data.js</code>, <code>js/script.js</code>, скріншоти в <code>images/lab7/</code>.</li>
</ul>

<h3>Макет інтерфейсу ЛР №7 (локальна специфікація для Figma):</h3>
<p>Для завдань у <code>LR_IC-43_Andronov</code> створено векторний макет <code>figma_project/lab7-mockup.svg</code> (локальна специфікація у форматі Figma, готова до імпорту в хмарний проєкт за потреби). Галерея має контейнер шириною <code>1128 px</code>, сітку 3×3 із проміжком <code>24 px</code>, картки <code>360×200 px</code> і модальне вікно <code>basicLightbox</code> <code>1112×640 px</code>. Форма зворотного зв'язку має ширину <code>408 px</code>, відступ <code>24 px</code>, рамку полів <code>#808080</code>, акцент фокуса <code>#4E75FF</code> і кнопку <code>Submit</code> висотою <code>40 px</code> (<code>#4E75FF</code>, hover <code>#6C8CFF</code>).</p>
${renderLab7Screenshot('figma-mockup.png', 'Рис. 7.0: Векторний макет галереї (3×3 + basicLightbox) і форми зворотного зв\'язку (408 px) для Figma')}

<h3>Місце розташування проєктів та живих сторінок:</h3>
<div class="links-card">
    <ul>
${LAB7_LINKS.map(
  (link) => `        <li>
            <strong>${escapeLab7Html(link.group)}:</strong><br>
            &bull; ${escapeLab7Html(link.repoLabel)}: <a href="${escapeLab7Html(link.repoUrl)}" target="_blank" rel="noopener noreferrer">${escapeLab7Html(link.repoUrl)}</a><br>
            &bull; ${escapeLab7Html(link.liveLabel)}: <a href="${escapeLab7Html(link.liveUrl)}" target="_blank" rel="noopener noreferrer">${escapeLab7Html(link.liveUrl)}</a>
        </li>`
).join('\n')}
    </ul>
</div>`,
  },
  {
    id: 'lab7-appweb',
    pillLabel: 'Кошик і пагінація (appWEB)',
    title: 'Пагінація каталогу та кошик у localStorage («MandryStay»)',
    html: `<h2>Пагінація каталогу та кошик бронювання у «MandryStay»</h2>
<div class="info-card">
    <p><strong>Задіяні файли:</strong> <code>IC-43_appWEB-AndronovDanilo-FIOT-2026/index.html</code>, <code>js/catalog-cart.js</code>, <code>js/room-modal.js</code>, <code>css/style.css</code>.</p>
    <p>Каталог розширено з 3 до 9 позицій (6 категорій житла й 3 авторські тури). Функція <code>paginateItems(items, page, 3)</code> обрізає поточну вибірку по 3 картки на сторінку й формує 3 сторінки. Стан кошика зберігається у <code>localStorage</code> під ключем <code>"mandrystay-cart"</code> як JSON-масив, а читання й запис обгорнуто у блоки <code>try...catch</code> на випадок пошкоджених даних.</p>
</div>

<h3>1. Модуль пагінації та кошика (<code>js/catalog-cart.js</code>):</h3>
${renderLab7CodeBlock(CODE_CATALOG_CART_JS)}

<h3>2. Пагінація каталогу на сторінці «MandryStay»:</h3>
<p>На другій сторінці каталогу відображаються позиції 4–6 (Сімейний дуплекс, Глемпінг-купол та Тур на Говерлу), а кнопка поточної сторінки підсвічується активним станом. Кнопка «До кошика» оновлює лічильник у шапці сайту без відкриття модального вікна деталей.</p>
${renderLab7Screenshot('appweb-pagination.png', 'Рис. 7.1: Друга сторінка пагінованого каталогу MandryStay (позиції 4–6 із 9, 3 картки на сторінці)')}

<h3>3. Інтерфейс кошика та збереження у <code>localStorage</code>:</h3>
<p>У прикладі до кошика додано номер «Стандарт» на 2 ночі (4 400 грн) та «Сімейний дуплекс» на 1 ніч (5 600 грн), що разом дає 10 000 грн за 3 одиниці бронювання. Кнопки зміни кількості ночей і гостей дозволяють коригувати замовлення, а кнопка «Перейти до бронювання» переносить склад кошика у форму заявки.</p>
${renderLab7Screenshot('appweb-cart.png', 'Рис. 7.2: Кошик бронювання із підрахунком суми (10 000 грн) та лічильниками ночей і гостей')}
${renderLab7Screenshot('appweb-localstorage.png', 'Рис. 7.3: Стан ключа mandrystay-cart у DevTools → Application → Local Storage')}
<p>Жива сторінка: <a href="https://andronovdanilo.github.io/IC-43_appWEB-AndronovDanilo-FIOT-2026/#rooms-catalog" target="_blank" rel="noopener noreferrer">https://andronovdanilo.github.io/IC-43_appWEB-AndronovDanilo-FIOT-2026/#rooms-catalog</a></p>`,
  },
  {
    id: 'lab7-gallery',
    pillLabel: 'Завдання №1 (Галерея basicLightbox)',
    title: 'Завдання №1 — Галерея зображень із basicLightbox',
    html: `<h2>Завдання №1 — Галерея зображень із делегуванням подій та <code>basicLightbox</code></h2>
<div class="info-card">
    <p><strong>Файли:</strong> <code>LR_IC-43_Andronov/lab7-gallery.html</code>, <code>LR_IC-43_Andronov/js/gallery.js</code>, <code>LR_IC-43_Andronov/css/style.css</code>.</p>
    <p>У масиві <code>images</code> описано 9 локацій і номерів платформи «MandryStay» із різними шляхами для <code>preview</code> та <code>original</code>, а також текстовим полем <code>description</code>. Розмітка додається до контейнера <code>ul.gallery</code> за одну вставку, а єдиний слухач <code>click</code> на <code>ul.gallery</code> ігнорує кліки у проміжках між елементами та відкриває збільшену версію через <code>basicLightbox</code>.</p>
</div>

<h3>1. Підключення бібліотеки та генерація розмітки (<code>lab7-gallery.html</code>, <code>js/gallery.js</code>):</h3>
${renderLab7CodeBlock(CODE_GALLERY_HTML)}
${renderLab7CodeBlock(CODE_GALLERY_JS)}

<h3>2. Відображення галереї та модального вікна в браузері:</h3>
${renderLab7Screenshot('gallery-grid.png', 'Рис. 7.4: Сітка галереї із 9 карток у контейнері ul.gallery (3 колонки, відступ 24 px)')}
${renderLab7Screenshot('gallery-lightbox.png', 'Рис. 7.5: Модальне вікно basicLightbox зі збільшеним зображенням item-01-original.svg та підписом')}
${renderLab7Screenshot('gallery-console.png', 'Рис. 7.6: Виведення URL великого зображення у Console при кліку на елемент галереї')}
<p>Жива сторінка: <a href="https://andronovdanilo.github.io/LR_IC-43_Andronov/lab7-gallery.html" target="_blank" rel="noopener noreferrer">https://andronovdanilo.github.io/LR_IC-43_Andronov/lab7-gallery.html</a></p>`,
  },
  {
    id: 'lab7-form',
    pillLabel: 'Завдання №2 (Форма 2-form)',
    title: 'Завдання №2 — Форма зворотного зв\'язку з localStorage',
    html: `<h2>Завдання №2 — Форма <code>form.feedback-form</code> із збереженням у <code>localStorage</code></h2>
<div class="info-card">
    <p><strong>Файли:</strong> <code>LR_IC-43_Andronov/2-form.html</code>, <code>LR_IC-43_Andronov/js/2-form.js</code>, <code>LR_IC-43_Andronov/css/style.css</code>.</p>
    <p>Поза функціями оголошено об'єкт <code>formData = { email: "", message: "" }</code>. Делегований слухач події <code>input</code> на формі оновлює відповідне поле об'єкта без крайніх пробілів (<code>trim()</code>), не затираючи друге поле, і записує JSON у <code>localStorage["feedback-form-state"]</code>. Після оновлення сторінки чернетка відновлюється без <code>undefined</code>. При сабміті з незаповненим полем виводиться <code>alert("Fill please all fields")</code>; валідне відправлення друкує об'єкт у консоль, видаляє ключ зі сховища, скидає <code>formData</code> і очищує форму.</p>
</div>

<h3>1. HTML-розмітка та скрипт форми (<code>2-form.html</code>, <code>js/2-form.js</code>):</h3>
${renderLab7CodeBlock(CODE_FORM_HTML)}
${renderLab7CodeBlock(CODE_FORM_JS)}

<h3>2. Відновлення стану, сховище та сабміт:</h3>
${renderLab7Screenshot('form-restored.png', 'Рис. 7.7: Відновлена після оновлення сторінки форма form.feedback-form (ширина 408 px)')}
${renderLab7Screenshot('form-localstorage.png', 'Рис. 7.8: Запис feedback-form-state у Local Storage без крайніх пробілів')}
${renderLab7Screenshot('form-console.png', 'Рис. 7.9: Виведення об\'єкта { email, message } у Console під час успішного сабміту форми')}
<p>Жива сторінка: <a href="https://andronovdanilo.github.io/LR_IC-43_Andronov/2-form.html" target="_blank" rel="noopener noreferrer">https://andronovdanilo.github.io/LR_IC-43_Andronov/2-form.html</a></p>`,
  },
  {
    id: 'lab7-theory',
    pillLabel: 'Теоретичні відомості',
    title: 'Теоретичні відомості до Лабораторної роботи №7',
    html: `<h2>Теоретичні відомості: Web Storage API, JSON і клієнтська пагінація</h2>

<h3>1. Web Storage API: <code>localStorage</code> та <code>sessionStorage</code></h3>
<ul>
    <li><code>localStorage</code> зберігає пари «ключ — значення» у вигляді рядків у межах одного origin без обмеження часу життя: дані залишаються після перезавантаження та закриття вкладки.</li>
    <li><code>sessionStorage</code> має такий самий інтерфейс (<code>setItem</code>, <code>getItem</code>, <code>removeItem</code>, <code>clear</code>), але очищується після закриття поточної вкладки.</li>
    <li>Оскільки Web Storage приймає лише рядки, структуровані об'єкти серіалізують через <code>JSON.stringify()</code>, а виклик <code>JSON.parse()</code> при читанні обгортають у блок <code>try...catch</code> на випадок пошкоджених значень.</li>
</ul>

<h3>2. Делегування подій та сторонні бібліотеки через CDN</h3>
<ul>
    <li>Один слухач на спільному батьківському елементі (<code>ul.gallery</code>, <code>form.feedback-form</code> або сітка каталогу) обробляє події усіх дочірніх вузлів завдяки спливанню, зменшуючи навантаження на пам'ять та працюючи для динамічно доданої розмітки.</li>
    <li>Підключення мініфікованих ресурсів <code>basicLightbox.min.css</code> та <code>basicLightbox.min.js</code> через CDN jsDelivr дає змогу використовувати готове модальне вікно без локального збирача проєкту.</li>
</ul>

<h3>3. Клієнтська пагінація</h3>
<p>При обмеженій локальній колекції (9 пропозицій у «MandryStay») пагінація виконується обчисленням індексів зрізу <code>[(page - 1) * perPage, page * perPage)</code> і повторним рендерингом лише елементів поточної сторінки.</p>

<h3>4. Модульність коду: ES Modules, Node.js, npm та збирачі</h3>
<ul>
    <li>Стандарт ECMAScript Modules (<code>export</code> / <code>import</code>) розділяє програму на ізольовані файли зі строгою областю видимості. Іменований експорт (<code>export function ...</code>) передає сутності за точними іменами у фігурних дужках, а експорт за замовчуванням (<code>export default ...</code>) визначає головну сутність модуля.</li>
    <li>Платформа Node.js виконує JavaScript поза браузером, а менеджер пакетів npm керує залежностями у файлі <code>package.json</code> та їхніми точними версіями в <code>package-lock.json</code>.</li>
    <li>Збирачі модулів (Vite, Webpack, Parcel) будують граф залежностей, мініфікують код і підключають сторонні бібліотеки з npm; у статичних сторінках без збирача бібліотеку <code>basicLightbox</code> підключено через CDN jsDelivr.</li>
</ul>

<h3>5. Асинхронність та проміси (<code>Promise</code>)</h3>
<ul>
    <li>Однопотоковий цикл подій (Event Loop) у JavaScript передає тривалі операції у Web API, а зворотні виклики від таймерів (<code>setTimeout</code>, <code>setInterval</code>) чи мережевих запитів виконує після звільнення стека викликів.</li>
    <li>Об'єкт <code>Promise</code> представляє результат асинхронної операції та перебуває в одному з трьох станів: <code>pending</code> (очікування), <code>fulfilled</code> (успішне завершення зі значенням) або <code>rejected</code> (завершення з помилкою).</li>
    <li>Ланцюжки обробників будують методами екземпляра <code>then()</code>, <code>catch()</code> і <code>finally()</code>, а для паралельної обробки кількох промісів застосовують статичні методи <code>Promise.all()</code>, <code>Promise.race()</code> і <code>Promise.allSettled()</code>.</li>
</ul>`,
  },
  {
    id: 'lab7-conclusions',
    pillLabel: 'ВИСНОВКИ до ЛР №7',
    title: 'Висновки до Лабораторної роботи №7',
    html: `<h2>Висновки до Лабораторної роботи №7</h2>
<div class="info-card">
    <p>У цій лабораторній роботі ми застосували Web Storage API, формат JSON, делегування подій та бібліотеку <code>basicLightbox</code> у власному вебзастосунку «MandryStay» і практичних завданнях.</p>
    <p>У «MandryStay» каталог розширено до 9 позицій, розбитих на 3 сторінки по 3 картки. Кошик зберігається в <code>localStorage</code> під ключем <code>"mandrystay-cart"</code> і відновлюється після перезавантаження сторінки, а блок <code>try...catch</code> повертає порожній масив при пошкодженому JSON. На прикладі замовлення «Стандарту» (2 ночі по 2 200 грн) і «Сімейного дуплексу» (1 ніч за 5 600 грн) кошик підраховує 3 одиниці на суму 10 000 грн.</p>
    <p>У репозиторії практичних завдань реалізовано галерею на 9 зображень у <code>ul.gallery</code> з окремими прев'ю та великими зображеннями для модального вікна <code>basicLightbox</code>. У формі зворотного зв'язку з об'єктом <code>formData</code> і ключем <code>"feedback-form-state"</code> введені дані зберігаються без крайніх пробілів, не затирають сусіднє поле та видаляються зі сховища під час сабміту.</p>
    <p>Отже, поєднання делегування подій і Web Storage API дає змогу зберігати стан кошика та чернеток форм у браузері без серверної сесії, а підключення <code>basicLightbox</code> через CDN забезпечує перегляд великих зображень без додаткових залежностей.</p>
</div>`,
  },
];

const LAB7_RECORD_DATA = {
  labNumber: 7,
  tabLabel: 'Лабораторна №7',
  tabFullLabel: 'Лабораторна робота №7',
  activeByDefault: true,
  variant: 1,
  student: 'Андронов Данило Юрійович',
  group: 'ІС-43',
  links: LAB7_LINKS,
  subtabs: LAB7_SUBTABS,
};

function renderLab7SidebarPills() {
  const buttonsHtml = LAB7_SUBTABS.map(
    (tab, index) =>
      `                <button class="subtab-pill${index === 0 ? ' active' : ''}" data-target="${escapeLab7Html(tab.id)}">${escapeLab7Html(tab.pillLabel)}</button>`
  ).join('\n');

  return `            <!-- Підвкладки для Лабораторної роботи №7 -->
            <div id="lab7-subtabs" class="subtabs-group">
${buttonsHtml}
            </div>`;
}

function renderLab7Sections() {
  return LAB7_SUBTABS.map(
    (tab, index) =>
      `            <section id="${escapeLab7Html(tab.id)}" class="tab-content${index === 0 ? ' active' : ''}">
                ${tab.html}
            </section>`
  ).join('\n\n');
}

function mountLab7Report(doc = typeof document !== 'undefined' ? document : null) {
  if (!doc) return false;

  const sidebar = doc.querySelector('.subtabs-sidebar');
  const displayArea = doc.getElementById('info-display-area') || doc.querySelector('.content-display-area');
  if (!sidebar || !displayArea) return false;

  if (!doc.getElementById('lab7-subtabs')) {
    sidebar.insertAdjacentHTML('beforeend', renderLab7SidebarPills());
  }

  const placeholder = doc.getElementById('other-labs-container');
  const existingFirstSection = doc.getElementById(LAB7_SUBTABS[0].id);
  if (!existingFirstSection) {
    if (placeholder) {
      placeholder.insertAdjacentHTML('beforebegin', renderLab7Sections());
    } else {
      displayArea.insertAdjacentHTML('beforeend', renderLab7Sections());
    }
  }

  return true;
}

if (typeof window !== 'undefined') {
  window.LAB7_RECORD_DATA = LAB7_RECORD_DATA;
  window.renderLab7SidebarPills = renderLab7SidebarPills;
  window.renderLab7Sections = renderLab7Sections;
  window.mountLab7Report = mountLab7Report;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    LAB7_RECORD_DATA,
    LAB7_LINKS,
    LAB7_SUBTABS,
    escapeLab7Html,
    renderLab7CodeBlock,
    renderLab7Screenshot,
    renderLab7SidebarPills,
    renderLab7Sections,
    mountLab7Report,
  };
}
