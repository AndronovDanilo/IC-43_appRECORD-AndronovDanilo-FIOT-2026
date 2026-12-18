'use strict';

/**
 * Модуль інтеграції звіту Персонального проєкту («MandryStay»)
 * у портал IC-43_appRECORD-AndronovDanilo-FIOT-2026.
 * Структура даних і CSS-класи узгоджені з index.html та js/script.js.
 *
 * Виконавець: Андронов Данило Юрійович, група ІС-43 (№1 у списку, Варіант 1).
 */

(() => {
function escapePersonalHtml(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function renderPersonalCodeBlock(rawText) {
  return `<div class="code-container"><pre>${escapePersonalHtml(rawText)}</pre></div>`;
}

const PERSONAL_PROJECT_LINKS = [
  {
    title: 'Репозиторій проєкту на GitHub (IC-43_appWEB-AndronovDanilo-FIOT-2026)',
    url: 'https://github.com/AndronovDanilo/IC-43_appWEB-AndronovDanilo-FIOT-2026',
  },
  {
    title: 'Жива сторінка вебзастосунку (GitHub Pages)',
    url: 'https://andronovdanilo.github.io/IC-43_appWEB-AndronovDanilo-FIOT-2026/',
  },
  {
    title: 'Сторінка опису предметної галузі та бізнес-логіки (description.html)',
    url: 'https://andronovdanilo.github.io/IC-43_appWEB-AndronovDanilo-FIOT-2026/description.html',
  },
  {
    title: 'Сторінка резюме розробника (resume.html)',
    url: 'https://andronovdanilo.github.io/IC-43_appWEB-AndronovDanilo-FIOT-2026/resume.html',
  },
];

const PERSONAL_TREE_TEXT = `IC-43_appWEB-AndronovDanilo-FIOT-2026/
├── index.html                       # Головна сторінка застосунку «MandryStay» (семантичний HTML5 + модальні вікна)
├── description.html                 # Сторінка опису предметного середовища, бізнес-логіки, FR і NFR
├── resume.html                      # Окрема сторінка резюме розробника з адаптивним двоколонковим макетом
├── README.md                        # Документація репозиторію та перелік реалізованих можливостей
├── css/
│   ├── style.css                    # Основні стилі: дизайн-система, таблиці, форми, Flexbox-сітка, адаптив, каталог/кошик
│   ├── auth-modal.css               # Стилізація кнопок шапки та модального вікна авторизації з валідацією
│   └── resume.css                   # Стилізація сторінки резюме (бічна панель 35% + основний таймлайн 65%)
├── js/
│   ├── main.js                      # Перемикач адаптивного бургер-меню (#burger-btn) та закриття на клік по пункту
│   ├── auth-modal.js                # Валідація форми авторизації (validateAuthForm), демо-акаунт та керування модалкою
│   ├── room-modal.js                # ES6-клас RoomDetailsModal із приватними полями (#) та делегуванням кліків
│   └── catalog-cart.js              # Каталог із 9 позицій, пагінація по 3 картки та кошик у localStorage['mandrystay-cart']
├── figma/
│   ├── README_FIGMA.md              # Інструкція з імпорту артбордів у Figma та специфікація UI Kit
│   ├── MandryStay_Figma_Master_Project.svg  # Майстер-полотно з усіма фреймами проєкту
│   ├── 01_Desktop_1440px.svg        # Десктопний фрейм 1440 px
│   ├── 02_Mobile_iPhone14_375px.svg # Мобільний фрейм 375 px (звичайний стан та Drawer)
│   └── 03_Design_System_UI_Kit.svg  # Палітра кольорів, типографіка Inter і стани UI-компонентів
└── images/
    ├── logo.svg                     # Векторний логотип MandryStay
    ├── hero-carpathians.svg         # Панорамна ілюстрація гірського курорту для Hero-секції
    ├── room-standard.svg            # Ілюстрація номера «Стандарт»
    ├── room-deluxe.svg              # Ілюстрація панорамного «Люкса»
    ├── room-chalet.svg              # Ілюстрація «Альпійського шале»
    ├── room-family.svg              # Ілюстрація дворівневого «Сімейного дуплексу»
    ├── room-ecodome.svg             # Ілюстрація глемпінг-купола (GeoDome Eco-Stay)
    ├── room-spavilla.svg            # Ілюстрація приватної SPA-вілли
    ├── tour-hoverla.svg             # Ілюстрація туру «Сходження на Говерлу»
    ├── tour-lviv.svg                # Ілюстрація туру «Вікенд у стародавньому Львові»
    ├── tour-bakota.svg              # Ілюстрація туру «Каньйон Бакота та Дністер»
    ├── figma-mockup-desktop.svg     # Експорт десктопного макета для документації
    ├── figma-mockup-mobile.svg      # Експорт мобільного макета для документації
    ├── figma-design-system.svg      # Експорт дизайн-системи UI Kit
    └── student-photo.png            # Портрет виконавця для сторінки резюме`;

const PERSONAL_SUBTABS = [
  {
    id: 'personal-overview',
    pillLabel: '1–3. Назва, посилання та стек',
    title: 'Персональний проєкт — MandryStay',
    html: `<h2>Персональний проєкт — «MandryStay»</h2>
<div class="info-card">
    <p><strong>1. Назва та виконавець:</strong> <strong>MandryStay</strong> — персональний вебзастосунок онлайн-бронювання готельних номерів, шале та туристичних турів. Виконавець: <strong>Андронов Данило Юрійович</strong>, студент групи <strong>ІС-43</strong> (№1 у списку, <strong>Варіант 1</strong>), індивідуальна розробка з дисципліни «Web-орієнтовані технології. Frontend розробка».</p>
    <p><strong>2. Тема проєкту:</strong> Проєктування та реалізація повного клієнтського вебзастосунку туристичної платформи <strong>«MandryStay»</strong> — від UML Use-Case аналізу та дизайн-системи у Figma до адаптивної верстки, модальних інтерфейсів, пагінації каталогу, валідації форм і збереження кошика у <code>localStorage</code>.</p>
</div>

<h3>2. Посилання на проєкт і живу сторінку:</h3>
<div class="links-card">
    <ul>
${PERSONAL_PROJECT_LINKS.map(
  (item) =>
    `        <li><strong>&bull; ${escapePersonalHtml(item.title)}:</strong> <a href="${escapePersonalHtml(item.url)}" target="_blank" rel="noopener noreferrer">${escapePersonalHtml(item.url)}</a></li>`
).join('\n')}
    </ul>
</div>

<h3>3. Стек технологій проєкту:</h3>
<div style="overflow-x: auto; margin: 12px 0 20px 0;">
    <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
        <thead>
            <tr style="background: #1e3a8a; color: #ffffff;">
                <th style="padding: 10px; border: 1px solid #cbd5e1; text-align: left; width: 220px;">Технологія / напрям</th>
                <th style="padding: 10px; border: 1px solid #cbd5e1; text-align: left;">Інструменти та підходи</th>
                <th style="padding: 10px; border: 1px solid #cbd5e1; text-align: left;">Роль у застосунку</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 700;">Розмітка та семантика</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;"><code>HTML5</code> (<code>&lt;header&gt;</code>, <code>&lt;nav&gt;</code>, <code>&lt;main&gt;</code>, <code>&lt;section&gt;</code>, <code>&lt;article&gt;</code>, <code>&lt;figure&gt;</code>, <code>&lt;dl&gt;</code>, <code>&lt;table&gt;</code> з <code>colspan</code>/<code>rowspan</code>, ARIA)</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Семантична структура головної сторінки, опису логіки (<code>description.html</code>) та резюме (<code>resume.html</code>).</td>
            </tr>
            <tr style="background: #f8fafc;">
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 700;">Стилізація й адаптивність</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;"><code>CSS3</code> (Flexbox, медіа-запити <code>&gt;=1025px</code> / <code>768–1024px</code> / <code>&lt;=767px</code>, псевдокласи, анімації, модульні таблиці <code>css/*.css</code>)</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Єдина палітра (<code>#1E3A8A</code>, <code>#0284C7</code>, <code>#0F172A</code>), триколонкова сітка карток, бургер-меню та модальні діалоги.</td>
            </tr>
            <tr>
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 700;">Клієнтська логіка</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;"><code>Vanilla JS (ES6+)</code> — класи з приватними полями (<code>RoomDetailsModal</code>), делегування подій, чисті функції</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Пагінація каталогу, інтерактивний перегляд деталей номера, валідація форми авторизації та перенесення замовлення у форму.</td>
            </tr>
            <tr style="background: #f8fafc;">
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 700;">Збереження стану</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;"><code>Web Storage API</code> (<code>localStorage['mandrystay-cart']</code>)</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Збереження й нормалізація позицій кошика бронювання, кількості ночей/турів та гостей між перезавантаженнями.</td>
            </tr>
            <tr>
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 700;">UI-дизайн і векторні асети</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;"><code>Figma SVG UI Kit</code> (<code>figma/*.svg</code>) + власні векторні ілюстрації (<code>images/*.svg</code>)</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Десктопний і мобільний прототипи, токени кольорів та оптимізовані SVG-зображення всіх 9 позицій каталогу.</td>
            </tr>
            <tr style="background: #f8fafc;">
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 700;">Хостинг та версіонування</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;"><code>Git</code> + <code>GitHub</code> + <code>GitHub Pages</code></td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Безперервна публікація статичного вебзастосунку за адресою <code>andronovdanilo.github.io</code>.</td>
            </tr>
        </tbody>
    </table>
</div>

<h3>Живий попередній перегляд «MandryStay» (GitHub Pages):</h3>
<div class="preview-box" style="padding: 12px; background: #0f172a; border: 2px solid #334155;">
    <div style="display: flex; justify-content: space-between; align-items: center; padding: 8px 14px; background: #1e293b; border-radius: 6px 6px 0 0; color: #94a3b8; font-size: 12px; flex-wrap: wrap; gap: 8px;">
        <span>&#127760; Жива сторінка персонального проєкту «MandryStay» (HTML5 + CSS3 + ES6+):</span>
        <a href="https://andronovdanilo.github.io/IC-43_appWEB-AndronovDanilo-FIOT-2026/" target="_blank" rel="noopener noreferrer" style="color: #38bdf8; font-weight: bold; text-decoration: none;">andronovdanilo.github.io/IC-43_appWEB-AndronovDanilo-FIOT-2026/</a>
    </div>
    <iframe src="https://andronovdanilo.github.io/IC-43_appWEB-AndronovDanilo-FIOT-2026/" style="width: 100%; height: 680px; border: none; background: #ffffff; border-radius: 0 0 6px 6px;" title="MandryStay — Живий попередній перегляд персонального проєкту" loading="lazy"></iframe>
</div>`,
  },
  {
    id: 'personal-business-logic',
    pillLabel: '4. Опис бізнес-логіки',
    title: '4. Опис бізнес-логіки проєкту MandryStay',
    html: `<h2>4. Опис бізнес-логіки</h2>
<div class="info-card">
    <p><strong>Предметна галузь:</strong> Онлайн-сервіс пошуку, порівняння тарифів і бронювання житла та авторських турів Україною <strong>«MandryStay»</strong>. Застосунок усуває розрізненість туристичних пропозицій, поєднуючи в єдиному інтерфейсі структуровану тарифну сітку, інтерактивний каталог із кошиком, детальні картки зручностей і форму резервації.</p>
</div>

<h3>Ключові бізнес-процеси та реалізовані механізми:</h3>
<ol>
    <li><strong>Каталог із 9 позицій готелів і турів (<code>CATALOG_ITEMS</code>):</strong>
        у файлі <code>js/catalog-cart.js</code> зібрано типізований незмінний каталог (<code>Object.freeze</code>) з <strong>6 варіантів проживання</strong> (<em>«Стандарт»</em> — 2 200 грн/доба, <em>«Панорамний Люкс»</em> — 4 100 грн/доба, <em>«Альпійське шале»</em> — 8 900 грн/доба, <em>«Сімейний дуплекс»</em> — 5 600 грн/доба, <em>«Глемпінг-купол»</em> — 3 400 грн/доба, <em>«SPA-вілла»</em> — 7 400 грн/доба) та <strong>3 авторських турів</strong> (<em>«Сходження на Говерлу»</em> — 3 200 грн, <em>«Вікенд у Львові»</em> — 2 750 грн, <em>«Каньйон Бакота»</em> — 2 950 грн).
    </li>
    <li><strong>Пагінація каталогу по 3 картки на сторінку:</strong>
        чиста функція <code>paginateItems(items, page, ITEMS_PER_PAGE)</code> ділить 9 позицій на 3 сторінки (по 3 картки на кожній). Інтерфейс пагінації містить кнопки <code>Попередня</code> / <code>Наступна</code>, нумеровані сторінки <code>1–3</code> із атрибутом <code>aria-current="page"</code> та інформаційний лічильник <em>«Сторінка X із 3 · Показано A–B із 9»</em>.
    </li>
    <li><strong>Перегляд деталей і швидкий вибір через <code>RoomDetailsModal</code>:</strong>
        клас <code>RoomDetailsModal</code> (<code>js/room-modal.js</code>) використовує єдиний делегований слухач на контейнері <code>.rooms-flex-grid</code>. Натискання на картку, кнопку <em>«Детальніше»</em> або клавіші <code>Enter</code> / <code>Space</code> відкриває діалог із площею, місткістю, тарифом, включеними послугами та списком зручностей. Із модалки користувач може додати позицію до кошика або кнопкою <em>«Обрати для бронювання»</em> автоматично виставити відповідну категорію у формі <code>#room-category-select</code> та прокрутити сторінку до бронювання.
    </li>
    <li><strong>Кошик бронювання зі збереженням у <code>localStorage['mandrystay-cart']</code>:</strong>
        функції <code>loadCart()</code> та <code>saveCart()</code> синхронізують обрані номери й тури з браузерним сховищем (із захистом від пошкодженого JSON та обмеженням діапазону ночей <code>1..30</code> і гостей <code>1..maxGuests</code>). Користувач може змінювати кількість діб/турів і гостей окремо для кожної позиції, видаляти елементи або очищати кошик, миттєво бачити загальну суму й індикатор <code>#header-cart-count</code> у шапці, а кнопкою <em>«Перейти до бронювання»</em> переносити деталізований розрахунок у коментар форми <code>#special-requests</code>.
    </li>
    <li><strong>Авторизація користувача та форма онлайн-бронювання:</strong>
        модальне вікно входу (<code>js/auth-modal.js</code>) перевіряє дані за допомогою <code>validateAuthForm()</code> (валідація email-маски або логіна без пробілів довжиною від 3 символів, пароль від 6 символів), підтримує швидке заповнення демо-акаунтом <code>demo@mandrystay.ua</code> / <code>mandry2026</code>, перемикання видимості пароля й індикацію авторизованого користувача в шапці. Нижче на сторінці розміщено розширену HTML5-форму бронювання (<code>#booking-form</code>) з вибором дат, гостей, категорії, додаткових послуг, способу оплати та порівняльною таблицею тарифів.
    </li>
    <li><strong>Адаптивне бургер-меню та допоміжні сторінки:</strong>
        на екранах завширшки <code>&le; 767px</code> скрипт <code>js/main.js</code> керує кнопкою <code>#burger-btn</code> і випадаючою панеллю <code>.nav-bar-list</code> із плавною анімацією та автоматичним згортанням після вибору посилання. Окремі сторінки <code>description.html</code> (опис домену, FR/NFR) та <code>resume.html</code> (профіль автора) доступні безпосередньо з головної навігації.
    </li>
</ol>`,
  },
  {
    id: 'personal-usecase',
    pillLabel: '5. Use-case діаграма',
    title: '5. Use-case діаграма проєкту MandryStay',
    html: `<h2>5. Use-Case діаграма (діаграма прецедентів) вебзастосунку «MandryStay»</h2>
<div class="info-card">
    <p><strong>Призначення діаграми:</strong> діаграма у нотації <strong>UML 2.x</strong> формалізує межі платформи <strong>«MandryStay»</strong>, визначає ролі взаємодіючих акторів (<em>Гість</em>, <em>Авторизований клієнт</em>, <em>Адміністратор готелю</em>, <em>Платіжний сервіс</em>) та фіксує основні прецеденти від перегляду каталогу й тарифів до оформлення бронювання зі зв'язками успадкування, <code>&laquo;include&raquo;</code> та <code>&laquo;extend&raquo;</code>.</p>
</div>

<figure class="preview-box" style="text-align: center; background: #f8fafc; padding: 20px; border-radius: 12px; margin: 15px 0;">
    <img src="images/lab1-use-case-diagram.svg" alt="Use-Case діаграма (діаграма прецедентів) веб-застосунку MandryStay" style="max-width: 100%; height: auto; border-radius: 8px; box-shadow: 0 6px 20px rgba(15, 23, 42, 0.08);">
    <figcaption style="color: #475569; font-size: 13px; font-weight: 600; margin-top: 12px; margin-bottom: 0;">Рис. ПП.1 — UML Use-Case діаграма вебзастосунку «MandryStay»</figcaption>
</figure>

<h3>Опис акторів системи:</h3>
<ul>
    <li><strong>Гість (Відвідувач):</strong> неавторизований користувач платформи, який переглядає каталог номерів і турів, виконує пошук за датами та напрямком, порівнює тарифи в таблиці, знайомиться з правилами / FAQ та оформлює бронювання без попередньої реєстрації.</li>
    <li><strong>Авторизований клієнт:</strong> зареєстрований користувач, що <em>успадковує</em> усі прецеденти Гостя та додатково проходить авторизацію для керування власними бронюваннями (перегляд історії, зміна дат або скасування).</li>
    <li><strong>Адміністратор готелю:</strong> внутрішній оператор платформи, який авторизується в системі для керування номерним фондом і тарифами, а також для перевірки та підтвердження вхідних заявок.</li>
    <li><strong>Платіжний сервіс:</strong> зовнішня програмна система (еквайринг), що бере участь у прецеденті вибору та проведення оплати при підтвердженні замовлення.</li>
</ul>

<h3>Специфікація прецедентів (Use Cases):</h3>
<div style="overflow-x: auto; margin: 12px 0;">
    <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
        <thead>
            <tr style="background: #1e3a8a; color: #ffffff;">
                <th style="padding: 10px; border: 1px solid #cbd5e1; text-align: left; width: 70px;">Код</th>
                <th style="padding: 10px; border: 1px solid #cbd5e1; text-align: left;">Прецедент (Use Case)</th>
                <th style="padding: 10px; border: 1px solid #cbd5e1; text-align: left;">Актори</th>
                <th style="padding: 10px; border: 1px solid #cbd5e1; text-align: left;">Зміст сценарію</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 700;">UC-01</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 600;">Перегляд каталогу номерів та турів</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Гість, Авторизований клієнт</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Гортання сторінок пагінації (9 позицій по 3 картки) та відкриття детальної картки.</td>
            </tr>
            <tr style="background: #f8fafc;">
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 700;">UC-02</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 600;">Пошук та фільтрація за датами і напрямком</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Гість, Авторизований клієнт</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Задання міста призначення, дат Check-in/Check-out, кількості дорослих і дітей.</td>
            </tr>
            <tr>
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 700;">UC-03</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 600;">Порівняння тарифів у тарифній сітці</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Гість, Авторизований клієнт</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Зіставлення площі, місткості, Wi-Fi, сніданків, SPA та ціни за добу в таблиці.</td>
            </tr>
            <tr style="background: #f8fafc;">
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 700;">UC-04</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 600;">Перегляд правил / FAQ та опису логіки</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Гість, Авторизований клієнт</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Ознайомлення з часом заїзду/виїзду, політикою анулювання, словником і <code>description.html</code>.</td>
            </tr>
            <tr style="background: #eff6ff;">
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 700; color: #1e3a8a;">UC-05</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 700; color: #1e3a8a;">Оформлення бронювання номера (центральний)</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Гість, Авторизований клієнт</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Ключовий процес додавання позицій до кошика та заповнення форми резервації.</td>
            </tr>
            <tr style="background: #f8fafc;">
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 700;">UC-06</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 600;">Вибір додаткових послуг</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Гість (<code>&laquo;extend&raquo;</code> UC-05)</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Опційне включення сніданку, SPA-абонемента, трансферу або розміщення з тваринами.</td>
            </tr>
            <tr>
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 700;">UC-07</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 600;">Валідація контактних даних</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Система (<code>&laquo;include&raquo;</code> UC-05)</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Обов'язкова перевірка ПІБ, email, телефону та підтвердження правил перед відправкою.</td>
            </tr>
            <tr style="background: #f8fafc;">
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 700;">UC-08</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 600;">Вибір способу та проведення оплати</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Платіжний сервіс (<code>&laquo;include&raquo;</code> UC-05)</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Вибір картки, Apple/Google Pay чи оплати на рецепції та проведення транзакції.</td>
            </tr>
            <tr>
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 700;">UC-09</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 600;">Генерація цифрового ваучера</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Система (<code>&laquo;include&raquo;</code> UC-05)</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Формування електронного підтвердження броні з деталями замовлення.</td>
            </tr>
            <tr style="background: #f8fafc;">
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 700;">UC-10..13</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 600;">Авторизація, кабінет клієнта й адміністрування</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Авторизований клієнт, Адміністратор</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Вхід у систему, керування власними заявками, оновлення тарифів і підтвердження броней.</td>
            </tr>
        </tbody>
    </table>
</div>`,
  },
  {
    id: 'personal-requirements',
    pillLabel: '6. Функціональні та нефункціональні вимоги',
    title: '6. Функціональні та нефункціональні вимоги',
    html: `<h2>6. Функціональні та нефункціональні вимоги</h2>
<div class="info-card">
    <p>Вимоги до застосунку <strong>«MandryStay»</strong> об'єднують базову специфікацію предметної галузі (<code>description.html</code>) та інтерактивну функціональність, додану протягом усіх етапів фронтенд-розробки (адаптивна навігація, модальні вікна, пагінація каталогу і кошик у <code>localStorage</code>).</p>
</div>

<h3>6.1. Функціональні вимоги (ФВ-1 – ФВ-6):</h3>
<div style="overflow-x: auto; margin: 12px 0 22px 0;">
    <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
        <thead>
            <tr style="background: #1e3a8a; color: #ffffff;">
                <th style="padding: 10px; border: 1px solid #cbd5e1; text-align: left; width: 75px;">Код</th>
                <th style="padding: 10px; border: 1px solid #cbd5e1; text-align: left; width: 220px;">Підсистема</th>
                <th style="padding: 10px; border: 1px solid #cbd5e1; text-align: left;">Опис функціональної вимоги</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 700;">ФВ-1</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 600;">Наскрізна й адаптивна навігація</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Забезпечувати переходи між розділами головної сторінки (<code>#about</code>, <code>#booking-form</code>, <code>#rooms-catalog</code>, <code>#cart-section</code>, <code>#pricing-table</code>, <code>#advantages</code>, <code>#faq</code>) та сторінками <code>resume.html</code> і <code>description.html</code>, з перетворенням на мобільне бургер-меню при ширині &le; 767px.</td>
            </tr>
            <tr style="background: #f8fafc;">
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 700;">ФВ-2</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 600;">Пагінований каталог і деталі номера</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Відображати 9 позицій (6 номерів/шале/вілл і 3 тури) по 3 картки на сторінку з кнопками навігації 1–3 та відкривати модальне вікно <code>RoomDetailsModal</code> з повною характеристикою об'єкта.</td>
            </tr>
            <tr>
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 700;">ФВ-3</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 600;">Кошик бронювання у <code>localStorage</code></td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Дозволяти додавання/видалення позицій, регулювання кількості діб/турів (<code>1..30</code>) і гостей, автоматичний перерахунок суми, оновлення бейджа в шапці та збереження стану в ключі <code>mandrystay-cart</code>.</td>
            </tr>
            <tr style="background: #f8fafc;">
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 700;">ФВ-4</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 600;">Інтерактивна форма бронювання</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Надавати поля вибору міста, дат, гостей, категорії номера (з групуванням <code>&lt;optgroup&gt;</code>), додаткових послуг, способу оплати та коментарів з автоматичним заповненням із кошика чи модалки номера.</td>
            </tr>
            <tr>
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 700;">ФВ-5</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 600;">Авторизація з валідацією</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Відкривати модальне вікно входу з перевіркою email/логіна і пароля (<code>validateAuthForm</code>), відображенням повідомлень про помилки, підстановкою демо-користувача та перемикачем видимості пароля.</td>
            </tr>
            <tr style="background: #f8fafc;">
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 700;">ФВ-6</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 600;">Тарифна сітка, списки правил і резюме</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Відображати порівняльну таблицю цін (<code>colspan</code>, <code>rowspan</code>, підсумковий рядок), правила перебування та словник термінів (<code>dl/dt/dd</code>), а також сторінку резюме розробника.</td>
            </tr>
        </tbody>
    </table>
</div>

<h3>6.2. Нефункціональні вимоги (НФВ-1 – НФВ-5):</h3>
<div style="overflow-x: auto; margin: 12px 0;">
    <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
        <thead>
            <tr style="background: #0f172a; color: #ffffff;">
                <th style="padding: 10px; border: 1px solid #cbd5e1; text-align: left; width: 75px;">Код</th>
                <th style="padding: 10px; border: 1px solid #cbd5e1; text-align: left; width: 220px;">Критерій якості</th>
                <th style="padding: 10px; border: 1px solid #cbd5e1; text-align: left;">Вимога та спосіб реалізації</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 700;">НФВ-1</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 600;">Семантична валідність HTML5</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Дотримання специфікації W3C HTML5 із використанням структурних тегів <code>&lt;header&gt;</code>, <code>&lt;nav&gt;</code>, <code>&lt;main&gt;</code>, <code>&lt;section&gt;</code>, <code>&lt;article&gt;</code>, <code>&lt;aside&gt;</code>, <code>&lt;footer&gt;</code>, <code>&lt;address&gt;</code>.</td>
            </tr>
            <tr style="background: #f8fafc;">
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 700;">НФВ-2</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 600;">Доступність (Accessibility, a11y)</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Прив'язка <code>&lt;label for&gt;</code> до всіх полів, атрибути <code>alt</code> і <code>title</code> для SVG, <code>role="dialog"</code>, <code>aria-modal="true"</code>, <code>aria-live="polite"</code>, керування модалками з клавіатури (<code>Enter</code>, <code>Space</code>, <code>Escape</code>) та повернення фокуса.</td>
            </tr>
            <tr>
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 700;">НФВ-3</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 600;">Адаптивність та кросбраузерність</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Коректна робота у сучасних браузерах на десктопах (3 колонки карток), планшетах (2 колонки, <code>768–1024px</code>) і смартфонах (1 колонка + горизонтальна прокрутка таблиці, <code>&le;767px</code>).</td>
            </tr>
            <tr style="background: #f8fafc;">
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 700;">НФВ-4</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 600;">Продуктивність та автономність</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Нульові зовнішні бібліотеки або бекенд-залежності, легкі векторні SVG-ілюстрації та економне делегування подій замість множинних слухачів на кожній картці.</td>
            </tr>
            <tr>
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 700;">НФВ-5</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 600;">Модульність і тестованість JS</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Поділ сценаріїв на незалежні модулі (<code>main.js</code>, <code>auth-modal.js</code>, <code>room-modal.js</code>, <code>catalog-cart.js</code>) з експортом чистих функцій у <code>module.exports</code> та захистом від XSS через <code>escapeHtml()</code>.</td>
            </tr>
        </tbody>
    </table>
</div>`,
  },
  {
    id: 'personal-structure',
    pillLabel: '7. Файлова структура проєкту',
    title: '7. Файлова структура проєкту MandryStay',
    html: `<h2>7. Файлова структура проєкту</h2>
<div class="info-card">
    <p>Репозиторій <code>IC-43_appWEB-AndronovDanilo-FIOT-2026</code> організовано як чистий статичний вебпроєкт без збірника: HTML-документи розміщено в корені, стилі — у <code>css/</code>, інтерактивні JS-модулі — у <code>js/</code>, дизайн-макети — у <code>figma/</code>, а оптимізовані SVG-асети — у <code>images/</code>.</p>
</div>

<h3>Дерево каталогів і файлів проєкту:</h3>
${renderPersonalCodeBlock(PERSONAL_TREE_TEXT)}

<h3>Призначення каталогів та ключових файлів:</h3>
<div style="overflow-x: auto; margin: 12px 0;">
    <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
        <thead>
            <tr style="background: #1e3a8a; color: #ffffff;">
                <th style="padding: 10px; border: 1px solid #cbd5e1; text-align: left; width: 210px;">Шлях</th>
                <th style="padding: 10px; border: 1px solid #cbd5e1; text-align: left;">Призначення у системі</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td style="padding: 8px; border: 1px solid #cbd5e1;"><code>index.html</code></td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Головна сторінка платформи з навігацією, Hero-банером, формою бронювання, сіткою каталогу, кошиком, тарифною таблицею, правилами, FAQ і двома модальними вікнами.</td>
            </tr>
            <tr style="background: #f8fafc;">
                <td style="padding: 8px; border: 1px solid #cbd5e1;"><code>description.html</code>, <code>resume.html</code></td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Допоміжні сторінки документації домену (FR/NFR, сценарії) та професійного резюме студента-розробника.</td>
            </tr>
            <tr>
                <td style="padding: 8px; border: 1px solid #cbd5e1;"><code>css/</code></td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Три модульні таблиці стилів: основна тема і RWD (<code>style.css</code>), оверлей авторизації (<code>auth-modal.css</code>) та двоколонкове резюме (<code>resume.css</code>).</td>
            </tr>
            <tr style="background: #f8fafc;">
                <td style="padding: 8px; border: 1px solid #cbd5e1;"><code>js/</code></td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Чотири автономні ES6+ скрипти для мобільної навігації, авторизації, модалки деталей номера та пагінації з кошиком у <code>localStorage</code>.</td>
            </tr>
            <tr>
                <td style="padding: 8px; border: 1px solid #cbd5e1;"><code>figma/</code> та <code>images/</code></td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Векторні артборди Figma (Desktop 1440px, Mobile 375px, UI Kit), логотип, панорама Карпат та індивідуальні SVG-ілюстрації всіх 9 карток каталогу.</td>
            </tr>
        </tbody>
    </table>
</div>`,
  },
  {
    id: 'personal-modules',
    pillLabel: '8. Опис модулів кодової бази',
    title: '8. Опис модулів кодової бази MandryStay',
    html: `<h2>8. Опис модулів кодової бази</h2>
<div class="info-card">
    <p>Кожен модуль JavaScript і CSS у проєкті <strong>«MandryStay»</strong> відповідає за чітко окреслену зону інтерфейсу, не створює глобальних конфліктів і підтримує послідовне розширення функціональності.</p>
</div>

<h3>8.1. Модулі JavaScript (<code>js/</code>):</h3>
<ul>
    <li><strong><code>js/main.js</code> (Адаптивна навігація, 20 рядків):</strong>
        після події <code>DOMContentLoaded</code> знаходить кнопку <code>#burger-btn</code> і список навігації <code>.nav-bar-list</code>. По кліку на кнопку перемикає клас <code>active</code> (що запускає CSS-трансформацію трьох смужок у хрестик та виїзд мобільного меню), а при натисканні будь-якого посилання всередині меню автоматично прибирає клас <code>active</code>.
    </li>
    <li><strong><code>js/auth-modal.js</code> (Модальна авторизація, 178 рядків):</strong>
        містить об'єкт демонстраційного облікового запису <code>DEMO_AUTH_ACCOUNT</code> (<code>demo@mandrystay.ua</code> / <code>mandry2026</code>), чисту функцію валідації <code>validateAuthForm(fields)</code> (перевіряє непорожній ідентифікатор, регулярний вираз email або довжину логіна &ge; 3 символів без пробілів, довжину пароля &ge; 6 символів) та ініціалізатор <code>initAuthModal()</code>. Забезпечує відкриття/закриття діалогу (клік по фону, <code>Escape</code>, блокування скролу <code>body</code>), кнопку автозаповнення демо-даних, перемикач видимості пароля, підсвічування полів класами <code>is-invalid</code> / <code>is-valid</code> та оновлення кнопки шапки у формат <code>Гість: &lt;identifier&gt;</code>.
    </li>
    <li><strong><code>js/room-modal.js</code> (Делегування та ES6-клас деталей номера, 418 рядків):</strong>
        визначає резервний довідник <code>ROOM_CATALOG</code> і інкапсульований ES6-клас <code>RoomDetailsModal</code> з приватними полями (<code>#container</code>, <code>#overlay</code>, <code>#catalog</code>, <code>#lastTrigger</code>, <code>#isBound</code> тощо). Метод <code>bindEvents()</code> вішає єдиний делегований обробник <code>click</code> та <code>keydown</code> (<code>Enter</code> / <code>Space</code>) на контейнер <code>.rooms-flex-grid</code>, ігноруючи кліки по кнопці <code>[data-add-to-cart]</code>. Методи <code>open(roomId, trigger)</code> та <code>close()</code> заповнюють DOM-вузли модалки, управляють фокусом і <code>Escape</code>, а обробники футера дозволяють додати об'єкт у кошик (<code>window.MandryCatalogCart.addItem</code>) або вибрати його у <code>#room-category-select</code> з прокруткою до <code>#booking-form</code>.
    </li>
    <li><strong><code>js/catalog-cart.js</code> (Каталог із пагінацією та кошик у <code>localStorage</code>, 839 рядків):</strong>
        містить заморожений масив <code>CATALOG_ITEMS</code> з 9 об'єктів та індекс <code>CATALOG_MAP</code>. Надає чисті тестовані функції: <code>formatPriceUah()</code>, <code>clampInt()</code>, <code>paginateItems(items, page, 3)</code>, <code>loadCart()</code>, <code>saveCart()</code> (ключ <code>mandrystay-cart</code>), <code>addItemToCart()</code>, <code>updateCartItem()</code>, <code>removeItemFromCart()</code>, <code>calculateCartTotals()</code> та захищене екранування <code>escapeHtml()</code>. Функція <code>initCatalogAndCart()</code> налаштовує делегування подій на сітці каталогу, кнопках пагінації <code>#catalog-pagination</code>, степерах кількості/гостей у <code>#cart-items-list</code>, кнопці очищення й кнопці перенесення всього замовлення у форму бронювання, експортуючи публічний API <code>window.MandryCatalogCart</code>.
    </li>
</ul>

<h3>8.2. Таблиці стилів CSS (<code>css/</code>):</h3>
<ul>
    <li><strong><code>css/style.css</code> (1 183 рядки):</strong>
        реалізує повний візуальний шар проєкту: скидання боксової моделі, тегові та класові селектори шапки з градієнтом (<code>#0f172a &rarr; #1e3a8a &rarr; #0284c7</code>), оформлення тарифної таблиці зі смугастими рядками (<code>tbody tr:nth-child(even)</code>) і hover-підсвічуванням, стилі форм і фокус-рамок, адаптивну Flexbox-сітку <code>.rooms-flex-grid</code> (3 колонки &ge; 1025px, 2 колонки у діапазоні <code>768–1024px</code>, 1 колонка &le; 767px), анімовану бургер-кнопку та мобільне меню <code>slideDown</code>, а також усі класи модального вікна <code>.room-modal-*</code>, пагінації <code>.catalog-pagination</code> і кошика <code>#cart-section</code>.
    </li>
    <li><strong><code>css/auth-modal.css</code> (297 рядків):</strong>
        описує групу кнопок шапки <code>.header-auth-controls</code>, напівпрозорий оверлей авторизації <code>.auth-modal-overlay</code> із розмиттям фону (<code>backdrop-filter: blur(4px)</code>), плавну появу <code>authModalSlideIn</code>, підказку демо-доступу <code>.auth-demo-hint</code> (із перебудовою в стовпчик на екранах <code>&le; 767px</code>), візуальні стани валідації <code>.is-invalid</code> / <code>.is-valid</code> та банери статусу <code>.auth-modal-status</code>.
    </li>
    <li><strong><code>css/resume.css</code> (209 рядків):</strong>
        забезпечує оформлення сторінки <code>resume.html</code>: Flexbox-контейнер <code>.resume-wrapper</code> (максимальна ширина <code>900px</code>), темну бічну панель <code>.resume-sidebar</code> (35% ширини, круглий аватар, контакти та теги навичок <code>.skill-tag</code>), основну секцію <code>.resume-main</code> (65% ширини, хронологічний таймлайн освіти і проєкту) та адаптивний перехід у 1 колонку при ширині <code>&le; 768px</code>.
    </li>
</ul>`,
  },
  {
    id: 'personal-conclusions',
    pillLabel: '9. Висновки',
    title: '9. Висновки до персонального проєкту',
    html: `<h2>9. Висновки</h2>
<div class="info-card">
    <p>У ході індивідуальної розробки персонального вебзастосунку <strong>«MandryStay»</strong> (<code>IC-43_appWEB-AndronovDanilo-FIOT-2026</code>) пройдено повний цикл створення сучасного клієнтського вебпродукту:</p>
    <ol>
        <li><strong>Системне проєктування та UX-макетування:</strong> Виконано аналіз предметної галузі онлайн-бронювання, сформовано UML Use-Case діаграму з 4 акторами і 13 прецедентами, описано 6 функціональних та 5 нефункціональних вимог, а також розроблено єдину дизайн-систему й адаптивні макети Desktop (1440px) та Mobile (375px) у Figma.</li>
        <li><strong>Семантична та адаптивна верстка:</strong> Побудовано валідну розмітку HTML5 (<code>index.html</code>, <code>description.html</code>, <code>resume.html</code>) зі складною тарифною таблицею, доступною формою бронювання й навігацією, доповнену стилізацією на Flexbox і медіа-запитах із коректним масштабуванням під десктопи, планшети та смартфони.</li>
        <li><strong>Модульна інтерактивність на Vanilla JS (ES6+):</strong> Реалізовано бургер-меню, клієнтську валідацію форми авторизації, інкапсульований клас <code>RoomDetailsModal</code> із делегуванням подій, пагінацію каталогу з 9 позицій по 3 картки та постійний кошик бронювання у <code>localStorage['mandrystay-cart']</code>.</li>
        <li><strong>Практична готовність і розгортання:</strong> Застосунок не залежить від зовнішніх бібліотек чи серверної частини, захищений від XSS через екранування рендера та успішно опублікований на GitHub Pages як самостійна вебплатформа.</li>
    </ol>
</div>`,
  },
];

const PERSONAL_PROJECT_RECORD_DATA = {
  labId: 'personal',
  tabLabel: 'Персональний проєкт',
  tabFullLabel: 'Персональний проєкт (MandryStay)',
  activeByDefault: false,
  projectTitle: 'MandryStay — Сервіс онлайн-бронювання готелів і турів',
  student: 'Андронов Данило Юрійович',
  group: 'ІС-43',
  variant: 1,
  links: PERSONAL_PROJECT_LINKS,
  subtabs: PERSONAL_SUBTABS,
};

function renderPersonalProjectSidebarPills() {
  const buttonsHtml = PERSONAL_SUBTABS.map(
    (tab, index) =>
      `                <button class="subtab-pill${index === 0 ? ' active' : ''}" data-target="${escapePersonalHtml(tab.id)}">${escapePersonalHtml(tab.pillLabel)}</button>`
  ).join('\n');

  return `            <!-- Підвкладки для Персонального проєкту (MandryStay) -->
            <div id="personal-subtabs" class="subtabs-group" style="display: none;">
${buttonsHtml}
            </div>`;
}

function renderPersonalProjectSections() {
  return PERSONAL_SUBTABS.map(
    (tab, index) =>
      `            <section id="${escapePersonalHtml(tab.id)}" class="tab-content${index === 0 ? ' active' : ''}">
                ${tab.html}
            </section>`
  ).join('\n\n');
}

function mountPersonalProjectReport(doc = typeof document !== 'undefined' ? document : null) {
  if (!doc) return false;

  const sidebar = doc.querySelector('.subtabs-sidebar');
  const displayArea = doc.getElementById('info-display-area') || doc.querySelector('.content-display-area');
  if (!sidebar || !displayArea) return false;

  if (!doc.getElementById('personal-subtabs')) {
    sidebar.insertAdjacentHTML('beforeend', renderPersonalProjectSidebarPills());
  }

  const placeholder = doc.getElementById('other-labs-container');
  const existingFirstSection = doc.getElementById(PERSONAL_SUBTABS[0].id);
  if (!existingFirstSection) {
    if (placeholder) {
      placeholder.insertAdjacentHTML('beforebegin', renderPersonalProjectSections());
    } else {
      displayArea.insertAdjacentHTML('beforeend', renderPersonalProjectSections());
    }
  }

  return true;
}

if (typeof window !== 'undefined') {
  window.PERSONAL_PROJECT_RECORD_DATA = PERSONAL_PROJECT_RECORD_DATA;
  window.renderPersonalProjectSidebarPills = renderPersonalProjectSidebarPills;
  window.renderPersonalProjectSections = renderPersonalProjectSections;
  window.mountPersonalProjectReport = mountPersonalProjectReport;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    PERSONAL_PROJECT_RECORD_DATA,
    PERSONAL_PROJECT_LINKS,
    PERSONAL_SUBTABS,
    escapePersonalHtml,
    renderPersonalCodeBlock,
    renderPersonalProjectSidebarPills,
    renderPersonalProjectSections,
    mountPersonalProjectReport,
  };
}
})();
