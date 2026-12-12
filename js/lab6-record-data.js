'use strict';

/**
 * Модуль інтеграції звіту ЛР №6 у портал IC-43_appRECORD-AndronovDanilo-FIOT-2026.
 * Структура даних і CSS-класи узгоджені з index.html та js/script.js.
 *
 * Виконавець: Андронов Данило Юрійович, група ІС-43 (№1 у списку, Варіант №1).
 */

function escapeLab6Html(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function renderLab6CodeBlock(rawCode) {
  return `<div class="code-container"><pre>${escapeLab6Html(rawCode)}</pre></div>`;
}

function renderLab6Screenshot(filename, caption) {
  return `<figure style="background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 8px; padding: 12px; text-align: center; margin: 16px 0;">
    <img src="images/lab6/${escapeLab6Html(filename)}" alt="${escapeLab6Html(caption)}" style="max-width: 100%; height: auto; border: 1px solid #cbd5e1; border-radius: 4px;">
    <figcaption style="font-size: 12px; color: #64748b; margin-top: 8px; font-weight: 600;">${escapeLab6Html(caption)}</figcaption>
</figure>`;
}

const LAB6_LINKS = [
  {
    group: '1. Власний WEB-застосунок («MandryStay» — делегування подій і RoomDetailsModal)',
    repoLabel: 'Репозиторій на GitHub',
    repoUrl: 'https://github.com/AndronovDanilo/IC-43_appWEB-AndronovDanilo-FIOT-2026',
    liveLabel: 'Жива сторінка (GitHub Pages)',
    liveUrl: 'https://andronovdanilo.github.io/IC-43_appWEB-AndronovDanilo-FIOT-2026/',
  },
  {
    group: '2. Звітний HTML-документ (appRECORD)',
    repoLabel: 'Репозиторій на GitHub',
    repoUrl: 'https://github.com/AndronovDanilo/IC-43_appRECORD-AndronovDanilo-FIOT-2026',
    liveLabel: 'Жива сторінка (GitHub Pages)',
    liveUrl: 'https://andronovdanilo.github.io/IC-43_appRECORD-AndronovDanilo-FIOT-2026/',
  },
  {
    group: '3. WEB-застосунок із практичними завданнями Таблиці №1 (LR_IC-43_Andronov)',
    repoLabel: 'Репозиторій на GitHub',
    repoUrl: 'https://github.com/AndronovDanilo/LR_IC-43_Andronov',
    liveLabel: 'Жива сторінка ЛР №6 (GitHub Pages)',
    liveUrl: 'https://andronovdanilo.github.io/LR_IC-43_Andronov/lab6.html',
  },
];

const CODE_APPWEB_HTML = `<div class="rooms-flex-grid">
    <article class="room-card-article" data-room-id="standard" tabindex="0">
        <div>
            <h3>1. Номер категорії «Стандарт»</h3>
            <img src="images/room-standard.svg" alt="Затишний двомісний номер категорії Стандарт" width="380" height="235" title="Standard Room">
            <p>Ідеальний вибір для мандрівників соло або пар...</p>
        </div>
        <div class="room-card-footer">
            <span class="room-card-price">2 200 грн/доба</span>
            <div class="room-card-actions">
                <button type="button" class="room-card-more-btn">Детальніше</button>
                <button type="button" class="btn-add-to-cart" data-add-to-cart="standard">До кошика</button>
            </div>
        </div>
    </article>
    <!-- Пагінація та картки каталогу рендеряться у .rooms-flex-grid (js/catalog-cart.js) -->
</div>

<!-- Модальне вікно опису номера MandryStay -->
<div id="room-modal-overlay" class="room-modal-overlay" role="dialog" aria-modal="true" aria-labelledby="room-modal-title" hidden>
    <div class="room-modal-dialog">
        <div class="room-modal-header">
            <div class="room-modal-title-group">
                <span id="room-modal-badge" class="room-modal-badge">Категорія номера</span>
                <h2 id="room-modal-title">Опис номера MandryStay</h2>
            </div>
            <button type="button" id="room-modal-close" class="room-modal-close" data-room-modal-close aria-label="Закрити опис номера">&times;</button>
        </div>
        <div class="room-modal-body">
            <img id="room-modal-image" class="room-modal-image" src="images/room-standard.svg" alt="Фото номера">
            <p id="room-modal-description" class="room-modal-description"></p>
            <dl class="room-modal-specs">
                <div class="room-spec-item"><dt>Площа</dt><dd id="room-modal-area">—</dd></div>
                <div class="room-spec-item"><dt>Місткість</dt><dd id="room-modal-capacity">—</dd></div>
                <div class="room-spec-item"><dt>Тариф</dt><dd id="room-modal-price">—</dd></div>
            </dl>
            <p id="room-modal-services" class="room-modal-services"></p>
            <div class="room-modal-amenities-wrap">
                <h3>Комплектація та зручності номера</h3>
                <ul id="room-modal-amenities" class="room-modal-amenities"></ul>
            </div>
            <div class="room-modal-footer">
                <button type="button" id="room-modal-add-cart-btn" class="btn-secondary-cart">Додати в кошик</button>
                <button type="button" id="room-modal-book-btn" class="btn-primary-action">Обрати для бронювання</button>
                <button type="button" id="room-modal-close-footer" class="btn-reset-action" data-room-modal-close>Закрити</button>
            </div>
            <p id="room-modal-cart-status" class="room-modal-cart-status" aria-live="polite"></p>
        </div>
    </div>
</div>`;

const CODE_APPWEB_JS = `class RoomDetailsModal {
  #container;
  #overlay;
  #catalog;
  #cardSelector;
  #lastTrigger;
  #isBound;

  constructor({
    container,
    overlay,
    catalog = ROOM_CATALOG,
    cardSelector = '.room-card-article',
  } = {}) {
    this.#container = container || null;
    this.#overlay = overlay || null;
    this.#catalog = catalog;
    this.#cardSelector = cardSelector;
    this.#lastTrigger = null;
    this.#isBound = false;
  }

  bindEvents() {
    if (this.#isBound || !this.#container || !this.#overlay) {
      return false;
    }

    // Єдиний делегований слухач click від room-modal.js на .rooms-flex-grid
    this.#container.addEventListener('click', (event) => this.#handleContainerClick(event));
    this.#container.addEventListener('keydown', (event) => this.#handleContainerKeydown(event));
    this.#overlay.addEventListener('click', (event) => this.#handleOverlayClick(event));
    const addCartBtn = this.#overlay.querySelector('#room-modal-add-cart-btn');
    if (addCartBtn) {
      addCartBtn.addEventListener('click', () => this.#handleAddToCart());
    }
    document.addEventListener('keydown', (event) => this.#handleDocumentKeydown(event));

    this.#isBound = true;
    return true;
  }

  #handleContainerClick(event) {
    if (event.target.closest('[data-add-to-cart]')) {
      return;
    }
    const card = event.target.closest(this.#cardSelector);
    if (!card || !this.#container.contains(card)) {
      return;
    }
    const roomId = card.dataset.roomId;
    if (roomId) {
      this.open(roomId, card);
    }
  }

  #handleContainerKeydown(event) {
    if (event.key !== 'Enter' && event.key !== ' ') {
      return;
    }
    if (event.target.closest('[data-add-to-cart]')) {
      return;
    }
    const card = event.target.closest(this.#cardSelector);
    if (!card || !this.#container.contains(card)) {
      return;
    }
    event.preventDefault();
    const roomId = card.dataset.roomId;
    if (roomId) {
      this.open(roomId, card);
    }
  }

  open(roomId, triggerElement = null) {
    const room = this.getRoom(roomId);
    if (!room || !this.#overlay) return false;
    this.#lastTrigger = triggerElement;
    this.#renderRoom(room);
    this.#overlay.hidden = false;
    this.#overlay.dataset.activeRoomId = room.id;
    document.body.style.overflow = 'hidden';
    const displayTitle = room.modalTitle || room.title;
    console.log(\`[MandryStay Делегування] Обрано категорію: \${displayTitle} (id=\${room.id})\`);
    return true;
  }

  close() {
    if (!this.#overlay || this.#overlay.hidden) return false;
    this.#overlay.hidden = true;
    delete this.#overlay.dataset.activeRoomId;
    document.body.style.overflow = '';
    if (this.#lastTrigger) this.#lastTrigger.focus();
    this.#lastTrigger = null;
    return true;
  }

  #handleAddToCart() {
    const activeId = this.#overlay.dataset.activeRoomId;
    if (activeId && window.MandryCatalogCart) {
      const added = window.MandryCatalogCart.addItem(activeId);
      const statusEl = this.#overlay.querySelector('#room-modal-cart-status');
      if (statusEl && added) {
        statusEl.textContent = 'Позицію додано до кошика бронювання.';
      }
    }
  }
}`;

const CODE_TASK_1 = `<!-- task-1.html -->
<section class="lab6-card" aria-labelledby="task-1-heading">
    <h2 id="task-1-heading" class="task-heading">ЗАВДАННЯ №1</h2>
    <div class="task-inline-row" id="task-1-container">
        <button type="button" id="task-1-btn" class="btn btn-primary">SHOW ME</button>
        <input type="text" id="task-1-input" placeholder="Введіть текст..." autocomplete="off">
    </div>
    <p id="task-1-status" class="status-note" aria-live="polite"></p>
</section>

// js/lesson-6.js
function initTask1(doc = document) {
  const showMeBtn = doc.getElementById('task-1-btn');
  const showMeInput = doc.getElementById('task-1-input');
  if (!showMeBtn || !showMeInput) {
    return false;
  }

  const statusEl = doc.getElementById('task-1-status');
  showMeBtn.addEventListener('click', () => {
    const currentValue = showMeInput.value;
    console.log(currentValue);
    if (statusEl) {
      statusEl.textContent = \`Виведено у Console: \${JSON.stringify(currentValue)}\`;
    }
  });
  return true;
}`;

const CODE_TASK_3 = `<!-- task-3.html -->
<section class="lab6-card" aria-labelledby="task-3-heading">
    <h2 id="task-3-heading" class="task-heading">ЗАВДАННЯ 3</h2>
    <div class="task-inline-row" id="task-3-container">
        <input type="text" id="task-3-input" placeholder="пароль" autocomplete="off">
        <button type="button" id="task-3-toggle-btn" class="btn btn-primary">Приховати</button>
    </div>
    <p id="task-3-status" class="status-note" aria-live="polite">Стан поля: відкрито (type="text")</p>
</section>

// js/lesson-6.js
function initTask3(doc = document) {
  const toggleBtn = doc.getElementById('task-3-toggle-btn');
  const toggleInput = doc.getElementById('task-3-input');
  if (!toggleBtn || !toggleInput) {
    return false;
  }

  const statusEl = doc.getElementById('task-3-status');
  toggleBtn.addEventListener('click', () => {
    const isCurrentlyHidden = toggleInput.type === 'password';
    toggleInput.type = isCurrentlyHidden ? 'text' : 'password';
    toggleBtn.textContent = isCurrentlyHidden ? 'Приховати' : 'Розкрити';

    if (statusEl) {
      statusEl.textContent =
        toggleInput.type === 'password'
          ? 'Стан поля: приховано (type="password")'
          : 'Стан поля: відкрито (type="text")';
    }
  });
  return true;
}`;

const CODE_TASK_5 = `<!-- task-5.html -->
<section class="lab6-card" aria-labelledby="task-5-heading">
    <h2 id="task-5-heading" class="taskTitle">ЗАВДАННЯ 5</h2>
    <div id="place" aria-label="Зелений прямокутник id=place"></div>
    <p id="task-5-status" class="status-note" aria-live="polite"></p>
</section>

/* css/style.css */
#place {
    width: 170px;
    height: 260px;
    background-color: #008000;
    border: 2px solid #14532d;
    border-radius: 8px;
    margin-top: 14px;
    cursor: pointer;
}

// js/lesson-6.js
function initTask5(doc = document, win = typeof window !== 'undefined' ? window : null) {
  const placeEl = doc.getElementById('place');
  if (!placeEl || !win) {
    return false;
  }

  const statusEl = doc.getElementById('task-5-status');
  win.addEventListener('click', (event) => {
    const isInsidePlace = event.target === placeEl || placeEl.contains(event.target);
    console.log(isInsidePlace);
    if (statusEl) {
      statusEl.textContent = \`Результат у Console: \${isInsidePlace} (\${
        isInsidePlace ? 'клік у межах div#place' : 'клік поза div#place'
      })\`;
    }
  });
  return true;
}`;

const CODE_TASK_7 = `<!-- task-7.html -->
<ul id="categories">
    <li class="item">
        <h2>Animals</h2>
        <ul>
            <li>Cat</li>
            <li>Hamster</li>
            <li>Horse</li>
            <li>Parrot</li>
        </ul>
    </li>
    <li class="item">
        <h2>Products</h2>
        <ul>
            <li>Bread</li>
            <li>Prasley</li>
            <li>Cheese</li>
        </ul>
    </li>
    <li class="item">
        <h2>Technologies</h2>
        <ul>
            <li>HTML</li>
            <li>CSS</li>
            <li>JavaScript</li>
            <li>React</li>
            <li>Node.js</li>
        </ul>
    </li>
</ul>

// js/lesson-6.js
function logCategoriesSummary(categoriesEl) {
  if (!categoriesEl) {
    return [];
  }

  const categoryItems = categoriesEl.querySelectorAll('li.item');
  const summary = [];
  console.log(\`Number of categories: \${categoryItems.length}\`);

  categoryItems.forEach((item) => {
    const titleEl = item.firstElementChild;
    const subListEl = item.lastElementChild;
    const categoryName = titleEl ? titleEl.textContent.trim() : '';
    const elementsCount = subListEl ? subListEl.children.length : 0;

    console.log(\`Category: \${categoryName}\`);
    console.log(\`Elements: \${elementsCount}\`);
    summary.push({ category: categoryName, elements: elementsCount });
  });

  return summary;
}

function initTask7(doc = document) {
  const categoriesEl = doc.getElementById('categories');
  if (!categoriesEl) {
    return false;
  }

  logCategoriesSummary(categoriesEl);
  const rerunBtn = doc.getElementById('task-7-rerun-btn');
  if (rerunBtn) {
    rerunBtn.addEventListener('click', () => {
      logCategoriesSummary(categoriesEl);
    });
  }
  return true;
}`;

const CODE_TASK_8 = `<!-- task-8.html -->
<form class="login-form" novalidate>
    <label>
        Email
        <input type="email" name="email" autocomplete="username" />
    </label>
    <label>
        Password
        <input type="password" name="password" autocomplete="current-password" />
    </label>
    <button type="submit">Log in</button>
</form>

// js/lesson-6.js
function initTask8(doc = document, notify = (message) => window.alert(message)) {
  const loginForm = doc.querySelector('form.login-form');
  if (!loginForm) {
    return false;
  }

  loginForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const { email, password } = event.currentTarget.elements;
    const emailValue = email ? email.value.trim() : '';
    const passwordValue = password ? password.value.trim() : '';

    if (emailValue === '' || passwordValue === '') {
      notify('All form fields must be filled in');
      return;
    }

    const formData = {
      email: emailValue,
      password: passwordValue,
    };

    console.log(formData);
    event.currentTarget.reset();
  });
  return true;
}`;

const CODE_TASK_9 = `<!-- task-9.html -->
<div class="widget">
    <p>Background color: <span class="color">-</span></p>
    <button type="button" class="change-color">Change color</button>
</div>

// js/lesson-6.js
function getRandomHexColor() {
  return \`#\${Math.floor(Math.random() * 16777215)
    .toString(16)
    .padStart(6, 0)}\`;
}

function initTask9(doc = document, colorGenerator = getRandomHexColor) {
  const changeBtn = doc.querySelector('.widget .change-color');
  const colorSpan = doc.querySelector('.widget .color');
  if (!changeBtn || !colorSpan) {
    return false;
  }

  changeBtn.addEventListener('click', () => {
    const nextColor = colorGenerator();
    doc.body.style.backgroundColor = nextColor;
    colorSpan.textContent = nextColor;
  });
  return true;
}`;

const CODE_TASK_10 = `<!-- task-10.html -->
<div id="controls">
    <input type="number" min="1" max="100" step="1" />
    <button type="button" data-create>Create</button>
    <button type="button" data-destroy>Destroy</button>
</div>
<div id="boxes"></div>

// js/lesson-6.js
function destroyBoxes(boxesEl = document.getElementById('boxes')) {
  if (!boxesEl) return false;
  boxesEl.innerHTML = '';
  return true;
}

function createBoxes(amount, boxesEl = document.getElementById('boxes'), colorGenerator = getRandomHexColor) {
  if (!boxesEl || !Number.isInteger(amount) || amount < 1 || amount > 100) {
    return [];
  }

  destroyBoxes(boxesEl);
  const doc = boxesEl.ownerDocument || document;
  const fragment = doc.createDocumentFragment();
  const created = [];

  for (let i = 0; i < amount; i += 1) {
    const size = 30 + i * 10;
    const box = doc.createElement('div');
    box.style.width = \`\${size}px\`;
    box.style.height = \`\${size}px\`;
    box.style.backgroundColor = colorGenerator();
    box.style.borderRadius = '4px';
    fragment.append(box);
    created.push(box);
  }

  boxesEl.append(fragment);
  return created;
}

function initTask10(doc = document, colorGenerator = getRandomHexColor) {
  const controls = doc.getElementById('controls');
  const boxesEl = doc.getElementById('boxes');
  if (!controls || !boxesEl) {
    return false;
  }

  const amountInput = controls.querySelector('input[type="number"]');
  const createBtn = controls.querySelector('button[data-create]');
  const destroyBtn = controls.querySelector('button[data-destroy]');
  const statusEl = doc.getElementById('task-10-status');

  if (!amountInput || !createBtn || !destroyBtn) {
    return false;
  }

  createBtn.addEventListener('click', () => {
    const rawValue = amountInput.value.trim();
    const amount = rawValue === '' ? NaN : Number(rawValue);

    if (!Number.isInteger(amount) || amount < 1 || amount > 100) {
      if (statusEl) {
        statusEl.textContent = 'Некоректна кількість: введіть ціле число від 1 до 100 включно.';
      }
      return;
    }

    createBoxes(amount, boxesEl, colorGenerator);
    amountInput.value = '';
    if (statusEl) {
      const maxSize = 30 + (amount - 1) * 10;
      statusEl.textContent = \`Згенеровано блоків: \${amount} (від 30×30 px до \${maxSize}×\${maxSize} px).\`;
    }
  });

  destroyBtn.addEventListener('click', () => {
    destroyBoxes(boxesEl);
    if (statusEl) {
      statusEl.textContent = 'Колекцію div#boxes повністю очищено.';
    }
  });

  return true;
}`;

const LAB6_SUBTABS = [
  {
    id: 'lab6-topic',
    pillLabel: 'Тема. Мета. Постановка задачі. Посилання',
    title: 'Лабораторна робота №6',
    html: `<h2>Лабораторна робота №6</h2>
<div class="info-card">
    <p><strong>Тема:</strong> ПРОТОТИПИ. КЛАСИ. ОБ'ЄКТНА МОДЕЛЬ ДОКУМЕНТА (DOM). ПОДІЇ. ОБ'ЄКТ ПОДІЇ. ДЕЛЕГУВАННЯ ПОДІЙ.</p>
    <p><strong>Мета:</strong> Придбати практичні навички роботи з прототипами та класами ES6, об'єктною моделлю документа (DOM), подіями браузера, об'єктом події <code>Event</code> та технікою делегування подій.</p>
    <p><strong>Виконавець:</strong> Андронов Данило Юрійович, група <strong>ІС-43</strong> (№1 у списку групи → <strong>Варіант №1</strong>: непарні номери завдань Таблиці №1 — <strong>1, 3, 5, 7, 8, 9, 10</strong>).</p>
</div>

<h3>Постановка задачі:</h3>
<ol>
    <li>У власному WEB-застосунку («MandryStay», <code>IC-43_appWEB-AndronovDanilo-FIOT-2026</code>) реалізувати делегування подій на колекції карток номерів через ES6-клас <code>RoomDetailsModal</code>: клік по будь-якій картці відкриває модальне вікно з її детальним описом і тарифом.</li>
    <li>У репозиторії практичних завдань (<code>LR_IC-43_Andronov</code>) створити навігаційну сторінку <code>lab6.html</code> та 7 ізольованих сторінок (<code>task-1.html</code>, <code>task-3.html</code>, <code>task-5.html</code>, <code>task-7.html</code>, <code>task-8.html</code>, <code>task-9.html</code>, <code>task-10.html</code>), підключивши спільний файл стилів <code>css/style.css</code> (синхронізований з <code>style.css</code>) і скрипт <code>js/lesson-6.js</code>.</li>
    <li>Розмістити у звітному HTML-документі (<code>appRECORD</code>) тему, мету, постановку задачі, точні назви HTML/JS-файлів, програмний код, скріншоти коду (для завдань 1, 3, 5), результати консолі/браузера та висновки.</li>
</ol>

<h3>Файли проєктів, задіяні у ЛР №6:</h3>
<ul>
    <li><strong><code>IC-43_appWEB-AndronovDanilo-FIOT-2026</code>:</strong> <code>index.html</code> (колекція <code>.rooms-flex-grid</code> та розмітка діалогу <code>#room-modal-overlay</code>), <code>js/room-modal.js</code> (довідник <code>ROOM_CATALOG</code> і клас <code>RoomDetailsModal</code>), <code>css/style.css</code>.</li>
    <li><strong><code>LR_IC-43_Andronov</code>:</strong> <code>lab6.html</code>, <code>task-1.html</code>, <code>task-3.html</code>, <code>task-5.html</code>, <code>task-7.html</code>, <code>task-8.html</code>, <code>task-9.html</code>, <code>task-10.html</code>, <code>js/lesson-6.js</code>, <code>css/style.css</code>, <code>style.css</code>.</li>
    <li><strong><code>IC-43_appRECORD-AndronovDanilo-FIOT-2026</code>:</strong> <code>index.html</code>, <code>js/lab6-record-data.js</code>, <code>js/script.js</code>, скріншоти в <code>images/lab6/</code>.</li>
</ul>

<h3>Місце розташування проєктів та живих сторінок:</h3>
<div class="links-card">
    <ul>
${LAB6_LINKS.map(
  (link) => `        <li>
            <strong>${escapeLab6Html(link.group)}:</strong><br>
            &bull; ${escapeLab6Html(link.repoLabel)}: <a href="${escapeLab6Html(link.repoUrl)}" target="_blank" rel="noopener noreferrer">${escapeLab6Html(link.repoUrl)}</a><br>
            &bull; ${escapeLab6Html(link.liveLabel)}: <a href="${escapeLab6Html(link.liveUrl)}" target="_blank" rel="noopener noreferrer">${escapeLab6Html(link.liveUrl)}</a>
        </li>`
).join('\n')}
    </ul>
</div>`,
  },
  {
    id: 'lab6-delegation',
    pillLabel: 'Делегування подій (appWEB)',
    title: 'Делегування подій у власному WEB-застосунку «MandryStay»',
    html: `<h2>Делегування подій та ES6-клас <code>RoomDetailsModal</code> («MandryStay»)</h2>
<div class="info-card">
    <p><strong>Задіяні файли:</strong> <code>IC-43_appWEB-AndronovDanilo-FIOT-2026/index.html</code>, <code>js/room-modal.js</code>, <code>css/style.css</code>.</p>
    <p>Згідно з принципом делегування подій (Лекція №10, слайди 58–61), замість прив'язки окремих слухачів до кожної картки <code>.room-card-article</code> встановлено <strong>один</strong> делегований слухач <code>click</code> на спільному контейнері <code>.rooms-flex-grid</code>. При кліку по будь-якому дочірньому вузлу (заголовку <code>&lt;h3&gt;</code>, фото <code>&lt;img&gt;</code>, опису або кнопці) метод <code>event.target.closest('.room-card-article')</code> визначає обрану картку та читає її <code>dataset.roomId</code>.</p>
</div>

<h3>1. HTML-розмітка колекції карток і модального вікна (<code>IC-43_appWEB-AndronovDanilo-FIOT-2026/index.html</code>):</h3>
${renderLab6CodeBlock(CODE_APPWEB_HTML)}

<h3>2. Програмний код класу <code>RoomDetailsModal</code> (<code>IC-43_appWEB-AndronovDanilo-FIOT-2026/js/room-modal.js</code>):</h3>
${renderLab6CodeBlock(CODE_APPWEB_JS)}

<h3>3. Результат роботи у браузері та перевірка через CDP:</h3>
<p>Інспектування DOM через <code>DOMDebugger.getEventListeners</code> у Headless Chrome підтвердило, що модуль <code>js/room-modal.js</code> реєструє рівно <strong>1</strong> делегований слухач <code>click</code> на <code>.rooms-flex-grid</code> (поряд із окремим слухачем кошика з <code>js/catalog-cart.js</code> у ЛР №7, від якого кліки на <code>[data-add-to-cart]</code> відокремлено) і <strong>0</strong> слухачів на окремих картках <code>.room-card-article</code>. Діалог закривається кнопкою закриття, кліком по фону та клавішею <code>Escape</code>, підтримує додавання в кошик (<code>#room-modal-add-cart-btn</code>) та перехід до форми бронювання (<code>#room-modal-book-btn</code>).</p>
${renderLab6Screenshot('appweb-room-modal.png', 'Рис. 6.1: Модальне вікно опису номера «Deluxe Panorama Suite» у MandryStay при кліку на картку')}
<p>Жива сторінка: <a href="https://andronovdanilo.github.io/IC-43_appWEB-AndronovDanilo-FIOT-2026/#rooms-catalog" target="_blank" rel="noopener noreferrer">https://andronovdanilo.github.io/IC-43_appWEB-AndronovDanilo-FIOT-2026/#rooms-catalog</a></p>`,
  },
  {
    id: 'lab6-task1',
    pillLabel: 'Завдання №1 (SHOW ME)',
    title: 'Завдання №1 — Кнопка «SHOW ME» та Console (Варіант 1)',
    html: `<h2>Завдання №1 (Варіант 1) — Виведення значення інпута у Console</h2>
<div class="info-card">
    <p><strong>Файли:</strong> <code>LR_IC-43_Andronov/task-1.html</code>, <code>LR_IC-43_Andronov/js/lesson-6.js</code>, <code>LR_IC-43_Andronov/css/style.css</code>.</p>
    <p><strong>Умова:</strong> Створити HTML-розмітку, яка складається з тексту (<code>ЗАВДАННЯ №1</code>), кнопки <code>"SHOW ME"</code> та поля введення; натискання на кнопку має виводити значення з поля введення у консоль; у звіті відобразити скрін програмного коду.</p>
</div>

<h3>1. Програмний код:</h3>
${renderLab6CodeBlock(CODE_TASK_1)}

<h3>2. Скріншот програмного коду:</h3>
${renderLab6Screenshot('task1-code.png', 'Рис. 6.2: Скріншот програмного коду Завдання №1 (task-1.html та js/lesson-6.js)')}

<h3>3. Результати виконання в браузері та Console:</h3>
${renderLab6Screenshot('task1-ui.png', 'Рис. 6.3а: Інтерфейс сторінки task-1.html після введення "MandryStay ІС-43" і натискання SHOW ME')}
${renderLab6Screenshot('task1-console.png', 'Рис. 6.3б: Вивід поточного value поля введення у Console (lesson-6.js:30)')}
<p>Жива сторінка: <a href="https://andronovdanilo.github.io/LR_IC-43_Andronov/task-1.html" target="_blank" rel="noopener noreferrer">https://andronovdanilo.github.io/LR_IC-43_Andronov/task-1.html</a></p>`,
  },
  {
    id: 'lab6-task3',
    pillLabel: 'Завдання №3 (Приховати / Розкрити)',
    title: 'Завдання №3 — Перемикання видимості тексту (Варіант 1)',
    html: `<h2>Завдання №3 (Варіант 1) — Кнопка «Приховати» / «Розкрити»</h2>
<div class="info-card">
    <p><strong>Файли:</strong> <code>LR_IC-43_Andronov/task-3.html</code>, <code>LR_IC-43_Andronov/js/lesson-6.js</code>, <code>LR_IC-43_Andronov/css/style.css</code>.</p>
    <p><strong>Умова:</strong> Створити розмітку (текст <code>ЗАВДАННЯ 3</code>, інпут і кнопка <code>"Приховати"</code>). Перше натискання маскує введений текст (<code>type="password"</code>) і змінює напис кнопки на <code>"Розкрити"</code>; повторне натискання повертає видимий текст без втрати значення.</p>
</div>

<h3>1. Програмний код:</h3>
${renderLab6CodeBlock(CODE_TASK_3)}

<h3>2. Скріншот програмного коду:</h3>
${renderLab6Screenshot('task3-code.png', 'Рис. 6.4: Скріншот програмного коду Завдання №3 (task-3.html та js/lesson-6.js)')}

<h3>3. Результат виконання у браузері:</h3>
${renderLab6Screenshot('task3-ui.png', 'Рис. 6.5: Поле переключено в режим type="password" (крапки), текст кнопки змінено на «Розкрити»')}
<p>Жива сторінка: <a href="https://andronovdanilo.github.io/LR_IC-43_Andronov/task-3.html" target="_blank" rel="noopener noreferrer">https://andronovdanilo.github.io/LR_IC-43_Andronov/task-3.html</a></p>`,
  },
  {
    id: 'lab6-task5',
    pillLabel: 'Завдання №5 (window / #place)',
    title: 'Завдання №5 — Слухач кліку на window та div#place (Варіант 1)',
    html: `<h2>Завдання №5 (Варіант 1) — Визначення кліку в <code>div#place</code> через <code>window</code></h2>
<div class="info-card">
    <p><strong>Файли:</strong> <code>LR_IC-43_Andronov/task-5.html</code>, <code>LR_IC-43_Andronov/js/lesson-6.js</code>, <code>LR_IC-43_Andronov/css/style.css</code>.</p>
    <p><strong>Умова:</strong> Додати на сторінку текст із класом <code>class="taskTitle"</code> (<code>ЗАВДАННЯ 5</code>) та зелений прямокутник <code>div#place</code>; встановити слухач кліку на <code>window</code> і виводити в консоль <code>true</code> при кліку на <code>#place</code> та <code>false</code> в іншому разі.</p>
</div>

<h3>1. Програмний код:</h3>
${renderLab6CodeBlock(CODE_TASK_5)}

<h3>2. Скріншот програмного коду:</h3>
${renderLab6Screenshot('task5-code.png', 'Рис. 6.6: Скріншот програмного коду Завдання №5 (HTML, CSS #place та JS)')}

<h3>3. Результати виконання в браузері та Console:</h3>
${renderLab6Screenshot('task5-ui.png', 'Рис. 6.7а: Сторінка task-5.html із зеленим прямокутником div#place після кліку по ньому')}
${renderLab6Screenshot('task5-console.png', 'Рис. 6.7б: Булеві значення true / false у Console при кліках у #place та поза ним')}
<p>Жива сторінка: <a href="https://andronovdanilo.github.io/LR_IC-43_Andronov/task-5.html" target="_blank" rel="noopener noreferrer">https://andronovdanilo.github.io/LR_IC-43_Andronov/task-5.html</a></p>`,
  },
  {
    id: 'lab6-task7',
    pillLabel: 'Завдання №7 (DOM ul#categories)',
    title: 'Завдання №7 — Навігація по DOM у списку ul#categories',
    html: `<h2>Завдання №7 — Підрахунок категорій через <code>forEach()</code> та DOM-навігацію</h2>
<div class="info-card">
    <p><strong>Файли:</strong> <code>LR_IC-43_Andronov/task-7.html</code>, <code>LR_IC-43_Andronov/js/lesson-6.js</code>.</p>
    <p><strong>Реалізація:</strong> За допомогою <code>document.getElementById('categories').querySelectorAll('li.item')</code>, методу <code>forEach()</code> та властивостей навігації по DOM (<code>firstElementChild</code> для заголовка <code>&lt;h2&gt;</code> і <code>lastElementChild.children.length</code> для підрахунку вкладених <code>&lt;li&gt;</code>) формується точний звіт у консолі.</p>
</div>

<h3>1. Програмний код:</h3>
${renderLab6CodeBlock(CODE_TASK_7)}

<h3>2. Вивід у Console (точна відповідність еталону):</h3>
${renderLab6CodeBlock(`Number of categories: 3
Category: Animals
Elements: 4
Category: Products
Elements: 3
Category: Technologies
Elements: 5`)}

${renderLab6Screenshot('task7-ui.png', 'Рис. 6.8а: Відображення структурованого списку ul#categories на сторінці task-7.html')}
${renderLab6Screenshot('task7-console.png', 'Рис. 6.8б: Скріншот Console із 7 рядками підрахунку категорій')}
<p>Жива сторінка: <a href="https://andronovdanilo.github.io/LR_IC-43_Andronov/task-7.html" target="_blank" rel="noopener noreferrer">https://andronovdanilo.github.io/LR_IC-43_Andronov/task-7.html</a></p>`,
  },
  {
    id: 'lab6-task8',
    pillLabel: 'Завдання №8 (Форма login-form)',
    title: 'Завдання №8 — Управління формою form.login-form',
    html: `<h2>Завдання №8 — Обробка події <code>submit</code> на <code>form.login-form</code></h2>
<div class="info-card">
    <p><strong>Файли:</strong> <code>LR_IC-43_Andronov/task-8.html</code>, <code>LR_IC-43_Andronov/js/lesson-6.js</code>.</p>
    <p><strong>Реалізація:</strong> Атрибут <code>required</code> відсутній, валідація виконується виключно через JavaScript у слухачі події <code>submit</code>. Викликається <code>event.preventDefault()</code>, поля зчитуються через <code>event.currentTarget.elements</code> з очищенням пробілів методом <code>trim()</code>. Якщо хоча б одне поле порожнє — з'являється <code>alert('All form fields must be filled in')</code>; при валідному заповненні об'єкт <code>{ email, password }</code> виводиться в консоль і форма очищується методом <code>reset()</code>.</p>
</div>

<h3>1. Програмний код:</h3>
${renderLab6CodeBlock(CODE_TASK_8)}

<h3>2. Результати виконання в браузері та Console:</h3>
${renderLab6Screenshot('task8-ui.png', 'Рис. 6.9а: Сторінка task-8.html після валідного сабміту (поля очищено методом form.reset())')}
${renderLab6Screenshot('task8-console.png', 'Рис. 6.9б: Об\'єкт { email, password } з очищеними крайовими пробілами у Console')}
<p>Жива сторінка: <a href="https://andronovdanilo.github.io/LR_IC-43_Andronov/task-8.html" target="_blank" rel="noopener noreferrer">https://andronovdanilo.github.io/LR_IC-43_Andronov/task-8.html</a></p>`,
  },
  {
    id: 'lab6-task9',
    pillLabel: 'Завдання №9 (Колір body)',
    title: 'Завдання №9 — Зміна кольору фону body через getRandomHexColor()',
    html: `<h2>Завдання №9 — Зміна інлайн-фону <code>&lt;body&gt;</code> та текстового вмісту <code>span.color</code></h2>
<div class="info-card">
    <p><strong>Файли:</strong> <code>LR_IC-43_Andronov/task-9.html</code>, <code>LR_IC-43_Andronov/js/lesson-6.js</code>.</p>
    <p><strong>Реалізація:</strong> По кліку на <code>button.change-color</code> викликається <code>getRandomHexColor()</code>, отриманий hex-рядок призначається до <code>document.body.style.backgroundColor</code> (браузер автоматично нормалізує його в <code>rgb(...)</code> на елементі) і виводиться у <code>span.color.textContent</code>. Завдяки винесенню на окрему сторінку <code>task-9.html</code> зміна фону <code>&lt;body&gt;</code> ізольована від інших завдань.</p>
</div>

<h3>1. Програмний код:</h3>
${renderLab6CodeBlock(CODE_TASK_9)}

<h3>2. Результат виконання у браузері:</h3>
${renderLab6Screenshot('task9-ui.png', 'Рис. 6.10: Фон сторінки task-9.html змінено інлайн-стилем, згенерований hex-код відображено в span.color')}
<p>Жива сторінка: <a href="https://andronovdanilo.github.io/LR_IC-43_Andronov/task-9.html" target="_blank" rel="noopener noreferrer">https://andronovdanilo.github.io/LR_IC-43_Andronov/task-9.html</a></p>`,
  },
  {
    id: 'lab6-task10',
    pillLabel: 'Завдання №10 (Колекція #boxes)',
    title: 'Завдання №10 — Динамічна колекція div#boxes',
    html: `<h2>Завдання №10 — Функції <code>createBoxes(amount)</code> та <code>destroyBoxes()</code></h2>
<div class="info-card">
    <p><strong>Файли:</strong> <code>LR_IC-43_Andronov/task-10.html</code>, <code>LR_IC-43_Andronov/js/lesson-6.js</code>.</p>
    <p><strong>Реалізація:</strong> Перед створенням елементів перевіряється цілочисельний діапазон <code>1..100</code>. Функція <code>createBoxes(amount)</code> спочатку викликає <code>destroyBoxes()</code> (щоб нова колекція замінювала попередню), формує <code>amount</code> блоків <code>&lt;div&gt;</code> розмірами від <code>30×30 px</code> із кроком <code>+10 px</code> та випадковим фоном <code>getRandomHexColor()</code> через <code>DocumentFragment</code>, додає їх до <code>div#boxes</code> і очищує поле введення. Кнопка <code>Destroy</code> очищує колекцію викликом <code>destroyBoxes()</code>.</p>
</div>

<h3>1. Програмний код:</h3>
${renderLab6CodeBlock(CODE_TASK_10)}

<h3>2. Результат виконання у браузері:</h3>
${renderLab6Screenshot('task10-ui.png', 'Рис. 6.11: Згенерована колекція із 6 квадратів (30×30 px … 80×80 px) у div#boxes')}
<p>Жива сторінка: <a href="https://andronovdanilo.github.io/LR_IC-43_Andronov/task-10.html" target="_blank" rel="noopener noreferrer">https://andronovdanilo.github.io/LR_IC-43_Andronov/task-10.html</a></p>`,
  },
  {
    id: 'lab6-conclusions',
    pillLabel: 'ВИСНОВКИ до ЛР №6',
    title: 'Висновки до Лабораторної роботи №6',
    html: `<h2>Висновки до Лабораторної роботи №6</h2>
<div class="info-card">
    <p>Під час виконання лабораторної роботи №6 за Варіантом №1 опрацьовано принципи ООП у JavaScript, навігацію по DOM-дереву, обробку подій та делегування подій:</p>
    <ol>
        <li><strong>Класи ES6 та делегування подій («MandryStay»):</strong> Інкапсульовано логіку модального вікна опису номера в ES6-класі <code>RoomDetailsModal</code> (<code>js/room-modal.js</code>) із приватними полями <code>#</code> та патерном «об'єкт параметрів» у конструкторі. Модуль <code>js/room-modal.js</code> реєструє на контейнері <code>.rooms-flex-grid</code> 1 делегований слухач <code>click</code> (без дублювання слухачів на картках і без конфлікту зі слухачем кошика з <code>js/catalog-cart.js</code>), що підтверджено інспекцією <code>DOMDebugger.getEventListeners</code> у Headless Chrome.</li>
        <li><strong>Ізоляція завдань Таблиці №1 та спільний стиль:</strong> Усі 7 завдань Варіанта №1 (1, 3, 5, 7, 8, 9, 10) винесено на окремі HTML-сторінки зі спільним файлом стилів <code>css/style.css</code> (синхронізованим із <code>style.css</code>) та єдиним скриптом <code>js/lesson-6.js</code>. Така структура виключає побічні ефекти між завданнями (зокрема вплив <code>document.body.style.backgroundColor</code> у Завданні 9 чи глобального слухача <code>window</code> у Завданні 5).</li>
        <li><strong>DOM-навігація, форми та динамічний рендеринг:</strong> Відпрацьовано обхід DOM через <code>firstElementChild</code>, <code>lastElementChild</code> і <code>children</code> (Завдання 7), перехоплення сабміту форми без перезавантаження та очищення через <code>reset()</code> (Завдання 8), керування інлайн-стилями (Завдання 9) і пакетне додавання елементів до DOM за допомогою <code>DocumentFragment</code> (Завдання 10).</li>
        <li><strong>Перевірка:</strong> Автоматичні тести (<code>node --test</code>) та браузерна перевірка в Headless Chrome через CDP підтвердили відсутність помилок у консолі й HTTP 404, точний консольний вивід усіх завдань і завантаження всіх зображень у звіті.</li>
    </ol>
</div>`,
  },
];

const LAB6_RECORD_DATA = {
  labNumber: 6,
  tabLabel: 'Лабораторна №6',
  tabFullLabel: 'Лабораторна робота №6',
  activeByDefault: false,
  variant: 1,
  student: 'Андронов Данило Юрійович',
  group: 'ІС-43',
  links: LAB6_LINKS,
  subtabs: LAB6_SUBTABS,
};

function renderLab6SidebarPills() {
  const buttonsHtml = LAB6_SUBTABS.map(
    (tab, index) =>
      `                <button class="subtab-pill${index === 0 ? ' active' : ''}" data-target="${escapeLab6Html(tab.id)}">${escapeLab6Html(tab.pillLabel)}</button>`
  ).join('\n');

  return `            <!-- Підвкладки для Лабораторної роботи №6 -->
            <div id="lab6-subtabs" class="subtabs-group">
${buttonsHtml}
            </div>`;
}

function renderLab6Sections() {
  return LAB6_SUBTABS.map(
    (tab, index) =>
      `            <section id="${escapeLab6Html(tab.id)}" class="tab-content${index === 0 ? ' active' : ''}">
                ${tab.html}
            </section>`
  ).join('\n\n');
}

function mountLab6Report(doc = typeof document !== 'undefined' ? document : null) {
  if (!doc) return false;

  const sidebar = doc.querySelector('.subtabs-sidebar');
  const displayArea = doc.getElementById('info-display-area') || doc.querySelector('.content-display-area');
  if (!sidebar || !displayArea) return false;

  if (!doc.getElementById('lab6-subtabs')) {
    sidebar.insertAdjacentHTML('beforeend', renderLab6SidebarPills());
  }

  const placeholder = doc.getElementById('other-labs-container');
  const existingFirstSection = doc.getElementById(LAB6_SUBTABS[0].id);
  if (!existingFirstSection) {
    if (placeholder) {
      placeholder.insertAdjacentHTML('beforebegin', renderLab6Sections());
    } else {
      displayArea.insertAdjacentHTML('beforeend', renderLab6Sections());
    }
  }

  return true;
}

if (typeof window !== 'undefined') {
  window.LAB6_RECORD_DATA = LAB6_RECORD_DATA;
  window.renderLab6SidebarPills = renderLab6SidebarPills;
  window.renderLab6Sections = renderLab6Sections;
  window.mountLab6Report = mountLab6Report;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    LAB6_RECORD_DATA,
    LAB6_LINKS,
    LAB6_SUBTABS,
    escapeLab6Html,
    renderLab6CodeBlock,
    renderLab6Screenshot,
    renderLab6SidebarPills,
    renderLab6Sections,
    mountLab6Report,
  };
}
