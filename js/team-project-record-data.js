'use strict';

/**
 * Модуль інтеграції звіту Командного проєкту («Team SpaceOooops»)
 * у портал IC-43_appRECORD-AndronovDanilo-FIOT-2026.
 * Структура даних і CSS-класи узгоджені з index.html та js/script.js.
 *
 * Учасник команди: Андронов Данило Юрійович, група ІС-43 (Team Lead).
 */

(() => {
function escapeTeamHtml(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function renderTeamCodeBlock(rawText) {
  return `<div class="code-container"><pre>${escapeTeamHtml(rawText)}</pre></div>`;
}

function formatInlineTeamText(rawText) {
  return escapeTeamHtml(rawText).replace(/`([^`]+)`/g, '<code>$1</code>');
}

const TEAM_PROJECT_LINKS = [
  {
    title: 'Репозиторій проєкту на GitHub',
    url: 'https://github.com/Kulunchick/SpaceOooops',
  },
  {
    title: 'Жива веб-сторінка гри (GitHub Pages)',
    url: 'https://kulunchick.github.io/SpaceOooops/',
  },
  {
    title: 'Демо-відео проєкту (YouTube, 30 с)',
    url: 'https://youtu.be/p-rJV9GkExQ',
  },
  {
    title: 'Сторінка команди на NASA Space Apps Challenge 2026',
    url: 'https://www.spaceappschallenge.org/2026/find-a-team/spaceoooops/',
  },
];

const TEAM_MEMBERS_ROLES = [
  {
    num: '5.1',
    role: 'Team Lead',
    name: 'Андронов Данило',
    area: 'Координація команди та інтеграція',
    details: 'Координація команди, планування етапів, розподіл задач, архітектурний нагляд, контроль якості релізу (CI/CD) та супровід подання й захисту проєкту.',
    extendedBullets: [
      {
        title: 'Планування та координація команди (6 учасників)',
        text: 'Формування дорожньої карти хакатону й семестрового проєкту, декомпозиція задач між напрямками (`sim`, `scene`, `ui`, `data`, `bridge`, `e2e`), синхронізація щоденних ітерацій, пріоритезація черги задач та оперативне зняття технічних блокерів між підсистемами.',
      },
      {
        title: 'Управління обсягом робіт і дедлайнами (Scope & Delivery)',
        text: 'Визначення MVP-критеріїв для всіх 4 фаз гри (`Design`, `Launch Review`, `Run`, `Debrief`), балансування скоупу й пріоритезація ключових фіч (`Solo` / `Team` режим на 2–4 ролі, 7 сценаріїв, `Real-Mission Match`, `History` у `localStorage`, `Share`-посилання `#share=v1...`) з контролем відповідності умовам 2026 NASA Space Apps Challenge.',
      },
      {
        title: 'Крос-модульна інтеграція та архітектурний контроль',
        text: 'Узгодження міжмодульних контрактів і ADR (`docs/adr/0001–0003`) між чистим Rust-ядром (`src/sim/` із `SplitMix64` PRNG), декларативною специфікацією 3D-сцени (`src/scene/` -> `SceneSpec` JSON), клієнтським інтерфейсом на Leptos 0.8 (`src/ui/`) і JS-мостом (`js/bridge/` на Three.js 0.186.1) для збереження детермінованості симуляції та повної незалежності від бекенду.',
      },
      {
        title: 'Контроль якості, CI/CD та реліз-менеджмент',
        text: 'Нагляд за пайплайном `.github/workflows/deploy.yml`: проходження нативних тестів `cargo test` (включно з `tests/sweep.rs` і `tests/credits.rs`) та браузерних smoke-тестів Playwright (`e2e/`), верифікація релізної збірки `trunk build --release --public-url /SpaceOooops/`, перевірка адаптивності й доступності (`WebGL fallback`, `Low/High Graphics`, `Reduced Motion`, шрифт `Atkinson Hyperlegible`) перед публікацією на GitHub Pages.',
      },
      {
        title: 'Документація, подання та захист проєкту',
        text: 'Координація підготовки технічної й користувацької документації (`README.md`, `GLOSSARY.md`), матеріалів подання на хакатон (`task/submission/FIELDS.md`, 30-секундне демо-відео), фінальна перевірка звітного порталу (`IC-43_appRECORD-AndronovDanilo-FIOT-2026`) та організація підготовки команди до презентації й захисту.',
      },
    ],
  },
  {
    num: '5.2',
    role: 'Scrum Master + Архітектор проєкту',
    name: 'Красовський Микола',
    area: 'Архітектура sim / scene / ui та ADR',
    details: 'Організація процесу розробки, проєктування архітектури sim / scene / ui, ведення ADR-документації (docs/adr/0001–0003), інтеграція WASM + Three.js через SceneSpec.',
  },
  {
    num: '5.3',
    role: 'Frontend Developer (Leptos UI & Styles)',
    name: 'Калачук Микита',
    area: 'src/ui/, style/*.css, GitHub Pages',
    details: 'Розробка екранів і компонентів у src/ui/, таблиць стилів style/*.css, інтерактивного HUD і панелей індикаторів, адаптивність до мобільної ширини, деплой на GitHub Pages.',
  },
  {
    num: '5.4',
    role: 'Simulation & Game Logic Engineer (Rust sim)',
    name: 'Коротаєв Михайло',
    area: 'src/sim/, бюджети, Run, скоринг',
    details: 'Реалізація чистого Rust-ядра src/sim/: розрахунок 5 ресурсних бюджетів, правила Launch Review, детермінована покрокова симуляція Run, події з RNG, скоринг, причини та Real-Mission Match.',
  },
  {
    num: '5.5',
    role: '3D Graphics & Scene Developer (Three.js & Bridge)',
    name: 'Волошин Артем',
    area: 'js/bridge/, src/scene/, 3D-апарат і fallback',
    details: 'Розробка 3D-рендерера js/bridge/ на Three.js 0.186.1 та специфікації сцени src/scene/: процедурна 3D-модель космічного апарата, Земля, орбіта, стартовий майданчик, ефекти подій і fallback без WebGL.',
  },
  {
    num: '5.6',
    role: 'QA Engineer, Data & Content Lead',
    name: 'Савенко Анастасія',
    area: 'data/*.toml, NASA-джерела, тести та демо',
    details: 'Підготовка та верифікація каталогів data/*.toml, перевірка NASA та партнерських джерел, покриття тестами cargo test + Playwright (e2e/), підготовка демо-матеріалів і текстів подання.',
  },
];

