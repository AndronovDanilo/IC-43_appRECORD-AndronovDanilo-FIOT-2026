'use strict';

/**
 * Модуль інтеграції звіту React-проєкту («React Complete Guide — 37 практичних тасок»)
 * у портал IC-43_appRECORD-AndronovDanilo-FIOT-2026.
 * Структура даних і CSS-класи узгоджені з index.html та js/script.js.
 *
 * Виконавець: Андронов Данило Юрійович, група ІС-43 (№1 у списку).
 */

(() => {
function escapeReactHtml(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function renderReactCodeBlock(rawText) {
  return `<div class="code-container"><pre>${escapeReactHtml(rawText)}</pre></div>`;
}

const REACT_PROJECT_LINKS = [
  {
    title: 'Репозиторій React-проєкту на GitHub (LR_IC-43_Andronov/react-labs)',
    url: 'https://github.com/AndronovDanilo/LR_IC-43_Andronov/tree/main/react-labs',
  },
  {
    title: 'Жива сторінка ЛР №8 — Основи React (Таски 1–20, GitHub Pages)',
    url: 'https://andronovdanilo.github.io/LR_IC-43_Andronov/lab8/',
  },
  {
    title: 'Жива сторінка ЛР №9 — Просунутий React (Таски 21–37, GitHub Pages)',
    url: 'https://andronovdanilo.github.io/LR_IC-43_Andronov/lab9/',
  },
  {
    title: 'Офіційне підтвердження сертифіката Udemy (UC-c45ec0a4-f10a-4df0-ad7f-434e9b9b5375)',
    url: 'https://ude.my/UC-c45ec0a4-f10a-4df0-ad7f-434e9b9b5375',
  },
];

const REACT_LAB8_TASKS = [
  { id: 1, group: '1. JS Refresher (1–2)', component: 'Task01Combine', title: 'combine(a, b, c)', desc: 'JS-функція обчислення виразу a * b / c з інтерактивним раннером параметрів.' },
  { id: 2, group: '1. JS Refresher (1–2)', component: 'Task02TransformToObjects', title: 'transformToObjects()', desc: 'Перетворення масиву чисел у масив об’єктів { val: number } через .map().' },
  { id: 3, group: '2. Components, JSX & Props (3–6)', component: 'Task03MainGoal', title: 'MainGoal Component', desc: 'Створення та іменований експорт кастомного React-компонента <MainGoal />.' },
  { id: 4, group: '2. Components, JSX & Props (3–6)', component: 'Task04User', title: 'User Data Output', desc: 'Виведення динамічних даних з об’єкта userData у JSX компонента <User />.' },
  { id: 5, group: '2. Components, JSX & Props (3–6)', component: 'Task05CourseGoal', title: 'CourseGoal Props', desc: 'Передача title та description через пропси до компонента <CourseGoal />.' },
  { id: 6, group: '2. Components, JSX & Props (3–6)', component: 'Task06Card', title: 'Card Composition', desc: 'Композиція компонента <Card name={...}>{children}</Card> зі стилями профілю.' },
  { id: 7, group: '3. Events, useState & Lists (7–12)', component: 'Task07LoginEvent', title: 'Login Click Event', desc: 'Обробка події onClick={handleLogin} та оновлення полів об’єкта user.' },
  { id: 8, group: '3. Events, useState & Lists (7–12)', component: 'Task08CreateUser', title: 'Event Arguments', desc: 'Передача аргументу в обробник події: onClick={() => handleCreateUser("Max")}.' },
  { id: 9, group: '3. Events, useState & Lists (7–12)', component: 'Task09DiscountState', title: 'Price Discount State', desc: 'Керування станом ціни ($100 → $75) через React.useState().' },
  { id: 10, group: '3. Events, useState & Lists (7–12)', component: 'Task10ConditionalAlert', title: 'Conditional Delete Alert', desc: 'Умовний рендеринг попередження #alert при натисканні Delete / Proceed.' },
  { id: 11, group: '3. Events, useState & Lists (7–12)', component: 'Task11ToggleStyle', title: 'Toggle CSS Class', desc: 'Динамічне перемикання класу active через useState та функціональне оновлення.' },
  { id: 12, group: '3. Events, useState & Lists (7–12)', component: 'Task12TodoList', title: 'Todo List Rendering', desc: 'Рендеринг списку DUMMY_TODOS через .map() та компонент <Todo /> з key.' },
  { id: 13, group: '4. Fragments, Flexible UI & Binding (13–16)', component: 'Task13FragmentSummary', title: 'React Fragments', desc: 'Використання фрагмента <>...</> у <Summary /> без зайвих DOM-обгорток.' },
  { id: 14, group: '4. Fragments, Flexible UI & Binding (13–16)', component: 'Task14FlexibleInput', title: 'Flexible Input Wrapper', desc: 'Гнучкий <Input richText ...props />: вибір між <input> і <textarea>.' },
  { id: 15, group: '4. Fragments, Flexible UI & Binding (13–16)', component: 'Task15FlexibleButton', title: 'Flexible Button & Icons', desc: 'Компонент <Button mode="filled|outline|text" Icon={...} {...props} />.' },
  { id: 16, group: '4. Fragments, Flexible UI & Binding (13–16)', component: 'Task16FeedbackReview', title: 'Two-Way Binding Review', desc: 'Двостороннє зв’язування полів відгуку й імені з живим переглядом <Review />.' },
  { id: 17, group: '5. Dynamic Styling (17–20)', component: 'Task17DynamicInlineChoice', title: 'Inline Color Choice', desc: 'Динамічний inline-стиль style={{ color: textColor }} за вибором Yes / No.' },
  { id: 18, group: '5. Dynamic Styling (17–20)', component: 'Task18DynamicClassChoice', title: 'Class Color Choice', desc: 'Динамічний CSS-клас highlight-green / highlight-red за вибором Yes / No.' },
  { id: 19, group: '5. Dynamic Styling (17–20)', component: 'Task19DynamicInlineToggle', title: 'Inline Style Toggle', desc: 'Перемикання кольору тексту red ↔ white через inline style та useState.' },
  { id: 20, group: '5. Dynamic Styling (17–20)', component: 'Task20ProfileCss', title: 'Styled Profile Card', desc: 'Профільний компонент із зовнішніми стилями та обробником кліку.' },
];

const REACT_LAB9_TASKS = [
  { id: 21, group: '1. Refs & Portals (21–25)', component: 'Task21FilePickerRef', title: 'File Picker useRef', desc: 'Програмний виклик діалогу вибору зображення через filePicker.current.click().' },
  { id: 22, group: '1. Refs & Portals (21–25)', component: 'Task22WorkoutTimer', title: 'Workout Timer (useRef)', desc: 'Таймери тренувань із setTimeout / clearTimeout у ref та списком завершених вправ.' },
  { id: 23, group: '1. Refs & Portals (21–25)', component: 'Task23ForwardRefInput', title: 'forwardRef Input', desc: 'Проброс ref у кастомний <Input /> через React.forwardRef для зчитування значень.' },
  { id: 24, group: '1. Refs & Portals (21–25)', component: 'Task24ImperativeForm', title: 'useImperativeHandle Form', desc: 'Експорт методу clear() з <Form /> через useImperativeHandle та скидання форми.' },
  { id: 25, group: '1. Refs & Portals (21–25)', component: 'Task25ToastPortal', title: 'Toast Portal (#modal)', desc: 'Рендеринг сповіщення <Toast /> через ReactDOM.createPortal у контейнер #modal.' },
  { id: 26, group: '2. Context API & useReducer (26–27)', component: 'Task26ThemeContext', title: 'ThemeContext Provider', desc: 'Перемикання теми light ↔ dark у Header та Page через React Context API.' },
  { id: 27, group: '2. Context API & useReducer (26–27)', component: 'Task27CounterReducer', title: 'counterReducer', desc: 'Лічильник із діями INCREMENT, DECREMENT, RESET через React.useReducer().' },
  { id: 28, group: '3. Additional Practice (28–37)', component: 'Task28ExerciseDone', title: 'First JSX Exercise', desc: 'Базовий React-компонент із заголовком і текстом практики.' },
  { id: 29, group: '3. Additional Practice (28–37)', component: 'Task29ExerciseWrapper', title: 'ExerciseComponent', desc: 'Декомпозиція та імпорт дочірнього компонента <ExerciseComponent />.' },
  { id: 30, group: '3. Additional Practice (28–37)', component: 'Task30ProductProps', title: 'Demo Shop Products', desc: 'Вітрина товарів <Product title price description /> із передачею пропсів.' },
  { id: 31, group: '3. Additional Practice (28–37)', component: 'Task31TodosCard', title: 'Todos & Card Wrapper', desc: 'Список завдань із композицією через універсальний контейнер <Card />.' },
  { id: 32, group: '3. Additional Practice (28–37)', component: 'Task32BookmarkEvent', title: 'Bookmark Event', desc: 'Обробник події натискання кнопки Bookmark із виводом у консоль.' },
  { id: 33, group: '3. Additional Practice (28–37)', component: 'Task33DiscountStateV2', title: 'Apply Discount State', desc: 'Зміна ціни $100 → $75 через іменований хук useState().' },
  { id: 34, group: '3. Additional Practice (28–37)', component: 'Task34MessageValidation', title: 'Message Validation', desc: 'Перевірка довжини повідомлення (trim().length >= 3) у реальному часі.' },
  { id: 35, group: '3. Additional Practice (28–37)', component: 'Task35CounterState', title: 'Counter State', desc: 'Інкремент лічильника через функціональне оновлення prevCounter => prevCounter + 1.' },
  { id: 36, group: '3. Additional Practice (28–37)', component: 'Task36TodoListStyled', title: 'Styled Todo List', desc: 'Стилізований список завдань DUMMY_TODOS із компонентом <Todo />.' },
  { id: 37, group: '3. Additional Practice (28–37)', component: 'Task37ConditionalAlertV2', title: 'Conditional Alert v2', desc: 'Умовне відображення діалогу підтвердження видалення (#alert).' },
];

const REACT_TREE_TEXT = `LR_IC-43_Andronov/react-labs/
├── package.json                     # Залежності: react ^19.0.0, react-dom ^19.0.0, vite ^6.2.0, @vitejs/plugin-react ^4.3.4
├── package-lock.json                # Зафіксоване дерево npm-пакетів
├── vite.config.js                   # Мультирежимна збірка (base: './', --mode lab8|lab9 -> ../lab8 і ../lab9)
├── index.html                       # Dev-лаунчер для локального переходу між ЛР №8 та ЛР №9
├── lab8.html                        # Точка входу ЛР №8 (містить <div id="modal"></div> та <div id="root"></div>)
├── lab9.html                        # Точка входу ЛР №9 (містить <div id="modal"></div> та <div id="root"></div>)
└── src/
    ├── lab8-main.jsx                # Монтування LabShowcase для ЛР №8 (Tasks 1–20) з посиланням на ../lab9/
    ├── lab9-main.jsx                # Монтування LabShowcase для ЛР №9 (Tasks 21–37) з посиланням на ../lab8/
    ├── components/
    │   └── LabShowcase.jsx          # Універсальна вітрина: сайдбар із групами, #task-N hash, Reset, Source Drawer
    ├── styles/
    │   ├── showcase.css             # Спільний каркас оболонки: шапка, сайдбар, сцена перегляду, переглядач коду
    │   ├── lab8-tasks.css           # Ізольовані стилі для Tasks 1–20 (.task-scope-1 .. .task-scope-20)
    │   └── lab9-tasks.css           # Ізольовані стилі для Tasks 21–37 (.task-scope-21 .. .task-scope-37)
    └── tasks/
        ├── lab8/
        │   ├── index.js             # Реєстр lab8Tasks (імпорт компонентів + ?raw вихідного коду)
        │   ├── Task01Combine.jsx
        │   ├── Task02TransformToObjects.jsx
        │   ├── Task03MainGoal.jsx
        │   ├── Task04User.jsx
        │   ├── Task05CourseGoal.jsx
        │   ├── Task06Card.jsx
        │   ├── Task07LoginEvent.jsx
        │   ├── Task08CreateUser.jsx
        │   ├── Task09DiscountState.jsx
        │   ├── Task10ConditionalAlert.jsx
        │   ├── Task11ToggleStyle.jsx
        │   ├── Task12TodoList.jsx
        │   ├── Task13FragmentSummary.jsx
        │   ├── Task14FlexibleInput.jsx
        │   ├── Task15FlexibleButton.jsx
        │   ├── Task16FeedbackReview.jsx
        │   ├── Task17DynamicInlineChoice.jsx
        │   ├── Task18DynamicClassChoice.jsx
        │   ├── Task19DynamicInlineToggle.jsx
        │   └── Task20ProfileCss.jsx
        └── lab9/
            ├── index.js             # Реєстр lab9Tasks (імпорт компонентів + ?raw вихідного коду)
            ├── Task21FilePickerRef.jsx
            ├── Task22WorkoutTimer.jsx
            ├── Task23ForwardRefInput.jsx
            ├── Task24ImperativeForm.jsx
            ├── Task25ToastPortal.jsx
            ├── Task26ThemeContext.jsx
            ├── Task27CounterReducer.jsx
            ├── Task28ExerciseDone.jsx
            ├── Task29ExerciseWrapper.jsx
            ├── Task30ProductProps.jsx
            ├── Task31TodosCard.jsx
            ├── Task32BookmarkEvent.jsx
            ├── Task33DiscountStateV2.jsx
            ├── Task34MessageValidation.jsx
            ├── Task35CounterState.jsx
            ├── Task36TodoListStyled.jsx
            └── Task37ConditionalAlertV2.jsx`;

function renderTaskRows(taskList) {
  return taskList
    .map(
      (task, index) => `            <tr${index % 2 === 1 ? ' style="background: #f8fafc;"' : ''}>
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 700; color: #1e3a8a;">#${task.id}</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;"><code>${escapeReactHtml(task.component)}</code></td>
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 600;">${escapeReactHtml(task.title)}</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">${escapeReactHtml(task.group)}</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">${escapeReactHtml(task.desc)}</td>
            </tr>`
    )
    .join('\n');
}

const REACT_SUBTABS = [
  {
    id: 'react-overview',
    pillLabel: '1–3. Назва, сертифікат і стек',
    title: 'React-проєкт — 37 практичних тасок (ЛР №8–№9)',
    html: `<h2>React-проєкт — React Complete Guide (37 практичних тасок)</h2>
<div class="info-card">
    <p><strong>1. Назва та виконавець:</strong> <strong>React Complete Guide — 37 практичних тасок (ЛР №8–№9)</strong>. Виконавець: <strong>Андронов Данило Юрійович</strong>, студент групи <strong>ІС-43</strong> (індивідуальний проєкт, без командних ролей).</p>
    <p><strong>2. Тема проєкту:</strong> Самостійний інтерактивний React-застосунок у каталозі <code>LR_IC-43_Andronov/react-labs</code>, створений за програмою курсу Udemy <em>«React - The Complete Guide (incl. Next.js, Redux)»</em>. Проєкт об'єднує 37 практичних інженерних вправ у дві незалежно зібрані вебвітрини (Основи React: Таски 1–20 та Просунутий React: Таски 21–37) із живою інтерактивною сценою, переглядом вихідного коду та миттєвим скиданням стану.</p>
</div>

<h3>2. Посилання на проєкт і живі сторінки (прямий перехід без вбудовування):</h3>
<div class="links-card">
    <ul>
${REACT_PROJECT_LINKS.map(
  (item) =>
    `        <li><strong>&bull; ${escapeReactHtml(item.title)}:</strong> <a href="${escapeReactHtml(item.url)}" target="_blank" rel="noopener noreferrer">${escapeReactHtml(item.url)}</a></li>`
).join('\n')}
    </ul>
    <div style="display: flex; flex-wrap: wrap; gap: 12px; margin-top: 14px;">
        <a href="https://andronovdanilo.github.io/LR_IC-43_Andronov/lab8/" target="_blank" rel="noopener noreferrer" style="display: inline-block; padding: 10px 18px; background: #1e3a8a; color: #ffffff; border-radius: 8px; text-decoration: none; font-weight: 700;">Відкрити Модуль 1: Основи React (Таски 1–20) &rarr;</a>
        <a href="https://andronovdanilo.github.io/LR_IC-43_Andronov/lab9/" target="_blank" rel="noopener noreferrer" style="display: inline-block; padding: 10px 18px; background: #0284c7; color: #ffffff; border-radius: 8px; text-decoration: none; font-weight: 700;">Відкрити Модуль 2: Просунутий React (Таски 21–37) &rarr;</a>
        <a href="https://github.com/AndronovDanilo/LR_IC-43_Andronov/tree/main/react-labs" target="_blank" rel="noopener noreferrer" style="display: inline-block; padding: 10px 18px; background: #0f172a; color: #ffffff; border-radius: 8px; text-decoration: none; font-weight: 700;">Вихідний код на GitHub &rarr;</a>
    </div>
</div>

<h3>Сертифікат про проходження курсу Udemy (71.5 год.):</h3>
<div class="links-card">
    <p><strong>Курс:</strong> React - The Complete Guide (incl. Next.js, Redux) &middot; <strong>Автор:</strong> Academind by Maximilian Schwarzmüller</p>
    <p><strong>Студент:</strong> Андронов Данило &middot; <strong>Дата видачі:</strong> 13.12.2026 &middot; <strong>Тривалість:</strong> 71.5 год. &middot; <strong>ID сертифіката:</strong> <code>UC-c45ec0a4-f10a-4df0-ad7f-434e9b9b5375</code></p>
    <ul>
        <li>&bull; Посилання для верифікації на Udemy: <a href="https://ude.my/UC-c45ec0a4-f10a-4df0-ad7f-434e9b9b5375" target="_blank" rel="noopener noreferrer">https://ude.my/UC-c45ec0a4-f10a-4df0-ad7f-434e9b9b5375</a></li>
        <li>&bull; Локальна копія PDF: <a href="images/udemy-react-certificate.pdf" target="_blank" rel="noopener noreferrer">images/udemy-react-certificate.pdf</a></li>
    </ul>
    <figure style="background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 8px; padding: 14px; text-align: center; margin: 14px 0 0 0;">
        <img src="images/udemy-react-certificate.png" alt="Сертифікат Udemy — React - The Complete Guide (Андронов Данило)" style="max-width: 100%; height: auto; border: 1px solid #cbd5e1; border-radius: 6px;">
        <figcaption style="font-size: 12px; color: #475569; margin-top: 8px; font-weight: 600;">Рис. РП.1 — Сертифікат Udemy № UC-c45ec0a4-f10a-4df0-ad7f-434e9b9b5375 (71.5 год.)</figcaption>
    </figure>
</div>

<h3>3. Стек технологій проєкту:</h3>
<div style="overflow-x: auto; margin: 12px 0 20px 0;">
    <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
        <thead>
            <tr style="background: #1e3a8a; color: #ffffff;">
                <th style="padding: 10px; border: 1px solid #cbd5e1; text-align: left; width: 220px;">Технологія / рівень</th>
                <th style="padding: 10px; border: 1px solid #cbd5e1; text-align: left;">Інструменти та API</th>
                <th style="padding: 10px; border: 1px solid #cbd5e1; text-align: left;">Призначення у застосунку</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 700;">Бібліотека інтерфейсу</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;"><code>React 19</code> (<code>react ^19.0.0</code>, <code>react-dom ^19.0.0</code>, <code>StrictMode</code>)</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Декларативні функціональні компоненти, композиція та реактивне оновлення DOM.</td>
            </tr>
            <tr style="background: #f8fafc;">
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 700;">Збірник і dev-інструменти</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;"><code>Vite 6</code> (<code>^6.2.0</code>), <code>@vitejs/plugin-react</code>, суфікс <code>?raw</code>, Rollup-плагін <code>renameEntryHtmlPlugin</code></td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Окремі production-збірки для <code>lab8/</code> та <code>lab9/</code> з відносним <code>base: './'</code> і живим переглядом коду.</td>
            </tr>
            <tr>
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 700;">Розмітка компонентів</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;"><code>JSX</code>, React Fragments (<code>&lt;&gt;...&lt;/&gt;</code>), пропси та <code>children</code>, динамічні стилі</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Побудова перевикористовуваних UI-примітивів і контрольованих форм без зайвих DOM-обгорток.</td>
            </tr>
            <tr style="background: #f8fafc;">
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 700;">Система хуків React</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;"><code>useState</code>, <code>useRef</code>, <code>useImperativeHandle</code>, <code>useContext</code>, <code>useReducer</code>, <code>useMemo</code>, <code>useEffect</code></td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Керування локальним станом, таймерами, DOM-посиланнями, темою застосунку, редьюсером і синхронізацією хешу.</td>
            </tr>
            <tr>
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 700;">Портали та посилання</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;"><code>ReactDOM.createPortal</code> у контейнер <code>#modal</code>, <code>React.forwardRef</code></td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Монтування toast-сповіщень поза основним деревом та передача <code>ref</code> у кастомні поля введення.</td>
            </tr>
            <tr style="background: #f8fafc;">
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 700;">Стилізація та хостинг</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;"><code>Scoped CSS</code> (<code>.task-scope-1</code>..<code>.task-scope-37</code>, <code>showcase.css</code>) + <code>GitHub Pages</code></td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Повна ізоляція стилів кожної вправи та автономна публікація у каталогах <code>lab8/</code> і <code>lab9/</code>.</td>
            </tr>
        </tbody>
    </table>
</div>`,
  },
  {
    id: 'react-business-logic',
    pillLabel: '4. Логіка та таски (1–37)',
    title: '4. Опис логіки та виконаних тасок (1–37)',
    html: `<h2>4. Опис логіки застосунку та виконаних тасок (1–37)</h2>
<div class="info-card">
    <p><strong>Як <code>LabShowcase</code> об'єднує 37 тасок у самостійний застосунок:</strong> замість 37 розрізнених HTML-сторінок створено єдину оболонку <code>LabShowcase.jsx</code>, яка приймає конфігураційний масив завдань (<code>lab8Tasks</code> або <code>lab9Tasks</code>), автоматично групує їх за темами в боковому меню через <code>useMemo</code>, синхронізує вибране завдання з URL-якорем <code>#task-N</code> (через <code>window.history.replaceState</code> і слухач <code>hashchange</code>), дозволяє гортати вправи кнопками <em>&larr; Попереднє</em> / <em>Наступне &rarr;</em>, перезапускати будь-яку таску кнопкою <em>Скинути стан</em> (оновлення <code>key</code> із лічильником <code>resetKey</code>) та переглядати вихідний код <code>TaskXX.jsx</code> прямо під сценою.</p>
</div>

<h3>4.1. Модуль 1 — Основи React (ЛР №8, Tasks 1–20):</h3>
<p>Охоплює 5 послідовних блоків: підготовчий JS Refresher, декларативні компоненти та пропси, реактивний стан (<code>useState</code>) й умовний рендеринг, React Fragments і двостороннє зв'язування форм, а також динамічну стилізацію через inline-об'єкти та CSS-класи.</p>
<div style="overflow-x: auto; margin: 12px 0 22px 0;">
    <table style="width: 100%; border-collapse: collapse; font-size: 13.5px;">
        <thead>
            <tr style="background: #1e3a8a; color: #ffffff;">
                <th style="padding: 9px; border: 1px solid #cbd5e1; text-align: left; width: 55px;">№</th>
                <th style="padding: 9px; border: 1px solid #cbd5e1; text-align: left; width: 215px;">Компонент</th>
                <th style="padding: 9px; border: 1px solid #cbd5e1; text-align: left; width: 175px;">Назва у вітрині</th>
                <th style="padding: 9px; border: 1px solid #cbd5e1; text-align: left; width: 190px;">Тематичний блок</th>
                <th style="padding: 9px; border: 1px solid #cbd5e1; text-align: left;">Реалізована логіка</th>
            </tr>
        </thead>
        <tbody>
${renderTaskRows(REACT_LAB8_TASKS)}
        </tbody>
    </table>
</div>

<h3>4.2. Модуль 2 — Просунутий React (ЛР №9, Tasks 21–37):</h3>
<p>Охоплює 3 ключові розділи: імперативну роботу з DOM та таймерами (<code>useRef</code>, <code>forwardRef</code>, <code>useImperativeHandle</code>) і портали (<code>createPortal</code> у контейнер <code>#modal</code>), архітектурні патерни керування станом (<code>Context API</code> та <code>useReducer</code>), а також 10 комплексних практичних вправ на закріплення композиції, валідації та функціональних оновлень стану.</p>
<div style="overflow-x: auto; margin: 12px 0;">
    <table style="width: 100%; border-collapse: collapse; font-size: 13.5px;">
        <thead>
            <tr style="background: #0f172a; color: #ffffff;">
                <th style="padding: 9px; border: 1px solid #cbd5e1; text-align: left; width: 55px;">№</th>
                <th style="padding: 9px; border: 1px solid #cbd5e1; text-align: left; width: 215px;">Компонент</th>
                <th style="padding: 9px; border: 1px solid #cbd5e1; text-align: left; width: 175px;">Назва у вітрині</th>
                <th style="padding: 9px; border: 1px solid #cbd5e1; text-align: left; width: 190px;">Тематичний блок</th>
                <th style="padding: 9px; border: 1px solid #cbd5e1; text-align: left;">Реалізована логіка</th>
            </tr>
        </thead>
        <tbody>
${renderTaskRows(REACT_LAB9_TASKS)}
        </tbody>
    </table>
</div>`,
  },
  {
    id: 'react-usecase',
    pillLabel: '5. Use-case діаграма',
    title: '5. Use-case діаграма React Showcase',
    html: `<h2>5. Use-Case діаграма проєкту «React Showcase (ЛР №8–№9)»</h2>
<div class="info-card">
    <p><strong>Призначення діаграми:</strong> UML 2.x діаграма прецедентів описує взаємодію актора <em>Користувач / Студент</em> із системою <strong>React Showcase (ЛР №8–№9)</strong> — від перемикання між базовим і просунутим модулями до вибору будь-якої з 37 тасок, перевірки реактивного стану, імперативних посилань, порталів, контексту, а також інспекції JSX-коду та скидання стану.</p>
</div>

<figure class="preview-box" style="text-align: center; background: #f8fafc; padding: 20px; border-radius: 12px; margin: 15px 0;">
    <img src="images/react-project-usecase.svg" alt="Use-Case діаграма React-проєкту React Showcase (ЛР №8–№9)" style="max-width: 100%; height: auto; border-radius: 8px; box-shadow: 0 6px 20px rgba(15, 23, 42, 0.08);">
    <figcaption style="color: #475569; font-size: 13px; font-weight: 600; margin-top: 12px; margin-bottom: 0;">Рис. РП.2 — UML Use-Case діаграма проєкту «React Showcase (ЛР №8–№9)»</figcaption>
</figure>

<h3>Опис актора та сценаріїв використання:</h3>
<ul>
    <li><strong>Користувач / Студент:</strong> єдиний зовнішній актор, що відкриває вебвітрину у браузері, переходить між блоками (<em>Основи 1–20</em> / <em>Просунутий 21–37</em>), обирає завдання у сайдбарі або кнопками навігації, тестує інтерактивні компоненти та перевіряє вихідний код.</li>
</ul>

<div style="overflow-x: auto; margin: 12px 0;">
    <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
        <thead>
            <tr style="background: #1e3a8a; color: #ffffff;">
                <th style="padding: 10px; border: 1px solid #cbd5e1; text-align: left; width: 75px;">Код</th>
                <th style="padding: 10px; border: 1px solid #cbd5e1; text-align: left;">Прецедент</th>
                <th style="padding: 10px; border: 1px solid #cbd5e1; text-align: left;">Зв'язок UML</th>
                <th style="padding: 10px; border: 1px solid #cbd5e1; text-align: left;">Опис взаємодії</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 700;">UC-1</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 600;">Вибір блоку (Основи / Просунутий)</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Асоціація</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Перехід між незалежними збірками <code>lab8/</code> (Tasks 1–20) та <code>lab9/</code> (Tasks 21–37) через верхнє меню <code>navLinks</code>.</td>
            </tr>
            <tr style="background: #eff6ff;">
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 700; color: #1e3a8a;">UC-2</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 700; color: #1e3a8a;">Вибір практичної таски (1–37)</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Асоціація + <code>&laquo;include&raquo;</code> URL</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Вибір вправи у боковому меню, кнопками «Попереднє/Наступне» або за хешем, з автоматичним оновленням <code>#task-N</code>.</td>
            </tr>
            <tr>
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 700;">UC-3</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 600;">Тестування інтерактивного стану (<code>useState</code> / <code>useReducer</code>)</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Асоціація</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Введення тексту, кліки по кнопках знижок, лічильника (<code>INCREMENT</code>/<code>DECREMENT</code>/<code>RESET</code>), валідації й умовних діалогів.</td>
            </tr>
            <tr style="background: #f8fafc;">
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 700;">UC-4</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 600;">Перевірка Ref, Portals та Context API</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Асоціація + <code>&laquo;include&raquo;</code> <code>#modal</code>/тема</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Запуск і зупинка таймерів (<code>useRef</code>), скидання форми через <code>useImperativeHandle</code>, рендер тостів у <code>#modal</code> і перемикання теми.</td>
            </tr>
            <tr style="background: #eff6ff;">
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 700; color: #1e3a8a;">UC-5</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 700; color: #1e3a8a;">Перегляд результату в реальному часі</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Асоціація + <code>&laquo;extend&raquo;</code> код/reset</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Миттєвий рендеринг активного компонента всередині ізольованої рамки <code>.task-preview-frame</code> з опційним показом JSX-коду або скиданням стану.</td>
            </tr>
        </tbody>
    </table>
</div>`,
  },
  {
    id: 'react-requirements',
    pillLabel: '6. Функціональні та нефункціональні вимоги',
    title: '6. Функціональні та нефункціональні вимоги',
    html: `<h2>6. Функціональні та нефункціональні вимоги</h2>
<div class="info-card">
    <p>Вимоги до застосунку сформовано так, щоб 37 окремих навчальних завдань курсу Udemy працювали в одному чистому, ізольованому та зручному для захисту вебстенді з нульовою залежністю від сервера.</p>
</div>

<h3>6.1. Функціональні вимоги (ФВ-1 – ФВ-6):</h3>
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
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 600;">Модульна навігація між блоками</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Забезпечувати прямий перехід між модулем Основ React (<code>lab8/</code>, таски 1–20) та просунутим модулем (<code>lab9/</code>, таски 21–37) і повернення до головної навігації репозиторію.</td>
            </tr>
            <tr style="background: #f8fafc;">
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 700;">ФВ-2</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 600;">Групований сайдбар і послідовний перехід</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Групувати таски за темами курсу в боковому меню із підсвічуванням активної позиції (<code>aria-current="page"</code>) та кнопками <em>Попереднє</em> / <em>Наступне</em>.</td>
            </tr>
            <tr>
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 700;">ФВ-3</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 600;">URL-хеш навігація (<code>#task-N</code>)</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Синхронізувати активну таску з URL-фрагментом <code>#task-N</code> через <code>history.replaceState</code> і реагувати на подію <code>hashchange</code> для прямого відкриття потрібної задачі.</td>
            </tr>
            <tr style="background: #f8fafc;">
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 700;">ФВ-4</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 600;">Живе виконання всіх 37 завдань</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Рендерити інтерактивні React-компоненти для кожної з 37 задач, включно з обчисленням JS-функцій, таймерами, порталами в <code>#modal</code>, контекстом теми та <code>useReducer</code>.</td>
            </tr>
            <tr>
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 700;">ФВ-5</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 600;">Скидання локального стану (Reset)</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Надавати кнопку «Скинути стан», яка примусово перемонтирує поточний компонент за рахунок зміни <code>key</code> (<code>resetKey</code>) до початкового стану.</td>
            </tr>
            <tr style="background: #f8fafc;">
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 700;">ФВ-6</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 600;">Вбудований переглядач вихідного коду</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Дозволяти розгортання та згортання точного JSX-коду активної таски, завантаженого під час збірки через Vite <code>?raw</code>.</td>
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
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 600;">Ізоляція CSS-стилів тасок</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Правила оформлення кожної вправи обмежено селекторами <code>.task-scope-1</code>..<code>.task-scope-37</code> у <code>lab8-tasks.css</code> та <code>lab9-tasks.css</code> без взаємних конфліктів з оболонкою.</td>
            </tr>
            <tr style="background: #f8fafc;">
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 700;">НФВ-2</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 600;">Сумісність зі статичним хостингом</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Конфігурація Vite з <code>base: './'</code> і плагіном <code>renameEntryHtmlPlugin</code> формує автономні каталоги <code>lab8/</code> і <code>lab9/</code> з готовим <code>index.html</code> для GitHub Pages.</td>
            </tr>
            <tr>
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 700;">НФВ-3</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 600;">Строгість виконання та якість React 19</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Обидві точки входу огортають дерево у <code>&lt;StrictMode&gt;</code>, гарантуючи чистоту функціональних компонентів, редьюсерів і коректне очищення таймерів.</td>
            </tr>
            <tr style="background: #f8fafc;">
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 700;">НФВ-4</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 600;">Адаптивність та доступність (a11y)</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Адаптивна сітка робочої області в <code>showcase.css</code>, використання семантичних тегів <code>&lt;aside&gt;</code>, <code>&lt;section&gt;</code>, <code>aria-live="polite"</code> та <code>aria-label</code>.</td>
            </tr>
            <tr>
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 700;">НФВ-5</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 600;">Автономність і масштабованість</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Повністю клієнтський застосунок без бекенду; додавання нової таски потребує лише одного файлу <code>TaskXX.jsx</code> і запису в масив <code>tasks</code>.</td>
            </tr>
        </tbody>
    </table>
</div>`,
  },
  {
    id: 'react-structure',
    pillLabel: '7. Файлова структура проєкту',
    title: '7. Файлова структура проєкту (react-labs/)',
    html: `<h2>7. Файлова структура проєкту</h2>
<div class="info-card">
    <p>Вихідний код проєкту зосереджено в робочій теці <code>LR_IC-43_Andronov/react-labs/</code> із чітким розділенням на точки входу, спільний компонент-вітрину, ізольовані таблиці стилів та два тематичні пакети завдань <code>lab8/</code> і <code>lab9/</code>. Після збірки Vite формує готові статичні каталоги <code>../lab8/</code> та <code>../lab9/</code> у корені репозиторію <code>LR_IC-43_Andronov</code>.</p>
</div>

<h3>Дерево файлів і директорій (<code>react-labs/</code>):</h3>
${renderReactCodeBlock(REACT_TREE_TEXT)}

<h3>Призначення основних каталогів та файлів конфігурації:</h3>
<div style="overflow-x: auto; margin: 12px 0;">
    <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
        <thead>
            <tr style="background: #1e3a8a; color: #ffffff;">
                <th style="padding: 10px; border: 1px solid #cbd5e1; text-align: left; width: 220px;">Каталог / файл</th>
                <th style="padding: 10px; border: 1px solid #cbd5e1; text-align: left;">Роль у проєкті</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td style="padding: 8px; border: 1px solid #cbd5e1;"><code>package.json</code> та <code>vite.config.js</code></td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Оголошують React 19, скрипти <code>build:lab8</code> / <code>build:lab9</code> / <code>build</code> і кастомний Rollup-плагін перейменування HTML у <code>index.html</code>.</td>
            </tr>
            <tr style="background: #f8fafc;">
                <td style="padding: 8px; border: 1px solid #cbd5e1;"><code>lab8.html</code>, <code>lab9.html</code>, <code>index.html</code></td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">HTML-шаблони точок входу з підключенням шрифтів Google Fonts (<code>Lato</code>, <code>Raleway</code>), портальним контейнером <code>#modal</code> та коренем <code>#root</code>.</td>
            </tr>
            <tr>
                <td style="padding: 8px; border: 1px solid #cbd5e1;"><code>src/components/LabShowcase.jsx</code></td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Головний компонент оболонки, спільний для обох модулів: маршрутизація за хешем, групування, сцена, кнопки керування та перегляд коду.</td>
            </tr>
            <tr style="background: #f8fafc;">
                <td style="padding: 8px; border: 1px solid #cbd5e1;"><code>src/tasks/lab8/</code> (21 файл)</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Модуль <code>index.js</code> та 20 самостійних компонентів <code>Task01Combine.jsx</code> .. <code>Task20ProfileCss.jsx</code>.</td>
            </tr>
            <tr>
                <td style="padding: 8px; border: 1px solid #cbd5e1;"><code>src/tasks/lab9/</code> (18 файлів)</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Модуль <code>index.js</code> та 17 самостійних компонентів <code>Task21FilePickerRef.jsx</code> .. <code>Task37ConditionalAlertV2.jsx</code>.</td>
            </tr>
            <tr style="background: #f8fafc;">
                <td style="padding: 8px; border: 1px solid #cbd5e1;"><code>src/styles/</code> (3 файли)</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">Загальна оболонка <code>showcase.css</code> і два окремі файли скоуплених стилів для задач <code>lab8-tasks.css</code> та <code>lab9-tasks.css</code>.</td>
            </tr>
        </tbody>
    </table>
</div>`,
  },
  {
    id: 'react-modules',
    pillLabel: '8. Опис модулів кодової бази',
    title: '8. Опис модулів кодової бази',
    html: `<h2>8. Опис модулів кодової бази</h2>
<div class="info-card">
    <p>Архітектура <code>react-labs</code> побудована на принципі композиції: єдина оболонка <code>LabShowcase</code> перевикористовується двома незалежними точками входу, а кожне з 37 практичних завдань постачається разом із вихідним кодом і власним CSS-простором імен.</p>
</div>

<h3>8.1. Ядро оболонки та збірка:</h3>
<ul>
    <li><strong><code>src/components/LabShowcase.jsx</code> (209 рядків):</strong>
        приймає пропси <code>labBadge</code>, <code>title</code>, <code>subtitle</code>, <code>tasks</code> і <code>navLinks</code>. Функція <code>getInitialTaskId(tasks)</code> зчитує URL-хеш формату <code>#task-(\d+)</code> і перевіряє наявність ID у масиві. Два хуки <code>useEffect</code> синхронізують адресний рядок (<code>history.replaceState</code>) і підписуються на подію <code>hashchange</code>. Хук <code>useMemo</code> групує задачі у масив секцій <code>groupedTasks</code> для бокової панелі. Сцена рендерить <code>&lt;ActiveComponent key={\`${'${activeTask.id}-${resetKey}'}\`} /&gt;</code> усередині контейнера <code>.task-preview-frame.task-scope-${'${activeTask.id}'}</code>, а перемикач <code>showSource</code> відкриває <code>.source-drawer</code> із сирим текстом <code>activeTask.source</code>.
    </li>
    <li><strong><code>src/lab8-main.jsx</code> та <code>src/lab9-main.jsx</code> (по 34 рядки):</strong>
        ініціалізують React-дерево через <code>createRoot(document.getElementById('root')).render(&lt;StrictMode&gt;...&lt;/StrictMode&gt;)</code>. Модуль <code>lab8-main.jsx</code> підключає <code>lab8Tasks</code>, <code>showcase.css</code> і <code>lab8-tasks.css</code> та задає навігаційні посилання до головної сторінки і сусідньої вітрини <code>../lab9/</code>; модуль <code>lab9-main.jsx</code> відповідно підключає <code>lab9Tasks</code>, <code>lab9-tasks.css</code> і посилання на <code>../lab8/</code>.
    </li>
    <li><strong><code>vite.config.js</code>, <code>lab8.html</code>, <code>lab9.html</code>:</strong>
        при запуску <code>vite build --mode lab8</code> або <code>--mode lab9</code> плагін <code>renameEntryHtmlPlugin</code> перейменовує цільовий HTML у <code>index.html</code> всередині <code>../lab8</code> або <code>../lab9</code>, а опція <code>base: './'</code> робить шляхи до зібраних JS/CSS бандлів відносними. У <code>&lt;body&gt;</code> обох HTML-файлів заздалегідь розміщено <code>&lt;div id="modal"&gt;&lt;/div&gt;</code> для коректної роботи порталів.
    </li>
</ul>

<h3>8.2. Модулі завдань (<code>src/tasks/lab8/</code> та <code>src/tasks/lab9/</code>):</h3>
<ul>
    <li><strong><code>src/tasks/lab8/index.js</code> та компоненти <code>Task01</code>–<code>Task20</code>:</strong>
        реєстр <code>lab8Tasks</code> імпортує кожен із 20 компонентів разом із його сирим кодом через Vite-директиву <code>?raw</code> (наприклад, <code>Task01Combine.jsx?raw</code>). Завдання 1–2 адаптують чисті JS-функції (<code>combine</code>, <code>transformToObjects</code>) в інтерактивні стенди з пресетами; 3–6 відпрацьовують JSX, <code>props</code> і <code>children</code>; 7–12 демонструють різницю між мутацією об'єкта та <code>useState</code>, умовним рендером <code>#alert</code> і списками <code>.map()</code>; 13–16 реалізують фрагменти, поліморфні <code>&lt;Input /&gt;</code> і <code>&lt;Button /&gt;</code> та two-way binding форми відгуку; 17–20 порівнюють динамічні inline-стилі та CSS-класи.
    </li>
    <li><strong><code>src/tasks/lab9/index.js</code> та компоненти <code>Task21</code>–<code>Task37</code>:</strong>
        реєстр <code>lab9Tasks</code> об'єднує 17 просунутих і додаткових практичних тасок. У групі Refs &amp; Portals (<code>Task21FilePickerRef</code>..<code>Task25ToastPortal</code>) реалізовано прихований <code>input[type="file"]</code>, керування <code>setTimeout</code>/<code>clearTimeout</code> через <code>useRef</code>, прокидання посилань через <code>React.forwardRef</code>, звужений імперативний інтерфейс <code>clear()</code> через <code>useImperativeHandle</code> і монтування <code>&lt;Toast /&gt;</code> у <code>#modal</code> через <code>createPortal</code>. Група 26–27 (<code>Task26ThemeContext</code>, <code>Task27CounterReducer</code>) реалізує контекст теми (<code>ThemeContextProvider</code> + <code>useContext</code>) і чисту функцію-редьюсер <code>counterReducer</code>. Завдання 28–37 (<code>Task28ExerciseDone</code>..<code>Task37ConditionalAlertV2</code>) закріплюють композицію, валідацію введення (<code>trim().length &gt;= 3</code>), функціональне оновлення лічильника та умовні діалоги.
    </li>
</ul>

<h3>8.3. Таблиці стилів (<code>src/styles/</code>):</h3>
<ul>
    <li><strong><code>showcase.css</code> (471 рядок):</strong> описує дизайн-систему вітрини (<code>--brand-dark: #0f172a</code>, <code>--brand-primary: #1e3a8a</code>, <code>--brand-accent: #0284c7</code>), двоколонковий макет <code>.showcase-workspace</code>, панель групованих кнопок сайдбару, заголовок сцени з діями й висувну панель коду <code>.source-drawer</code>.</li>
    <li><strong><code>lab8-tasks.css</code> (694 рядки) та <code>lab9-tasks.css</code> (626 рядків):</strong> містять аутентичні стилі всіх 37 вправ курсу, строго ізольовані префіксами <code>.task-scope-1</code> .. <code>.task-scope-37</code>, щоб темні або акцентні теми окремих завдань не впливали на глобальну оболонку <code>LabShowcase</code>.</li>
</ul>`,
  },
  {
    id: 'react-conclusions',
    pillLabel: '9. Висновки',
    title: '9. Висновки до React-проєкту',
    html: `<h2>9. Висновки</h2>
<div class="info-card">
    <p>Створення самостійного проєкту <strong>«React Complete Guide — 37 практичних тасок»</strong> (<code>LR_IC-43_Andronov/react-labs</code>) стало підсумком проходження 71.5-годинного курсу Udemy (сертифікат <code>UC-c45ec0a4-f10a-4df0-ad7f-434e9b9b5375</code>) та дозволило об'єднати всі ключові можливості React 19 в єдиній інженерній екосистемі:</p>
    <ol>
        <li><strong>Послідовне опанування основ і просунутих патернів React 19:</strong> Від чистих JS-трансформацій, JSX, пропсів і <code>useState</code> (<code>Task01</code>–<code>Task20</code>) здійснено перехід до імперативного доступу через <code>useRef</code>, <code>forwardRef</code>, <code>useImperativeHandle</code>, рендерингу поза деревом через <code>createPortal</code>, глобального стану на <code>Context API</code> та структурованого <code>useReducer</code> (<code>Task21</code>–<code>Task37</code>).</li>
        <li><strong>Архітектурна єдність через компонент <code>LabShowcase</code>:</strong> Замість дублювання інтерфейсу для кожної вправи спроєктовано перевикористовувану оболонку <code>LabShowcase.jsx</code> із групуванням, синхронізацією URL-якоря <code>#task-N</code>, механізмом примусового скидання стану <code>resetKey</code> та вбудованим переглядачем коду через Vite <code>?raw</code>.</li>
        <li><strong>Надійна ізоляція та мультимодульна збірка Vite 6:</strong> Використання просторів імен <code>.task-scope-1</code>..<code>.task-scope-37</code> унеможливило конфлікти стилів між 37 різнорідними інтерфейсами, а мультирежимна конфігурація <code>vite.config.js</code> забезпечила незалежне розгортання модулів <code>lab8/</code> і <code>lab9/</code> на GitHub Pages.</li>
        <li><strong>Готовність до самостійної демонстрації та захисту:</strong> Обидва застосунки працюють повністю автономно у браузері без зовнішніх серверних залежностей і доступні за прямими посиланнями як самостійні інтерактивні вебпроєкти.</li>
    </ol>
</div>`,
  },
];

const REACT_PROJECT_RECORD_DATA = {
  labId: 'react',
  tabLabel: 'React-проєкт',
  tabFullLabel: 'React-проєкт (Udemy 37 тасок)',
  activeByDefault: false,
  projectTitle: 'React Complete Guide — 37 практичних тасок (ЛР №8–№9)',
  student: 'Андронов Данило Юрійович',
  group: 'ІС-43',
  certificateId: 'UC-c45ec0a4-f10a-4df0-ad7f-434e9b9b5375',
  links: REACT_PROJECT_LINKS,
  subtabs: REACT_SUBTABS,
};

function renderReactProjectSidebarPills() {
  const buttonsHtml = REACT_SUBTABS.map(
    (tab, index) =>
      `                <button class="subtab-pill${index === 0 ? ' active' : ''}" data-target="${escapeReactHtml(tab.id)}">${escapeReactHtml(tab.pillLabel)}</button>`
  ).join('\n');

  return `            <!-- Підвкладки для React-проєкту (37 практичних тасок) -->
            <div id="react-subtabs" class="subtabs-group" style="display: none;">
${buttonsHtml}
            </div>`;
}

function renderReactProjectSections() {
  return REACT_SUBTABS.map(
    (tab, index) =>
      `            <section id="${escapeReactHtml(tab.id)}" class="tab-content${index === 0 ? ' active' : ''}">
                ${tab.html}
            </section>`
  ).join('\n\n');
}

function mountReactProjectReport(doc = typeof document !== 'undefined' ? document : null) {
  if (!doc) return false;

  const sidebar = doc.querySelector('.subtabs-sidebar');
  const displayArea = doc.getElementById('info-display-area') || doc.querySelector('.content-display-area');
  if (!sidebar || !displayArea) return false;

  if (!doc.getElementById('react-subtabs')) {
    sidebar.insertAdjacentHTML('beforeend', renderReactProjectSidebarPills());
  }

  const placeholder = doc.getElementById('other-labs-container');
  const existingFirstSection = doc.getElementById(REACT_SUBTABS[0].id);
  if (!existingFirstSection) {
    if (placeholder) {
      placeholder.insertAdjacentHTML('beforebegin', renderReactProjectSections());
    } else {
      displayArea.insertAdjacentHTML('beforeend', renderReactProjectSections());
    }
  }

  return true;
}

if (typeof window !== 'undefined') {
  window.REACT_PROJECT_RECORD_DATA = REACT_PROJECT_RECORD_DATA;
  window.renderReactProjectSidebarPills = renderReactProjectSidebarPills;
  window.renderReactProjectSections = renderReactProjectSections;
  window.mountReactProjectReport = mountReactProjectReport;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    REACT_PROJECT_RECORD_DATA,
    REACT_PROJECT_LINKS,
    REACT_LAB8_TASKS,
    REACT_LAB9_TASKS,
    REACT_SUBTABS,
    escapeReactHtml,
    renderReactCodeBlock,
    renderReactProjectSidebarPills,
    renderReactProjectSections,
    mountReactProjectReport,
  };
}
})();