const PROJECT_TREE_TEXT = `SpaceOooops/
├── .github/workflows/
│   └── deploy.yml                   # CI/CD: cargo test -> trunk build -> Playwright e2e -> GitHub Pages
├── .gitignore
├── Cargo.toml                       # Крейт spaceooops (lib) + spaceooops-app (bin), Leptos 0.8.23 CSR
├── Cargo.lock
├── Trunk.toml                       # Збірка та dev-сервер WASM (trunk serve / trunk build)
├── index.html                       # Коренева HTML-сторінка для Trunk
├── GLOSSARY.md                      # Єдиний глосарій термінів домену
├── README.md                        # Опис гри, стек, джерела NASA, інструкції запуску й тестів
├── assets/
│   ├── favicon.svg
│   ├── audio/                       # CC0 музика та SFX (click, snap, launch, vote-go/nogo)
│   ├── fonts/
│   │   ├── atkinson-hyperlegible/   # Основний шрифт підвищеної читабельності (OFL 1.1)
│   │   └── russo-one/               # Дисплейний шрифт заголовків (OFL 1.1)
│   └── images/
│       ├── fallback-earth.svg       # Статичний фон за відсутності WebGL
│       └── scenarios/*.svg          # Ілюстрації до 7 сценаріїв місій
├── data/                            # 14 TOML-файлів із числами гри та посиланнями на джерела
│   ├── scenarios.toml               # 7 сценаріїв (3 Ангола + 4 країни-партнери Space Apps)
│   ├── instruments.toml             # 9 наукових приладів (fit під сценарії, маса, потужність, дані)
│   ├── components.toml              # Конструкції (CubeSat 3U..SmallSat 100 kg), панелі, батареї, ACS, OBC, зв'язок
│   ├── orbits.toml                  # 3 орбіти (400 km LEO, 600 km SSO, GEO)
│   ├── launch_vehicles.toml         # 6 класів ракет-носіїв із вантажопідйомністю та вартістю
│   ├── events.toml                  # Каталог випадкових подій (real, lucky, Unexplained)
│   ├── objectives.toml              # Personal Objectives для 4 ролей команди
│   ├── real_missions.toml           # 13 реальних космічних місій для Real-Mission Match
│   ├── causes.toml                  # Шаблони пояснень причин успіху/відмови у Debrief
│   ├── review.toml                  # Пороги попереджень і глибини розряду батареї
│   ├── run.toml                     # Параметри добової симуляції польоту
│   ├── scoring.toml                 # Ваги підрахунку Score
│   ├── glossary.toml                # Внутрішньоігрові підказки «why it matters»
│   └── credits.toml                 # Облік зовнішніх асетів, ліцензій і декларація AI
├── docs/adr/                        # Architectural Decision Records
│   ├── 0001-leptos-dom-ui-not-game-engine.md
│   ├── 0002-no-backend-local-team-play.md
│   └── 0003-threejs-scene-behind-leptos-dom.md
├── js/bridge/                       # Тонкий JS-міст для Three.js 0.186.1 та Web Audio (16 модулів)
│   ├── index.js                     # Ініціалізація WebGLRenderer, цикл кадрів, apply(sceneSpec)
│   ├── camera.js                    # Плавні перельоти камери між Shot-ами та пропуск по кліку
│   ├── earth.js / land.js           # Low-poly глобус, континенти, хмари, підсвічування країни
│   ├── markers.js                   # Піни сценаріїв на поверхні Землі
│   ├── hangar.js / spacecraft.js    # Сцена збірки апарата в ангарі з обраних деталей
│   ├── pad.js / rocket.js           # Стартовий майданчик, ракета-носій, лампи Go/No-Go та старт
│   ├── orbit.js                     # 3D-орбіта, положення апарата та тінь Землі
│   ├── effects.js / event_effects.js / star_models.js  # Ефекти подій і моделі зірок/станцій
│   ├── debrief.js                   # Візуалізація долі апарата (Hero, Tumbling, Dark, Reentry, Adrift)
│   ├── palette.js                   # Єдина палітра кольорів low-poly сцени
│   └── audio.js                     # Кліки UI, фонова музика та ігрові звукові cues
├── vendor/three/                    # Локально зафіксована (vendored) бібліотека Three.js 0.186.1 (MIT)
│   ├── three.module.js
│   ├── three.core.js
│   └── LICENSE
├── src/
│   ├── lib.rs                       # Чиста бібліотека: sim, scene, settings, credits (без UI/web-залежностей)
│   ├── main.rs                      # Точка входу WASM-застосунку, монтування Leptos App
│   ├── credits.rs / settings.rs     # Модель джерел/ліцензій і збережених налаштувань Graphics/Motion
│   ├── sim/                         # Чисте ядро симуляції (21 файл, тестується через cargo test)
│   │   ├── mod.rs                   # Реекспорт публічного API симулятора
│   │   ├── catalog.rs               # Завантаження та індексація TOML-каталогу
│   │   ├── design.rs / resources.rs / design_facts.rs
│   │   ├── review.rs                # 5 індикаторів (Gauges), жорсткі порушення та попередження
│   │   ├── run.rs / rng.rs          # Покрокова симуляція польоту по днях та SplitMix64 PRNG
│   │   ├── events.rs / event_catalog.rs / event_plan.rs / event_flow.rs / event_effects.rs / event_debrief.rs
│   │   ├── decisions.rs             # Інтерактивні питання подій, gamble-ставки та дефолтні рішення
│   │   ├── debrief.rs / causes.rs   # Підсумок польоту (RunStats, Debrief) і причини
│   │   ├── score.rs                 # Калькуляція Score по рядках
│   │   ├── objectives.rs            # Перевірка Personal Objectives кожної ролі
│   │   ├── real_mission.rs          # Підбір найближчої реальної місії з 13 еталонів
│   │   └── share.rs                 # Кодування й декодування #share=v1... URL-посилань
│   ├── scene/                       # Декларативна специфікація 3D-сцени (10 файлів, чистий Rust)
│   │   ├── mod.rs                   # SceneInputs -> SceneSpec JSON
│   │   ├── shot.rs / markers.rs / cues.rs
│   │   ├── hangar.rs / spacecraft.rs / pad.rs / orbit.rs / effects.rs / debrief.rs
│   └── ui/                          # Клієнтський UI на Leptos 0.8 CSR
│       ├── mod.rs / state.rs / storage.rs / settings_widget.rs
│       ├── title.rs / sources.rs / scenario_select.rs / brief.rs / team_setup.rs / team.rs
│       ├── design.rs / science_tab.rs / spacecraft_tab.rs / launch_orbit_tab.rs / budget_comms_tab.rs
│       ├── gauges.rs / cost_table.rs / option_card.rs / tier_select.rs / role_banner.rs / hints.rs / info_tip.rs
│       ├── launch_review.rs / go_no_go.rs
│       ├── scene_bridge.rs / audio_bridge.rs / share.rs / history.rs / history_store.rs
│       ├── run/                     # mod.rs, playback.rs, orbit_view.rs, dashboards.rs, decision_prompt.rs, event_log.rs
│       └── debrief/                 # mod.rs, verdict.rs, stats.rs, score.rs, causes.rs, decisions.rs, events.rs, objectives.rs, real_mission.rs, compare.rs, actions.rs
├── style/                           # Модульні CSS-файли інтерфейсу (16 файлів)
│   ├── main.css / skin.css          # Токени кольорів, типографіка, low-poly панелі й кнопки
│   └── title.css / scenario.css / team.css / design.css / hangar.css / pad.css / run.css / run-scene.css / debrief.css / ...
├── tests/                           # 25+ файлів інтеграційних тестів Rust (cargo test, включно з tests/sweep.rs і tests/credits.rs)
├── e2e/                             # Playwright браузерні smoke-тести (WebGL + fallback + мобільна ширина)
│   ├── playwright.config.js / package.json / serve.mjs
│   └── tests/ (*.webgl.spec.js, *.fallback.spec.js, phone.*.spec.js)
└── task/submission/                 # Матеріали подання на NASA Space Apps Challenge (FIELDS.md, description.html, images/, video/)`;

const TEAM_SUBTABS = [
  {
    id: 'team-overview',
    pillLabel: '1–4. Команда, тема, стек і склад',
    title: 'Командний проєкт — Team SpaceOooops',
    html: `<h2>Командний проєкт — SpaceOooops («Space Mission Design Game»)</h2>
<div class="info-card">
    <p><strong>1. Назва команди:</strong> <strong>Team SpaceOooops (Kyiv)</strong> — команда учасників <strong>2026 NASA Space Apps Challenge</strong>.</p>
    <p><strong>2. Тема проєкту:</strong> <strong>SpaceOooops — «Space Mission Design Game»</strong> — безкоштовна браузерна навчально-інженерна гра, у якій гравець або команда з 2–4 учасників проєктує орбітальну космічну місію, проходить передстартову перевірку Launch Review, спостерігає за покроковою симуляцією польоту з випадковими подіями та аналізує детальний Debrief із порівнянням до реальних космічних місій.</p>
</div>

<h3>2. Посилання на проєкт, репозиторій та демо:</h3>
<div class="links-card">
    <ul>
${TEAM_PROJECT_LINKS.map(
  (item) =>
    `        <li><strong>&bull; ${escapeTeamHtml(item.title)}:</strong> <a href="${escapeTeamHtml(item.url)}" target="_blank" rel="noopener noreferrer">${escapeTeamHtml(item.url)}</a></li>`
).join('\n')}
    </ul>
</div>

<h3>3. Стек технологій проєкту:</h3>
<div style="overflow-x: auto; margin: 12px 0 20px 0;">
    <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
        <thead>
            <tr style="background: #1e3a8a; color: #ffffff;">
                <th style="padding: 10px; border: 1px solid #cbd5e1; text-align: left; width: 220px;">Шар / напрям</th>
                <th style="padding: 10px; border: 1px solid #cbd5e1; text-align: left;">Технології та інструменти</th>
                <th style="padding: 10px; border: 1px solid #cbd5e1; text-align: left;">Роль у проєкті</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 700;">Мова та компіляція</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;"><code>Rust (edition 2024)</code> &rarr; <code>WebAssembly (wasm32-unknown-unknown)</code></td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Єдина типізована мова для симуляції, специфікації сцени та інтерфейсу.</td>
            </tr>
            <tr style="background: #f8fafc;">
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 700;">Frontend UI та збірка</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;"><code>Leptos 0.8.23 (CSR)</code>, <code>wasm-bindgen</code>, <code>Trunk</code>, модульний <code>CSS (style/*.css)</code></td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Клієнтський реактивний DOM-інтерфейс поверх 3D-полотна, налаштування доступності та локальний стан.</td>
            </tr>
            <tr>
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 700;">3D-графіка та аудіо</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;"><code>Three.js 0.186.1</code> (vendored у <code>vendor/three/</code>), тонкий міст <code>js/bridge/</code> + SVG fallback</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Low-poly Земля, конструктор апарата, ракета на майданчику, орбіта та резервний режим без WebGL.</td>
            </tr>
            <tr style="background: #f8fafc;">
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 700;">Дані та конфігурація</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;"><code>TOML</code>-каталоги (14 файлів у <code>data/*.toml</code>), <code>serde</code></td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Усі параметри місій, приладів, ракет, подій і реальних місій із посиланнями на джерела NASA.</td>
            </tr>
            <tr>
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 700;">Тестування та CI/CD</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;"><code>cargo test</code> (unit/integration/property sweep) + <code>Playwright (e2e/)</code> + <code>GitHub Actions</code> &rarr; <code>GitHub Pages</code></td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Безсерверний статичний деплой із перевіркою симуляції, WebGL і fallback перед кожною публікацією.</td>
            </tr>
        </tbody>
    </table>
</div>

<h3>4. Склад команди (6 учасників):</h3>
<div class="info-card" style="background: #eff6ff; border-left-color: #1e3a8a;">
    <ol style="margin-bottom: 0;">
        <li><strong>Андронов Данило</strong> — Team Lead</li>
        <li><strong>Красовський Микола</strong> — Scrum Master + Архітектор проєкту</li>
        <li><strong>Калачук Микита</strong> — Frontend Developer (Leptos UI &amp; Styles)</li>
        <li><strong>Коротаєв Михайло</strong> — Simulation &amp; Game Logic Engineer (Rust <code>sim</code>)</li>
        <li><strong>Волошин Артем</strong> — 3D Graphics &amp; Scene Developer (Three.js &amp; Bridge)</li>
        <li><strong>Савенко Анастасія</strong> — QA Engineer, Data &amp; Content Lead</li>
    </ol>
</div>

<h3>Живий попередній перегляд гри SpaceOooops (GitHub Pages):</h3>
<div class="preview-box" style="padding: 12px; background: #0f172a; border: 2px solid #334155;">
    <div style="display: flex; justify-content: space-between; align-items: center; padding: 8px 14px; background: #1e293b; border-radius: 6px 6px 0 0; color: #94a3b8; font-size: 12px; flex-wrap: wrap; gap: 8px;">
        <span>&#127760; Жива збірка SpaceOooops (Rust + WASM + Leptos + Three.js):</span>
        <a href="https://kulunchick.github.io/SpaceOooops/" target="_blank" rel="noopener noreferrer" style="color: #38bdf8; font-weight: bold; text-decoration: none;">kulunchick.github.io/SpaceOooops/</a>
    </div>
    <iframe src="https://kulunchick.github.io/SpaceOooops/" style="width: 100%; height: 680px; border: none; background: #0b1120; border-radius: 0 0 6px 6px;" title="SpaceOooops — Space Mission Design Game Live Preview" loading="lazy"></iframe>
</div>`,
  },
  {
    id: 'team-roles',
    pillLabel: '5. Ролі учасників команди (5.1–5.6)',
    title: '5. Ролі учасників команди',
    html: `<h2>5. Ролі учасників команди (5.1 – 5.6)</h2>
<div class="info-card">
    <p>Розробку проєкту <strong>SpaceOooops</strong> організовано з чітким розподілом інженерної відповідальності між шістьма учасниками команди — від планування й архітектурних рішень (ADR) до симуляції, 3D-рендерингу, наповнення даних NASA та автоматизованого тестування.</p>
</div>

<h3>Зведена матриця ролей і зон відповідальності:</h3>
<div style="overflow-x: auto; margin: 12px 0 22px 0;">
    <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
        <thead>
            <tr style="background: #1e3a8a; color: #ffffff;">
                <th style="padding: 10px; border: 1px solid #cbd5e1; text-align: left; width: 65px;">Пункт</th>
                <th style="padding: 10px; border: 1px solid #cbd5e1; text-align: left; width: 170px;">Учасник</th>
                <th style="padding: 10px; border: 1px solid #cbd5e1; text-align: left; width: 230px;">Роль у команді</th>
                <th style="padding: 10px; border: 1px solid #cbd5e1; text-align: left;">Ключова зона відповідальності</th>
            </tr>
        </thead>
        <tbody>
${TEAM_MEMBERS_ROLES.map(
  (m, idx) => `            <tr${idx % 2 === 1 ? ' style="background: #f8fafc;"' : ''}>
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 700; color: #1e3a8a;">${escapeTeamHtml(m.num)}</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 700;">${escapeTeamHtml(m.name)}</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 600;">${escapeTeamHtml(m.role)}</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">${escapeTeamHtml(m.details)}</td>
            </tr>`
).join('\n')}
        </tbody>
    </table>
</div>

<h3>Деталізація внеску кожного учасника:</h3>
${TEAM_MEMBERS_ROLES.map(
  (m) => `<div class="links-card" style="margin-bottom: 14px;">
    <p style="margin-bottom: 6px;"><strong>${escapeTeamHtml(m.num)} ${escapeTeamHtml(m.role)} — ${escapeTeamHtml(m.name)}</strong> <span style="color: #475569;">(<code>${escapeTeamHtml(m.area)}</code>)</span></p>
    <p style="margin-bottom: ${Array.isArray(m.extendedBullets) && m.extendedBullets.length ? '8px' : '0'};">${escapeTeamHtml(m.details)}</p>${
      Array.isArray(m.extendedBullets) && m.extendedBullets.length
        ? `\n    <ul style="list-style: disc; margin: 0 0 0 20px; padding: 0;">\n${m.extendedBullets
            .map((b) =>
              typeof b === 'string'
                ? `        <li style="margin-bottom: 6px;">${formatInlineTeamText(b)}</li>`
                : `        <li style="margin-bottom: 6px;"><strong>${escapeTeamHtml(b.title)}:</strong> ${formatInlineTeamText(b.text)}</li>`
            )
            .join('\n')}\n    </ul>`
        : ''
    }
</div>`
).join('\n')}`,
  },
  {
    id: 'team-business-logic',
    pillLabel: '6. Опис бізнес-логіки',
    title: '6. Опис бізнес-логіки проєкту SpaceOooops',
    html: `<h2>6. Опис бізнес-логіки</h2>
<div class="info-card">
    <p><strong>Головна ідея домену:</strong> студенти й учні рідко мають змогу спроєктувати космічну місію цілісно — від наукової задачі до аналізу польоту. <strong>SpaceOooops</strong> моделює реальні системні компроміси космічної інженерії: кращий науковий прилад збільшує масу, енергоспоживання, обсяг даних і вартість, а дешевша низька орбіта скорочує термін існування апарата (Lifetime).</p>
</div>

<h3>Повний ігровий цикл однієї місії (4 основні фази після підготовки):</h3>
<ol>
    <li><strong>Вибір режиму гри (Solo або Team, 2–4 гравці на одному екрані):</strong>
        у режимі <em>Solo</em> один гравець керує всіма чотирма інженерними ролями. У режимі <em>Team</em> 2–4 гравці за одним спільним екраном (без бекенду та мережевих акаунтів) ділять між собою чотири ролі — <strong>Science</strong>, <strong>Spacecraft</strong>, <strong>Launch &amp; Orbit</strong> і <strong>Budget &amp; Comms</strong>. Кожна роль має власну бонусну ціль (<em>Personal Objective</em>), що конфліктує з іншими: наприклад, <em>Budget &amp; Comms</em> прагне витратити &le; 80% бюджету, тоді як <em>Science</em> нарощує наукову цінність понад мінімальний поріг.
    </li>
    <li><strong>Вибір сценарію (7 місій у різних країнах світу):</strong>
        три сценарії розташовані в Анголі (країні автора челенджу NASA Space Apps, GGPEN): <em>Crop Watch</em> (легкий, із підказками для першого запуску), <em>Connect the Villages</em> (середній) та <em>Space Weather Sentinel</em> (складний). Ще чотири сценарії створено для країн космічних агентств-партнерів: <em>Glacier Watch</em> (Аргентина, CONAE — легкий), <em>Amazon Watch</em> (Бразилія, AEB/INPE — середній), <em>Cyclone Watch</em> (Індія, ISRO — середній) та <em>Disaster Response</em> (Японія, JAXA — складний). Кожен сценарій задає цільову країну на глобусі, необхідну <code>Science Value</code>, мінімальний <code>Lifetime</code> і максимальний <code>Budget</code>.
    </li>
    <li><strong>Проєктування місії у 4 вкладках ролей із 5 живими лімітами:</strong>
        <ul>
            <li><strong>Science:</strong> вибір одного або кількох із 9 наукових приладів (<code>Instruments</code>), кожен із яких має коефіцієнт придатності (<code>fit</code>) до обраного сценарію.</li>
            <li><strong>Spacecraft:</strong> конструкція корпусу (від <code>3U CubeSat</code> до <code>100 kg SmallSat</code>), сонячні панелі, батарея, система орієнтації (ACS) і бортовий комп'ютер — із вибором рівня надійності <code>Basic</code> або <code>Flight-proven</code>.</li>
            <li><strong>Launch &amp; Orbit:</strong> вибір однієї з 3 орбіт (<code>400 km LEO</code>, <code>600 km Sun-Synchronous</code>, <code>GEO</code>) та одного із 6 класів ракет-носіїв (<code>Launch Vehicle</code>).</li>
            <li><strong>Budget &amp; Comms:</strong> вибір радіоканалу (<code>UHF</code>, <code>S-band</code>, <code>X-band</code>), розрахунок вартості наземних станцій і таблиця повної розбивки бюджету.</li>
        </ul>
        Під час кожного кліку перераховуються <strong>5 живих індикаторів (gauges)</strong> — <strong>Budget</strong>, <strong>Mass</strong>, <strong>Power</strong>, <strong>Data</strong> і <strong>Lifetime</strong> — із контекстними підказками <em>«why it matters»</em>.
    </li>
    <li><strong>Launch Review та командне голосування Go / No-Go:</strong>
        симулятор перевіряє жорсткі обмеження (наприклад, чи не перевищує маса апарата вантажопідйомність обраної ракети на задану орбіту, чи вкладається проєкт у бюджет і мінімальний термін служби). У разі порушення старт блокується з точним поясненням причини. У командній грі кожна з 4 ролей голосує <strong>Go</strong> або <strong>No-Go</strong> (голос No-Go показує заперечення конкретної ролі, зокрема якщо під загрозою її Personal Objective).
    </li>
    <li><strong>Детермінована симуляція польоту (Run) та інтерактивні події:</strong>
        симуляція проходить день за днем за фіксованим початковим <code>seed</code> (однакові <code>Design</code> і <code>seed</code> завжди відтворюють ідентичний політ). Випадкові події поділяються на три категорії: <em>real</em> (реальні космічні фактори на кшталт сонячного спалаху чи відмови станції), <em>lucky</em> (сприятливі події) та <em>Unexplained</em> (навмисно гумористичні фантастичні події, що тримають увагу до журналу польоту). Частина подій зупиняє Run і просить прийняти рішення (наприклад, перейти в <em>safe mode</em> чи ризикнути й продовжити зйомки, або купити час на резервній наземній станції; деякі варіанти містять імовірнісний ризик — <em>Gamble</em>). Якщо гравець пропускає запитання, апарат обирає безпечний варіант за замовчуванням.
    </li>
    <li><strong>Debrief, Real-Mission Match, порівняння, History і Share-посилання:</strong>
        по завершенні польоту гра показує вердикт (<em>Success</em> або <em>Failure</em>), детальну розбивку балів <strong>Score</strong> (Science Value + бонуси за запас бюджету, маси, виконані Personal Objectives та події мінус штрафи), зрозумілий перелік причин із числовими показниками конкретного польоту, результати кожної ролі, зіставлення з однією з <strong>13 реальних космічних місій</strong> (NASA Dellingr CubeSat, AngoSat-2, Amazonia-1, ALOS-2, SAOCOM, INSAT-3DR тощо) та порівняння з попереднім запуском. Кожен політ зберігається в історії браузера (<code>localStorage</code>) із кнопкою <em>«Load this Design»</em>, а кнопка <em>«Share design»</em> генерує компактне URL-посилання формату <code>#share=v1...</code> для миттєвого відкриття конфігурації в іншому браузері.
    </li>
</ol>`,
  },
  {
    id: 'team-usecase',
    pillLabel: '7. Use-case діаграма',
    title: '7. Use-case діаграма проєкту SpaceOooops',
    html: `<h2>7. Use-Case діаграма (діаграма прецедентів) командного проєкту «SpaceOooops»</h2>
<div class="info-card">
    <p><strong>Призначення діаграми:</strong> діаграма у нотації <strong>UML 2.x</strong> описує межі браузерної системи <strong>SpaceOooops</strong>, взаємодію акторів — користувачів (<em>Гравець (Solo)</em>, <em>Команда (2–4 ролі)</em>) та внутрішнього обчислювального рушія (<em>Симулятор (Rust sim + RNG)</em>) — і повний перелік сценаріїв використання системи від налаштування режиму гри до обміну посиланням на спроєктовану місію.</p>
</div>

<figure class="preview-box" style="text-align: center; background: #f8fafc; padding: 20px; border-radius: 12px; margin: 15px 0;">
    <img src="images/team-project-usecase.svg" alt="Use-Case діаграма (діаграма прецедентів) командного проєкту SpaceOooops" style="max-width: 100%; height: auto; border-radius: 8px; box-shadow: 0 6px 20px rgba(15, 23, 42, 0.08);">
    <figcaption style="color: #475569; font-size: 13px; font-weight: 600; margin-top: 12px; margin-bottom: 0;">Рис. ТП.1 — UML Use-Case діаграма проєкту «SpaceOooops»</figcaption>
</figure>

<h3>Опис акторів системи:</h3>
<ul>
    <li><strong>Гравець (Solo):</strong> основний користувач-актор, який обирає режим гри, сценарій місії, конструює космічний апарат у чотирьох вкладках, перевіряє ліміти на етапі Launch Review, запускає симуляцію Run і приймає рішення під час випадкових подій, аналізує Debrief та зберігає чи поширює конфігурацію.</li>
    <li><strong>Команда (2–4 ролі):</strong> спеціалізований груповий актор (<em>успадковує</em> усі базові сценарії <em>Гравця (Solo)</em>), де 2–4 учасники за одним екраном розподіляють ролі (<code>Science</code>, <code>Spacecraft</code>, <code>Launch &amp; Orbit</code>, <code>Budget &amp; Comms</code>), змагаються за власні <code>Personal Objectives</code> і голосують <code>Go / No-Go</code> перед стартом.</li>
    <li><strong>Симулятор (Rust sim + RNG):</strong> внутрішній детермінований рушій на Rust (скомпільований у WASM), що в реальному часі розраховує 5 ресурсних лімітів, перевіряє жорсткі обмеження, моделює добовий політ із фіксованим <code>seed</code> (SplitMix64), формує Debrief, підбирає Real-Mission Match та кодує/декодує Share-посилання.</li>
</ul>

<h3>Специфікація прецедентів (Use Cases):</h3>
<div style="overflow-x: auto; margin: 12px 0;">
    <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
        <thead>
            <tr style="background: #1e3a8a; color: #ffffff;">
                <th style="padding: 10px; border: 1px solid #cbd5e1; text-align: left; width: 70px;">Код</th>
                <th style="padding: 10px; border: 1px solid #cbd5e1; text-align: left;">Прецедент</th>
                <th style="padding: 10px; border: 1px solid #cbd5e1; text-align: left;">Актори</th>
                <th style="padding: 10px; border: 1px solid #cbd5e1; text-align: left;">Зміст сценарію</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 700;">UC-01</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 600;">Вибір режиму (Solo / Team)</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Гравець (Solo), Команда (успадк.)</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Перемикання між одиночним режимом і спільною грою 2–4 учасників на одному екрані.</td>
            </tr>
            <tr style="background: #f8fafc;">
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 700;">UC-02</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 600;">Вибір сценарію (7 місій)</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Гравець (Solo), Команда (успадк.)</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Перегляд карток і маркерів на глобусі, ознайомлення з брифом, цільовими метриками й бюджетом.</td>
            </tr>
            <tr style="background: #eff6ff;">
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 700; color: #1e3a8a;">UC-03</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 700; color: #1e3a8a;">Проєктування місії (4 вкладки ролей)</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Гравець, Команда, Симулятор</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Вибір приладів, компонентів апарата, орбіти, ракети та радіоканалу з живим перерахунком 5 лімітів.</td>
            </tr>
            <tr>
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 700;">UC-04</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 600;">Перевірка лімітів та Launch Review (Go / No-Go)</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Гравець, Команда, Симулятор</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Блокування проєктів із жорсткими порушеннями, відображення попереджень і голосування ролей Go/No-Go.</td>
            </tr>
            <tr style="background: #eff6ff;">
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 700; color: #1e3a8a;">UC-05</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 700; color: #1e3a8a;">Запуск симуляції (Run) та рішення подій</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Гравець, Команда, Симулятор</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Покроковий політ по днях над 3D/SVG-орбітою з реакцією на події (safe mode, резервні станції, маневри).</td>
            </tr>
            <tr>
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 700;">UC-06</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 600;">Аналіз Debrief та Real-Mission Match</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Гравець, Команда, Симулятор</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Оцінка результату, розшифровка Score, причини подій, порівняння запусків і підбір реальної місії.</td>
            </tr>
            <tr style="background: #f8fafc;">
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 700;">UC-07</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 600;">Збереження історії та Share-посилання</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Гравець, Команда, Симулятор</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Запис запуску в <code>localStorage</code>, повторне завантаження дизайну та генерація <code>#share=v1...</code> URL.</td>
            </tr>
            <tr style="background: #f0fdf4;">
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 700; color: #15803d;">UC-08</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 600;">Командні ролі (2–4 гравці) та Personal Objectives</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Команда (2–4 ролі), Симулятор</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Іменування учасників, закріплення ролей і відстеження бонусних цілей кожної ролі.</td>
            </tr>
        </tbody>
    </table>
</div>`,
  },
  {
    id: 'team-requirements',
    pillLabel: '8. Функціональні та нефункціональні вимоги',
    title: '8. Функціональні та нефункціональні вимоги',
    html: `<h2>8. Функціональні та нефункціональні вимоги</h2>
<div class="info-card">
    <p>Вимоги до системи сформовано з урахуванням умов 2026 NASA Space Apps Challenge, обмежень статичного хостингу на GitHub Pages, вимог доступності для класної роботи на одному екрані та повної тестованості симуляції.</p>
</div>

<h3>8.1. Функціональні вимоги (ФВ):</h3>
<div style="overflow-x: auto; margin: 12px 0 22px 0;">
    <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
        <thead>
            <tr style="background: #1e3a8a; color: #ffffff;">
                <th style="padding: 10px; border: 1px solid #cbd5e1; text-align: left; width: 75px;">Код</th>
                <th style="padding: 10px; border: 1px solid #cbd5e1; text-align: left; width: 220px;">Підсистема</th>
                <th style="padding: 10px; border: 1px solid #cbd5e1; text-align: left;">Опис вимоги</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 700;">ФВ-1</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 600;">Налаштування гри (Solo / Team)</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Система повинна підтримувати режим одного гравця (Solo) та командний режим для 2–4 гравців на одному екрані з розподілом 4 ролей та окремими Personal Objectives.</td>
            </tr>
            <tr style="background: #f8fafc;">
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 700;">ФВ-2</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 600;">Каталог із 7 сценаріїв</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Надавати вибір серед 7 сценаріїв (3 в Анголі, 4 у країнах-партнерах) із брифом, цільовими порогами (Science Value, Lifetime, Budget), підсвічуванням країни на глобусі та стартовими підказками на легких рівнях.</td>
            </tr>
            <tr>
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 700;">ФВ-3</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 600;">Конструктор у 4 вкладках ролей</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Забезпечити вибір приладів, компонентів апарата з рівнями <code>Basic</code> / <code>Flight-proven</code>, орбіти, ракети й радіозв'язку з миттєвим перерахунком 5 лімітів (Budget, Mass, Power, Data, Lifetime) та оновленням 3D-моделі.</td>
            </tr>
            <tr style="background: #f8fafc;">
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 700;">ФВ-4</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 600;">Launch Review (Go / No-Go)</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Автоматично блокувати запуск у разі порушення жорсткого обмеження з детальним поясненням причини; у режимі Team вимагати підтвердження Go від кожної ролі.</td>
            </tr>
            <tr>
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 700;">ФВ-5</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 600;">Симуляція Run і рішення подій</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Виконувати покрокову симуляцію польоту з керуванням швидкістю/паузою, орбітальною візуалізацією, телеметрією та діалогами прийняття рішень під час випадкових подій (з опцією безпечного вибору за замовчуванням).</td>
            </tr>
            <tr style="background: #f8fafc;">
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 700;">ФВ-6</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 600;">Debrief і розшифровка Score</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Формувати звіт із вердиктом Success/Failure, порядковим підрахунком Score, переліком причин із реальними числами польоту, виконанням Personal Objectives та порівнянням із попереднім Run.</td>
            </tr>
            <tr>
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 700;">ФВ-7</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 600;">Real-Mission Match і Sources</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Зіставляти створену місію з каталогом із 13 реальних космічних апаратів (з поясненням схожості) та надавати окрему сторінку Sources із ліцензіями й джерелами.</td>
            </tr>
            <tr style="background: #f8fafc;">
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 700;">ФВ-8</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 600;">Історія запусків і Share-посилання</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Зберігати історію запусків у <code>localStorage</code> з функцією <em>Load this Design</em> і дозволяти копіювати/відкривати будь-яку конфігурацію через URL-фрагмент <code>#share=v1...</code>.</td>
            </tr>
        </tbody>
    </table>
</div>

<h3>8.2. Нефункціональні вимоги (НФВ):</h3>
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
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 600;">Безбекендність та автономність</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Повністю клієнтський застосунок на статичному хостингу GitHub Pages без сервера, авторизації, аналітики чи зовнішніх CDN (усі шрифти, звуки та Three.js постачаються в репозиторії).</td>
            </tr>
            <tr style="background: #f8fafc;">
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 700;">НФВ-2</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 600;">Детермінізм симуляції</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Чисте Rust-ядро <code>src/sim</code> без залежностей від браузерного API використовує власний <code>SplitMix64</code> PRNG, гарантуючи тотожність результатів у нативних тестах і WASM.</td>
            </tr>
            <tr>
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 700;">НФВ-3</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 600;">Доступність і читабельність</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Основний шрифт <strong>Atkinson Hyperlegible</strong> (Braille Institute) для чіткого розрізнення символів, узгоджений глосарій термінів із підказками та адаптивна верстка під ширину смартфона.</td>
            </tr>
            <tr style="background: #f8fafc;">
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 700;">НФВ-4</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 600;">Керування графікою і рухом</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Вбудовані налаштування <strong>Graphics</strong> (<code>Low</code> / <code>High</code> — деталізація сіток і DPR) та <strong>Motion</strong> (<code>Full</code> / <code>Reduced</code> — вимкнення перельотів камери, дрейфу та CSS-анімацій).</td>
            </tr>
            <tr>
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 700;">НФВ-5</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 600;">Відмовостійкість (WebGL Fallback)</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Якщо браузер або GPU не підтримує WebGL, <code>scene_bridge.rs</code> перемикається на статичне SVG-тло (<code>fallback-earth.svg</code>) і 2D SVG-орбіту, зберігаючи 100% ігрової функціональності та аудіо.</td>
            </tr>
            <tr style="background: #f8fafc;">
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 700;">НФВ-6</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 600;">Тестованість і CI/CD-контроль</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Покриття нативними тестами <code>cargo test</code> (включно з випадковим перебором <code>tests/sweep.rs</code>) та браузерними тестами <code>Playwright</code> у WebGL і fallback-режимах на кожному push у <code>main</code>.</td>
            </tr>
        </tbody>
    </table>
</div>`,
  },
  {
    id: 'team-structure',
    pillLabel: '9. Файлова структура проєкту',
    title: '9. Файлова структура проєкту SpaceOooops',
    html: `<h2>9. Файлова структура проєкту</h2>
<div class="info-card">
    <p>Проєкт організовано за принципом строгого розділення відповідальності (Separation of Concerns): чиста бізнес-логіка (<code>src/sim</code>) та специфікація сцени (<code>src/scene</code>) не мають веб-залежностей, UI на Leptos ізольовано у <code>src/ui</code>, а 3D-рендеринг винесено за вузький JSON-контракт у <code>js/bridge</code>.</p>
</div>

<h3>Дерево каталогів і ключових файлів репозиторію:</h3>
${renderTeamCodeBlock(PROJECT_TREE_TEXT)}

<h3>Призначення основних каталогів:</h3>
<div style="overflow-x: auto; margin: 12px 0;">
    <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
        <thead>
            <tr style="background: #1e3a8a; color: #ffffff;">
                <th style="padding: 10px; border: 1px solid #cbd5e1; text-align: left; width: 190px;">Каталог</th>
                <th style="padding: 10px; border: 1px solid #cbd5e1; text-align: left;">Призначення</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td style="padding: 8px; border: 1px solid #cbd5e1;"><code>src/sim/</code></td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Чисте Rust-ядро симуляції (бібліотечний крейт <code>spaceooops</code>): каталог, перевірка лімітів, добовий Run, випадкові події, Debrief, Score, Personal Objectives, Real-Mission Match і Share URL.</td>
            </tr>
            <tr style="background: #f8fafc;">
                <td style="padding: 8px; border: 1px solid #cbd5e1;"><code>src/scene/</code></td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Побудова декларативної структури <code>SceneSpec</code> (також без web-залежностей): камери (Shot), збірка моделі апарата, ангар, майданчик, орбіта, ефекти та аудіо-сигнали (Cue).</td>
            </tr>
            <tr>
                <td style="padding: 8px; border: 1px solid #cbd5e1;"><code>src/ui/</code></td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Компоненти та екрани Leptos 0.8 CSR (бінарний крейт <code>spaceooops-app</code>): 10 екранів, 4 вкладки конструктора, Run із SVG-орбітою fallback, модульний Debrief, історія та міст до JS.</td>
            </tr>
            <tr style="background: #f8fafc;">
                <td style="padding: 8px; border: 1px solid #cbd5e1;"><code>js/bridge/</code> і <code>vendor/three/</code></td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">16 ES-модулів рендерера на Three.js 0.186.1 та Web Audio API; зафіксована версія Three.js без зовнішнього CDN і без додаткового JS-бандлера.</td>
            </tr>
            <tr>
                <td style="padding: 8px; border: 1px solid #cbd5e1;"><code>data/</code> та <code>assets/</code></td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">14 TOML-файлів із числовими параметрами та посиланнями на джерела, локальні шрифти (Atkinson Hyperlegible, Russo One), CC0-аудіо та SVG-ілюстрації.</td>
            </tr>
            <tr style="background: #f8fafc;">
                <td style="padding: 8px; border: 1px solid #cbd5e1;"><code>style/</code></td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">16 модульних таблиць стилів для low-poly панелей, карток, індикаторів, екранів Run/Debrief та адаптивної верстки.</td>
            </tr>
            <tr>
                <td style="padding: 8px; border: 1px solid #cbd5e1;"><code>tests/</code> та <code>e2e/</code></td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Інтеграційні тести Rust (<code>cargo test</code>) і браузерні smoke-тести Playwright для обох режимів (WebGL і fallback) та мобільних екранів.</td>
            </tr>
            <tr style="background: #f8fafc;">
                <td style="padding: 8px; border: 1px solid #cbd5e1;"><code>docs/adr/</code> і <code>.github/workflows/</code></td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Архітектурні рішення (ADR 0001–0003) та CI/CD-конвеєр GitHub Actions для тестування, збірки Trunk і деплою на GitHub Pages.</td>
            </tr>
        </tbody>
    </table>
</div>`,
  },
  {
    id: 'team-modules',
    pillLabel: '10. Опис модулів кодової бази',
    title: '10. Опис модулів кодової бази',
    html: `<h2>10. Опис модулів кодової бази</h2>
<div class="info-card">
    <p>Нижче наведено детальну специфікацію модулів усіх основних шарів кодової бази <strong>SpaceOooops</strong>: симуляції <code>src/sim/</code>, специфікації сцени <code>src/scene/</code>, клієнтського інтерфейсу <code>src/ui/</code>, 3D-моста <code>js/bridge/</code>, декларативних даних <code>data/*.toml</code> та наборів тестування <code>tests/</code> і <code>e2e/</code>.</p>
</div>

<h3>10.1. Модуль симуляції (<code>src/sim/</code> — чистий Rust без Web/UI)</h3>
<ul>
    <li><code>catalog.rs</code> — парсинг TOML-файлів під час ініціалізації (<code>load_catalog()</code>), формування структур <code>Scenario</code>, приладів, компонентів, орбіт, ракет-носіїв, подій, реальних місій, цілей ролей і глосарія.</li>
    <li><code>design.rs</code>, <code>resources.rs</code>, <code>design_facts.rs</code> — модель проєкту місії (<code>Design</code>, вибір елементів <code>Pick</code> із рівнем надійності <code>Basic</code> / <code>FlightProven</code>, перелік 4 ролей <code>Role</code>) і точний розрахунок ресурсів (маса, генерація й баланс енергії з урахуванням тіні, добовий обсяг даних, бюджет, прогнозований термін служби).</li>
    <li><code>review.rs</code> — формування 5 ресурсних індикаторів (<code>Gauges</code> зі станами <code>Ok</code>, <code>Thin</code>, <code>Violated</code>), перевірка жорстких обмежень (які блокують запуск) та попереджень без паніки на частково заповнених конфігураціях.</li>
    <li><code>run.rs</code> та <code>rng.rs</code> — детермінований генератор випадкових чисел <code>SplitMix64</code> і покроковий рушій польоту по днях (<code>DaySnapshot</code>, <code>RunResult</code>), що підтримує зупинки для інтерактивних рішень гравця.</li>
    <li><code>events.rs</code>, <code>event_catalog.rs</code>, <code>event_plan.rs</code>, <code>event_flow.rs</code>, <code>event_effects.rs</code>, <code>decisions.rs</code>, <code>event_debrief.rs</code> — планування подій на весь Run, класифікація на реальні (<em>real</em>), щасливі (<em>lucky</em>) та <em>Unexplained</em>, формування діалогів із варіантами рішень (<code>DecisionPrompt</code>, включно з <em>Gamble</em>-ставками з фіксованим кидком на старті Run) і перенесення наслідків у фінальний звіт.</li>
    <li><code>debrief.rs</code> та <code>causes.rs</code> — збирання підсумкових метрик польоту (<code>RunStats</code>: доставлені мегабайти, частка втрачених даних, прожиті дні, досягнення Science Value), визначення вердикту <code>Success</code> та формулювання причин людською мовою з числовими доказами.</li>
    <li><code>score.rs</code> — порядковий розрахунок підсумкових балів <code>Score</code> (<code>ScienceValue</code>, <code>BudgetMargin</code>, <code>MassMargin</code>, <code>PersonalObjective</code>, <code>EventBonus</code>, <code>Penalty</code>) за вагами з <code>data/scoring.toml</code>.</li>
    <li><code>objectives.rs</code> — оцінка виконання 5 типів індивідуальних цілей ролей (<code>CostShareOfBudgetAtMost</code>, <code>MassMarginAtLeast</code>, <code>ScienceAboveRequiredAtLeast</code>, <code>LostDataAtMost</code>, <code>BatteryChargeNeverBelow</code>) та їх попередній прогноз на етапі Go/No-Go.</li>
    <li><code>real_mission.rs</code> — алгоритм підбору найближчої реальної космічної місії з 13 еталонів у <code>data/real_missions.toml</code> за призначенням сценарію, класом орбіти та габаритами/масою апарата з формуванням рядка пояснення <code>why</code>.</li>
    <li><code>share.rs</code> — кодування й декодування конфігурації місії у компактний URL-безпечний формат <code>v1.&lt;scenario&gt;.&lt;instruments&gt;.&lt;structure&gt;...</code> із повною валідацією ідентифікаторів проти каталогу.</li>
</ul>

<h3>10.2. Модуль специфікації сцени (<code>src/scene/</code> — чистий Rust)</h3>
<ul>
    <li><code>mod.rs</code>, <code>shot.rs</code>, <code>markers.rs</code>, <code>cues.rs</code> — перетворення поточного <code>Screen</code> і <code>SceneInputs</code> на JSON-структуру <code>SceneSpec</code>: вибір ракурсу камери (<code>Shot</code>), підсвічування цільової країни, маркери сценаріїв на глобусі та вибір фонового музичного треку й звукових ефектів (<code>Cue</code>, <code>Track</code>).</li>
    <li><code>hangar.rs</code> — опис 3D-прев'ю обраної орбіти навколо малої Землі та ракети-носія поруч із апаратом на екрані Design.</li>
    <li><code>orbit.rs</code> — чиста геометрія орбітального руху за позицією відтворення <code>playback</code>: обчислення кута апарата, обертання Землі та входження в тінь Землі (спільне джерело істини і для Three.js, і для 2D SVG fallback).</li>
    <li><code>pad.rs</code> — опис стартового майданчика для Launch Review: ракета з установленим апаратом, індикатори голосів кожної ролі (<code>Pending</code>, <code>Go</code>, <code>NoGo</code>) та прапор запуску анімації відліку й старту.</li>
    <li><code>spacecraft.rs</code> — перетворення <code>Design</code> на масив геометричних частин (<code>PartKind</code>: <code>Bus</code>, <code>BodyPanels</code>, <code>SolarWings</code>, <code>Antenna</code>, <code>ReactionWheels</code> і наукові прилади) зі стабільними ID для анімації збирання.</li>
    <li><code>effects.rs</code> та <code>debrief.rs</code> — активні ефекти подій (сонячний спалах, збій станції тощо), наземні станції (бікони, промені контакту) та вибір фінального стану апарата в Debrief (<code>Fate</code>: <code>Hero</code>, <code>Tumbling</code>, <code>Dark</code>, <code>Reentry</code>, <code>Adrift</code>).</li>
</ul>

<h3>10.3. Модуль інтерфейсу користувача (<code>src/ui/</code> — Leptos 0.8 CSR)</h3>
<ul>
    <li><code>mod.rs</code>, <code>state.rs</code>, <code>storage.rs</code>, <code>settings_widget.rs</code> — кореневий компонент <code>App</code>, маршрутизація 10 екранів (<code>Title</code>, <code>Sources</code>, <code>TeamSetup</code>, <code>ScenarioSelect</code>, <code>Brief</code>, <code>Design</code>, <code>LaunchReview</code>, <code>Run</code>, <code>History</code>, <code>Debrief</code>), реактивний <code>AppState</code>, робота з <code>localStorage</code> та панель налаштувань (<code>Graphics</code>, <code>Motion</code>, гучність музики й SFX).</li>
    <li><code>title.rs</code>, <code>sources.rs</code>, <code>scenario_select.rs</code>, <code>brief.rs</code>, <code>team_setup.rs</code>, <code>team.rs</code> — стартовий екран, прозорий перелік джерел і ліцензій, вибір сценарію з реакцією глобуса на hover/focus, бриф місії та налаштування 1–4 гравців і ролей.</li>
    <li><code>design.rs</code>, <code>science_tab.rs</code>, <code>spacecraft_tab.rs</code>, <code>launch_orbit_tab.rs</code>, <code>budget_comms_tab.rs</code>, <code>gauges.rs</code>, <code>cost_table.rs</code>, <code>option_card.rs</code>, <code>tier_select.rs</code>, <code>role_banner.rs</code>, <code>hints.rs</code>, <code>info_tip.rs</code> — конструктор місії у 4 вкладках ролей, панель 5 живих індикаторів, картки опцій, вибір надійності компонентів, таблиця вартості та контекстні підказки з глосарія.</li>
    <li><code>launch_review.rs</code> та <code>go_no_go.rs</code> — екран перевірки порушень і командного голосування 4 ролей перед стартом.</li>
    <li><code>run/</code> (<code>mod.rs</code>, <code>playback.rs</code>, <code>orbit_view.rs</code>, <code>dashboards.rs</code>, <code>decision_prompt.rs</code>, <code>event_log.rs</code>) — відтворення таймлайну польоту, 2D SVG-орбіта для режиму без WebGL, живі дашборди телеметрії, діалог рішень під час подій та журнал подій.</li>
    <li><code>debrief/</code> (<code>mod.rs</code>, <code>verdict.rs</code>, <code>stats.rs</code>, <code>score.rs</code>, <code>causes.rs</code>, <code>decisions.rs</code>, <code>events.rs</code>, <code>objectives.rs</code>, <code>real_mission.rs</code>, <code>compare.rs</code>, <code>actions.rs</code>) — модульний післяпольотний звіт із порівнянням до попередньої спроби та кнопками повторного запуску чи копіювання Share-посилання.</li>
    <li><code>scene_bridge.rs</code>, <code>audio_bridge.rs</code>, <code>share.rs</code>, <code>history.rs</code>, <code>history_store.rs</code> — зв'язок Rust &harr; JS через <code>wasm-bindgen</code>, слухач <code>hashchange</code> для миттєвого відкриття <code>#share=...</code> посилань і збереження історії місій у браузері.</li>
</ul>

<h3>10.4. 3D-міст, декларативні дані та тестування (<code>js/bridge/</code>, <code>data/*.toml</code>, <code>tests/</code>, <code>e2e/</code>)</h3>
<ul>
    <li><strong><code>js/bridge/</code> (16 модулів на Three.js 0.186.1 та Web Audio):</strong> <code>index.js</code> експортує вузький контракт <code>init</code>, <code>apply(sceneSpec)</code>, <code>setQuality</code>, <code>setReducedMotion</code>; допоміжні модулі (<code>camera.js</code>, <code>earth.js</code>, <code>land.js</code>, <code>markers.js</code>, <code>hangar.js</code>, <code>spacecraft.js</code>, <code>pad.js</code>, <code>rocket.js</code>, <code>orbit.js</code>, <code>effects.js</code>, <code>event_effects.js</code>, <code>debrief.js</code>, <code>star_models.js</code>, <code>palette.js</code>, <code>audio.js</code>) відповідають виключно за візуалізацію й звук без дублювання ігрових правил.</li>
    <li><strong><code>data/*.toml</code> (14 декларативних каталогів):</strong> <code>scenarios.toml</code>, <code>instruments.toml</code>, <code>components.toml</code>, <code>orbits.toml</code>, <code>launch_vehicles.toml</code>, <code>events.toml</code>, <code>objectives.toml</code>, <code>real_missions.toml</code>, <code>causes.toml</code>, <code>review.toml</code>, <code>run.toml</code>, <code>scoring.toml</code>, <code>glossary.toml</code>, <code>credits.toml</code> — усі числові константи винесені з коду й задокументовані посиланнями на джерела NASA та партнерських агентств.</li>
    <li><strong><code>tests/</code> та <code>e2e/</code>:</strong> нативні Rust-тести (<code>cargo test</code>) перевіряють інваріанти каталогу, Launch Review, симуляції Run, скорингу, подій, <code>tests/sweep.rs</code> (прогін випадкових конфігурацій) і <code>tests/credits.rs</code> (відповідність ліцензій); набір Playwright-тестів у <code>e2e/</code> перевіряє зібраний реліз у Chromium із WebGL і без нього, включно з мобільною шириною.</li>
</ul>`,
  },
  {
    id: 'team-conclusions',
    pillLabel: '11. Висновки',
    title: '11. Висновки до командного проєкту',
    html: `<h2>11. Висновки</h2>
<div class="info-card">
    <p>У рамках командної роботи над проєктом <strong>SpaceOooops</strong> для міжнародного хакатону <strong>2026 NASA Space Apps Challenge</strong> команда з шести учасників спроєктувала, реалізувала та задеплоїла повнофункціональний браузерний симулятор проєктування космічних місій без серверної частини.</p>
    <ol>
        <li><strong>Результативність командної взаємодії:</strong> Чіткий розподіл ролей між шістьма учасниками (Team Lead, Scrum Master + Архітектор, Frontend Developer, Simulation Engineer, 3D Graphics Developer, QA &amp; Data Lead) та фіксація ключових архітектурних рішень у документах ADR (<code>docs/adr/0001–0003</code>) забезпечили узгоджену паралельну роботу над симуляцією, UI, 3D-сценою, даними та тестами.</li>
        <li><strong>Архітектурна міцність стеку Rust + WASM + Leptos + Three.js:</strong> Ізоляція правил гри у чистому Rust-модулі <code>src/sim</code> і декларативної сцени у <code>src/scene</code> зробила логіку детермінованою й повністю тестованою через <code>cargo test</code> без запуску браузера. Клієнтський інтерфейс на <code>Leptos 0.8 (CSR)</code> поєднано з low-poly 3D-рендерером <code>Three.js 0.186.1</code> через вузький JSON-міст <code>SceneSpec</code> із гарантованим SVG-переходом у fallback-режимі без WebGL.</li>
        <li><strong>Освітня та практична цінність продукту:</strong> Гра наочно демонструє системний зв'язок між 5 ресурсами місії (Budget, Mass, Power, Data, Lifetime), вчить аналізувати причини успіху чи відмови в <em>Debrief</em>, порівнює спроєктований апарат із 13 реальними місіями NASA й міжнародних агентств та перетворює інженерне проєктування на живу командну дискусію за одним екраном завдяки ролям, <em>Personal Objectives</em> і голосуванню <em>Go / No-Go</em>.</li>
        <li><strong>Доступність, автономність і якість релізу:</strong> Використання локально зафіксованих ресурсів (<code>Three.js</code>, шрифт <code>Atkinson Hyperlegible</code>, CC0-звуки), перемикачі <code>Graphics (Low/High)</code> і <code>Motion (Full/Reduced)</code>, збереження історії в <code>localStorage</code>, обмін дизайном через <code>#share=v1...</code> посилання та автоматична перевірка перед деплоєм (<code>cargo test</code> + Playwright E2E у GitHub Actions) забезпечують стабільну роботу на широкому спектрі пристроїв і браузерів.</li>
    </ol>
</div>`,
  },
];

const TEAM_PROJECT_RECORD_DATA = {
  labId: 'team',
  tabLabel: 'Командний проєкт',
  tabFullLabel: 'Командний проєкт (SpaceOooops)',
  activeByDefault: false,
  teamName: 'Team SpaceOooops (Kyiv)',
  projectTitle: 'SpaceOooops — Space Mission Design Game',
  student: 'Андронов Данило Юрійович (Team Lead)',
  group: 'ІС-43',
  links: TEAM_PROJECT_LINKS,
  roles: TEAM_MEMBERS_ROLES,
  subtabs: TEAM_SUBTABS,
};

function renderTeamProjectSidebarPills() {
  const buttonsHtml = TEAM_SUBTABS.map(
    (tab, index) =>
      `                <button class="subtab-pill${index === 0 ? ' active' : ''}" data-target="${escapeTeamHtml(tab.id)}">${escapeTeamHtml(tab.pillLabel)}</button>`
  ).join('\n');

  return `            <!-- Підвкладки для Командного проєкту (SpaceOooops) -->
            <div id="team-subtabs" class="subtabs-group" style="display: none;">
${buttonsHtml}
            </div>`;
}

function renderTeamProjectSections() {
  return TEAM_SUBTABS.map(
    (tab, index) =>
      `            <section id="${escapeTeamHtml(tab.id)}" class="tab-content${index === 0 ? ' active' : ''}">
                ${tab.html}
            </section>`
  ).join('\n\n');
}

function mountTeamProjectReport(doc = typeof document !== 'undefined' ? document : null) {
  if (!doc) return false;

  const sidebar = doc.querySelector('.subtabs-sidebar');
  const displayArea = doc.getElementById('info-display-area') || doc.querySelector('.content-display-area');
  if (!sidebar || !displayArea) return false;

  if (!doc.getElementById('team-subtabs')) {
    sidebar.insertAdjacentHTML('beforeend', renderTeamProjectSidebarPills());
  }

  const placeholder = doc.getElementById('other-labs-container');
  const existingFirstSection = doc.getElementById(TEAM_SUBTABS[0].id);
  if (!existingFirstSection) {
    if (placeholder) {
      placeholder.insertAdjacentHTML('beforebegin', renderTeamProjectSections());
    } else {
      displayArea.insertAdjacentHTML('beforeend', renderTeamProjectSections());
    }
  }

  return true;
}

if (typeof window !== 'undefined') {
  window.TEAM_PROJECT_RECORD_DATA = TEAM_PROJECT_RECORD_DATA;
  window.renderTeamProjectSidebarPills = renderTeamProjectSidebarPills;
  window.renderTeamProjectSections = renderTeamProjectSections;
  window.mountTeamProjectReport = mountTeamProjectReport;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    TEAM_PROJECT_RECORD_DATA,
    TEAM_PROJECT_LINKS,
    TEAM_MEMBERS_ROLES,
    TEAM_SUBTABS,
    escapeTeamHtml,
    renderTeamCodeBlock,
    renderTeamProjectSidebarPills,
    renderTeamProjectSections,
    mountTeamProjectReport,
  };
}
})();
