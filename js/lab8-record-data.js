'use strict';

/**
 * Модуль інтеграції звіту ЛР №8 у портал IC-43_appRECORD-AndronovDanilo-FIOT-2026.
 * Структура даних і CSS-класи узгоджені з index.html та js/script.js.
 *
 * Виконавець: Андронов Данило Юрійович, група ІС-43 (№1 у списку, Варіант №1).
 */

(() => {
function escapeLab8Html(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function renderLab8CodeBlock(rawCode) {
  return `<div class="code-container"><pre>${escapeLab8Html(rawCode)}</pre></div>`;
}

const LAB8_LINKS = [
  {
    group: '1. WEB-застосунок із React-завданнями ЛР №8 (Tasks 1–20, LR_IC-43_Andronov)',
    repoLabel: 'Репозиторій на GitHub',
    repoUrl: 'https://github.com/AndronovDanilo/LR_IC-43_Andronov',
    liveLabel: 'Жива сторінка ЛР №8 (GitHub Pages)',
    liveUrl: 'https://andronovdanilo.github.io/LR_IC-43_Andronov/lab8/',
  },
  {
    group: '2. Звітний HTML-документ (appRECORD)',
    repoLabel: 'Репозиторій на GitHub',
    repoUrl: 'https://github.com/AndronovDanilo/IC-43_appRECORD-AndronovDanilo-FIOT-2026',
    liveLabel: 'Жива сторінка (GitHub Pages)',
    liveUrl: 'https://andronovdanilo.github.io/IC-43_appRECORD-AndronovDanilo-FIOT-2026/',
  },
];

// ============================================================================
// Блок коду для Tasks 1–6: JS Refresher, JSX, компоненти та props
// ============================================================================

const CODE_TASK_01 = `// Task 1 — JS-функція combine(a, b, c)
export function combine(a, b, c) {
  return (a * b) / c;
}`;

const CODE_TASK_02 = `// Task 2 — Перетворення масиву чисел у масив об'єктів через .map()
export function transformToObjects(numberArray) {
  return numberArray.map((number) => {
    return { val: number };
  });
}

// Приклад: transformToObjects([1, 2, 3]) => [{ val: 1 }, { val: 2 }, { val: 3 }]`;

const CODE_TASK_03 = `// Task 3 — Створення та іменований експорт компонента <MainGoal />
export function MainGoal() {
  return <p>My main goal: Learn React from the ground up.</p>;
}

function App() {
  return (
    <div id="app">
      <h1>Time to Practice!</h1>
      <p>
        Build a <code>&lt;MainGoal&gt;</code> component and insert it below this text.
      </p>
      <MainGoal />
    </div>
  );
}

export default App;`;

const CODE_TASK_04 = `// Task 4 — Виведення динамічних даних із userData у JSX
export const userData = {
  firstName: 'Maximilian',
  lastName: 'Schwarzmüller',
  title: 'Instructor',
};

export function User() {
  return (
    <div id="user" data-testid="user">
      <h2>
        {userData.firstName} {userData.lastName}
      </h2>
      <p>{userData.title}</p>
    </div>
  );
}

function App() {
  return (
    <div id="app">
      <h1>Time to Practice</h1>
      <p>Welcome on board of this course! You got this 💪</p>
      <User />
    </div>
  );
}

export default App;`;

const CODE_TASK_05 = `// Task 5 — Передача пропсів title та description у <CourseGoal />
export function CourseGoal({ title, description }) {
  return (
    <li>
      <h2>{title}</h2>
      <p>{description}</p>
    </li>
  );
}

function App() {
  return (
    <div id="app" data-testid="app">
      <h1>Time to Practice</h1>
      <p>One course, many goals! 🎯</p>
      <ul>
        <CourseGoal
          title="Learn React"
          description="In-depth"
        />
        <CourseGoal
          title="Practice"
          description="Practice working with React, components etc"
        />
      </ul>
    </div>
  );
}

export default App;`;

const CODE_TASK_06 = `// Task 6 — Композиція компонента <Card name={...}>{children}</Card>
export function Card({ name, children }) {
  return (
    <article className="card">
      <h2>{name}</h2>
      {children}
    </article>
  );
}

function App() {
  return (
    <div id="app">
      <h1>Available Experts</h1>
      <Card name="Anthony Blake">
        <p>
          Blake is a professor of Computer Science at the University of
          Illinois.
        </p>
        <p>
          <a href="mailto:blake@example.com">Email Anthony</a>
        </p>
      </Card>

      <Card name="Maria Miles">
        <p>
          Maria is a professor of Computer Science at the University of
          Illinois.
        </p>
        <p>
          <a href="mailto:blake@example.com">Email Maria</a>
        </p>
      </Card>
    </div>
  );
}

export default App;`;

const CODE_TASK_06_CSS = `/* Ключові стилі картки профілю для Task 6 */
.card {
  margin: 2rem auto;
  padding: 2rem;
  max-width: 30rem;
  border-radius: 6px;
  background: linear-gradient(#254041, #203031);
  box-shadow: 0 0 8px rgba(0, 0, 0, 0.3);
}

.card h2 {
  margin: 0;
  font-family: 'Lato', sans-serif;
  font-weight: bold;
  font-size: 1.5rem;
  color: #e5d9f1;
}

.card a {
  color: #b3f4f6;
  text-decoration: none;
}`;

// ============================================================================
// Блок коду для Tasks 7–12: Події, useState, умовний рендеринг і списки
// ============================================================================

const CODE_TASK_07 = `// Task 7 — Обробка події onClick={handleLogin}
export const user = {
  email: '',
  password: '',
  loggedIn: false,
};

function App() {
  function handleLogin() {
    user.email = 'test@example.com';
    user.password = 'test';
    user.loggedIn = true;
  }

  return (
    <div id="app">
      <h1>User Login</h1>
      <p>
        <label>Email</label>
        <input type="email" />
      </p>
      <p>
        <label>Password</label>
        <input type="password" />
      </p>
      <p id="actions">
        <button onClick={handleLogin}>Login</button>
      </p>
    </div>
  );
}

export default App;`;

const CODE_TASK_08 = `// Task 8 — Передача аргументу у функцію-обробник події
export const user = {
  name: '',
};

function App() {
  function handleCreateUser(name) {
    user.name = name;
  }

  return (
    <div id="app">
      <h1>User Login</h1>
      <p>
        <label>Name</label>
        <input type="text" />
      </p>
      <p id="actions">
        <button onClick={() => handleCreateUser('Max')}>Create User</button>
      </p>
    </div>
  );
}

export default App;`;

const CODE_TASK_09 = `// Task 9 — Зміна ціни через React.useState()
import React from 'react';

export default function App() {
  const [price, setPrice] = React.useState(100);

  function clickHandler() {
    setPrice(75);
  }

  return (
    <div>
      <p data-testid="price">\${price}</p>
      <button onClick={clickHandler}>Apply Discount</button>
    </div>
  );
}`;

const CODE_TASK_10 = `// Task 10 — Умовний рендеринг діалогу попередження #alert
import React from 'react';

export default function App() {
  const [isDeleting, setIsDeleting] = React.useState(false);

  function handleDelete() {
    setIsDeleting(true);
  }

  function handleProceed() {
    setIsDeleting(false);
  }

  let warning;

  if (isDeleting) {
    warning = (
      <div data-testid="alert" id="alert">
        <h2>Are you sure?</h2>
        <p>These changes can't be reverted!</p>
        <button onClick={handleProceed}>Proceed</button>
      </div>
    );
  }

  return (
    <div>
      {warning}
      <button onClick={handleDelete}>Delete</button>
    </div>
  );
}`;

const CODE_TASK_11 = `// Task 11 — Перемикання CSS-класу 'active' через useState
import React from 'react';

export default function App() {
  const [highlighted, setHighlighted] = React.useState(false);

  function handleClick() {
    setHighlighted((isHighlighted) => !isHighlighted);
  }

  return (
    <div>
      <p className={highlighted ? 'active' : undefined}>Style me!</p>
      <button onClick={handleClick}>Toggle style</button>
    </div>
  );
}`;

const CODE_TASK_12 = `// Task 12 — Рендеринг списку DUMMY_TODOS через .map() та компонент <Todo />
export function Todo({ text }) {
  return <li>{text}</li>;
}

export const DUMMY_TODOS = [
  'Learn React',
  'Practice React',
  'Profit!',
];

export default function App() {
  return (
    <ul>
      {DUMMY_TODOS.map((todo) => (
        <Todo key={todo} text={todo} />
      ))}
    </ul>
  );
}`;

// ============================================================================
// Блок коду для Tasks 13–16: Фрагменти, гнучкий UI та Two-Way Binding
// ============================================================================

const CODE_TASK_13 = `// Task 13 — Використання React Fragment (<>...</>) без зайвих DOM-вузлів
function Summary({ text }) {
  return (
    <>
      <h1>Summary</h1>
      <p>{text}</p>
    </>
  );
}

function App() {
  return (
    <div id="app" data-testid="app">
      <Summary text="Fragments help you avoid unnecessary HTML elements." />
    </div>
  );
}

export default App;`;

const CODE_TASK_14 = `// Task 14 — Поліморфний <Input richText ...props />
export function Input({ richText, ...props }) {
  if (richText) {
    return <textarea {...props} />;
  }

  return <input {...props} />;
}

function App() {
  return (
    <div id="content">
      <Input type="text" placeholder="Your name" />
      <Input richText placeholder="Your message" />
    </div>
  );
}

export default App;`;

const CODE_TASK_15 = `// Task 15 — Гнучкий компонент <Button mode Icon ...props /> з іконками
export function PlusIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
      <path d="M10.75 4.75a.75.75 0 00-1.5 0v4.5h-4.5a.75.75 0 000 1.5h4.5v4.5a.75.75 0 001.5 0v-4.5h4.5a.75.75 0 000-1.5h-4.5v-4.5z" />
    </svg>
  );
}

export function HomeIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
      <path
        fillRule="evenodd"
        d="M9.293 2.293a1 1 0 011.414 0l7 7A1 1 0 0117 11h-1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-3a1 1 0 00-1-1H9a1 1 0 00-1 1v3a1 1 0 01-1 1H5a1 1 0 01-1-1v-6H3a1 1 0 01-.707-1.707l7-7z"
        clipRule="evenodd"
      />
    </svg>
  );
}

export function Button({ children, className, mode = 'filled', Icon, ...props }) {
  let cssClasses = \`button \${mode}-button\`;

  if (Icon) {
    cssClasses += ' icon-button';
  }

  if (className) {
    cssClasses += ' ' + className;
  }

  return (
    <button className={cssClasses} {...props}>
      {Icon && (
        <span className="button-icon">
          <Icon />
        </span>
      )}
      <span>{children}</span>
    </button>
  );
}

function App() {
  return (
    <div id="app">
      <section>
        <h2>Filled Button (Default)</h2>
        <p><Button>Default</Button></p>
        <p><Button mode="filled">Filled (Default)</Button></p>
      </section>
      <section>
        <h2>Button with Outline</h2>
        <p><Button mode="outline">Outline</Button></p>
      </section>
      <section>
        <h2>Text-only Button</h2>
        <p><Button mode="text">Text</Button></p>
      </section>
      <section>
        <h2>Button with Icon</h2>
        <p><Button Icon={HomeIcon}>Home</Button></p>
        <p><Button Icon={PlusIcon} mode="text">Add</Button></p>
      </section>
      <section>
        <h2>Buttons Should Support Any Props</h2>
        <p><Button mode="filled" disabled>Disabled</Button></p>
        <p><Button onClick={() => console.log('Clicked!')}>Click me</Button></p>
      </section>
    </div>
  );
}

export default App;`;

const CODE_TASK_15_CSS = `/* Основні класи варіантів <Button /> */
.button {
  display: inline-block;
  margin: 0.5rem;
  padding: 0.5rem 1rem;
  border: none;
  background: transparent;
  font-family: 'Lato', sans-serif;
  cursor: pointer;
  border-radius: 2px;
}

.icon-button { display: inline-flex; align-items: center; gap: 0.5rem; }
.button-icon { width: 1rem; height: 1rem; }
.filled-button { background: linear-gradient(#7fa1f7, #6085e4); color: #030a1b; }
.filled-button:disabled { background: #a3a9b7; color: #3a445c; cursor: not-allowed; }
.outline-button { border: 1px solid #2658d6; color: #2658d6; }
.text-button { color: #2658d6; }`;

const CODE_TASK_16 = `// Task 16 — Двостороннє зв'язування (Two-Way Binding) для відгуку та імені
import { useState } from 'react';

export function Review({ feedback, student }) {
  return (
    <figure>
      <blockquote>
        <p>{feedback}</p>
      </blockquote>
      <figcaption>{student}</figcaption>
    </figure>
  );
}

export default function App() {
  const [studentName, setStudentName] = useState('');
  const [feedback, setFeedback] = useState('');

  function handleChangeName(event) {
    setStudentName(event.target.value);
  }

  function handleChangeFeedback(event) {
    setFeedback(event.target.value);
  }

  return (
    <>
      <section id="feedback">
        <h2>Please share some feedback</h2>
        <p>
          <label>Your Feedback</label>
          <textarea onChange={handleChangeFeedback} value={feedback} />
        </p>
        <p>
          <label>Your Name</label>
          <input type="text" onChange={handleChangeName} value={studentName} />
        </p>
      </section>
      <section id="draft">
        <h2>Your feedback</h2>
        <Review feedback={feedback} student={studentName} />
        <p>
          <button>Save</button>
        </p>
      </section>
    </>
  );
}`;

// ============================================================================
// Блок коду для Tasks 17–20: Динамічна стилізація компонентів
// ============================================================================

const CODE_TASK_17 = `// Task 17 — Динамічний inline-стиль (style={{ color: textColor }})
import React from 'react';

function App() {
  const [choice, setChoice] = React.useState(null);

  let textColor = 'white';

  if (choice === 'yes') {
    textColor = 'green';
  } else if (choice === 'no') {
    textColor = 'red';
  }

  return (
    <div id="app">
      <h1 style={{ color: textColor }}>CSS is great!</h1>
      <menu>
        <li>
          <button onClick={() => setChoice('yes')}>Yes</button>
        </li>
        <li>
          <button onClick={() => setChoice('no')}>No</button>
        </li>
      </menu>
    </div>
  );
}

export default App;`;

const CODE_TASK_18 = `// Task 18 — Динамічний CSS-клас (highlight-green / highlight-red)
import React from 'react';

function App() {
  const [choice, setChoice] = React.useState(null);

  let cssClass;

  if (choice === 'yes') {
    cssClass = 'highlight-green';
  } else if (choice === 'no') {
    cssClass = 'highlight-red';
  }

  return (
    <div id="app">
      <h1 className={cssClass}>CSS is great!</h1>
      <menu>
        <li>
          <button onClick={() => setChoice('yes')}>Yes</button>
        </li>
        <li>
          <button onClick={() => setChoice('no')}>No</button>
        </li>
      </menu>
    </div>
  );
}

export default App;`;

const CODE_TASK_19 = `// Task 19 — Перемикач inline-стилю red / white через useState
import React from 'react';

export default function App() {
  const [highlighted, setHighlighted] = React.useState(false);

  function clickHandler() {
    setHighlighted((isHighlighted) => !isHighlighted);
  }

  return (
    <div>
      <p style={{ color: highlighted ? 'red' : 'white' }}>Style me!</p>
      <button onClick={clickHandler}>Toggle style</button>
    </div>
  );
}`;

const CODE_TASK_20 = `// Task 20 — Компонент профілю із зовнішніми CSS-стилями та обробником кліку
import React from 'react';
import './styles.css';

export default function App() {
  const clickHandler = () => {
    console.log('Clicked!');
  };

  return (
    <div>
      <h2>You're logged in!</h2>
      <p>Welcome to your user profile!</p>
      <button onClick={clickHandler}>Click me!</button>
    </div>
  );
}`;

// ============================================================================
// Підвкладки ЛР №8
// ============================================================================

const LAB8_SUBTABS = [
  {
    id: 'lab8-topic',
    pillLabel: 'Тема, мета, посилання та застосунок',
    title: 'Лабораторна робота №8',
    html: `<h2>Лабораторна робота №8</h2>
<div class="info-card">
    <p><strong>Тема:</strong> ОСНОВИ БІБЛІОТЕКИ REACT. JS REFRESHER, JSX, КОМПОНЕНТИ, PROPS, ПОДІЇ, СТАН (<code>useState</code>), УМОВНИЙ РЕНДЕРИНГ ТА ДИНАМІЧНА СТИЛІЗАЦІЯ (ЗАВДАННЯ 1–20).</p>
    <p><strong>Мета:</strong> Закріпити ключові можливості JavaScript для React, навчитися будувати й експортувати функціональні компоненти на JSX, передавати дані через <code>props</code> і <code>children</code>, керувати станом інтерфейсу за допомогою хука <code>useState</code>, реалізовувати обробники подій, списки через <code>.map()</code>, фрагменти, двостороннє зв'язування форм і динамічну стилізацію.</p>
    <p><strong>Виконавець:</strong> Андронов Данило Юрійович, група <strong>ІС-43</strong> (№1 у списку, Варіант №1).</p>
</div>

<h3>Огляд та структура реалізованих завдань (Tasks 1–20):</h3>
<p>Усі 20 практичних завдань ЛР №8 зібрано в інтерактивний React 19 застосунок на базі Vite у репозиторії <code>LR_IC-43_Andronov</code> (вихідний код у <code>react-labs/src/tasks/lab8/</code>, готова статична збірка у <code>lab8/</code>). Кожне завдання має окремий маршрут за якорем <code>#task-N</code>, живий інтерактивний стенд і перегляд коду.</p>
<ul>
    <li><strong>Tasks 1–6:</strong> JS Refresher (<code>combine</code>, <code>transformToObjects</code>), створення та експорт <code>&lt;MainGoal /&gt;</code>, дані з об'єкта <code>userData</code>, пропси <code>&lt;CourseGoal /&gt;</code> і композиція <code>&lt;Card&gt;{children}&lt;/Card&gt;</code>.</li>
    <li><strong>Tasks 7–12:</strong> події <code>onClick</code> без параметрів і з аргументами, стан ціни у <code>useState</code>, умовний рендеринг блоку <code>#alert</code>, перемикання класу <code>active</code> та рендеринг списку <code>DUMMY_TODOS</code>.</li>
    <li><strong>Tasks 13–16:</strong> React Fragments (<code>&lt;&gt;...&lt;/&gt;</code>), поліморфні <code>&lt;Input /&gt;</code> і <code>&lt;Button /&gt;</code> із пробросом <code>...props</code> та іконками, двостороннє зв'язування форми відгуку.</li>
    <li><strong>Tasks 17–20:</strong> динамічні inline-стилі, динамічні CSS-класи за вибором стану та підключення зовнішніх стилів.</li>
</ul>

<h3>Місце розташування проєктів та живих сторінок:</h3>
<div class="links-card">
    <ul>
${LAB8_LINKS.map(
  (link) => `        <li>
            <strong>${escapeLab8Html(link.group)}:</strong><br>
            &bull; ${escapeLab8Html(link.repoLabel)}: <a href="${escapeLab8Html(link.repoUrl)}" target="_blank" rel="noopener noreferrer">${escapeLab8Html(link.repoUrl)}</a><br>
            &bull; ${escapeLab8Html(link.liveLabel)}: <a href="${escapeLab8Html(link.liveUrl)}" target="_blank" rel="noopener noreferrer">${escapeLab8Html(link.liveUrl)}</a>
        </li>`
).join('\n')}
    </ul>
</div>

<h3>Сертифікат про проходження курсу Udemy</h3>
<div class="links-card">
    <p><strong>Курс:</strong> React - The Complete Guide (incl. Next.js, Redux) &middot; <strong>Викладач:</strong> Academind by Maximilian Schwarzmüller</p>
    <p><strong>Студент:</strong> Андронов Данило &middot; <strong>Дата:</strong> 13.12.2026 &middot; <strong>Тривалість:</strong> 71.5 год. &middot; <strong>Номер:</strong> <code>UC-c45ec0a4-f10a-4df0-ad7f-434e9b9b5375</code></p>
    <ul>
        <li>&bull; Офіційна перевірка на Udemy: <a href="https://ude.my/UC-c45ec0a4-f10a-4df0-ad7f-434e9b9b5375" target="_blank" rel="noopener noreferrer">https://ude.my/UC-c45ec0a4-f10a-4df0-ad7f-434e9b9b5375</a></li>
        <li>&bull; Сертифікат у форматі PDF: <a href="images/udemy-react-certificate.pdf" target="_blank" rel="noopener noreferrer">Завантажити PDF</a></li>
    </ul>
    <figure style="background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 8px; padding: 12px; text-align: center; margin: 16px 0 0 0;">
        <img src="images/udemy-react-certificate.png" alt="Сертифікат Udemy — React - The Complete Guide (Андронов Данило)" style="max-width: 100%; height: auto; border: 1px solid #cbd5e1; border-radius: 4px;">
        <figcaption style="font-size: 12px; color: #64748b; margin-top: 8px; font-weight: 600;">Сертифікат Udemy № UC-c45ec0a4-f10a-4df0-ad7f-434e9b9b5375 — React - The Complete Guide (incl. Next.js, Redux)</figcaption>
    </figure>
</div>

<h3>Живий попередній перегляд ЛР №8 (GitHub Pages):</h3>
<div class="preview-box" style="padding: 12px; background: #0f172a; border: 2px solid #334155;">
    <div style="display: flex; justify-content: space-between; align-items: center; padding: 8px 14px; background: #1e293b; border-radius: 6px 6px 0 0; color: #94a3b8; font-size: 12px;">
        <span>🌐 Інтерактивна вітрина React-завдань ЛР №8 (Tasks 1–20):</span>
        <span style="color: #38bdf8; font-weight: bold;">andronovdanilo.github.io/LR_IC-43_Andronov/lab8/</span>
    </div>
    <iframe src="https://andronovdanilo.github.io/LR_IC-43_Andronov/lab8/" style="width: 100%; height: 720px; border: none; background: #ffffff; border-radius: 0 0 6px 6px;" title="Лабораторна робота №8 — React Tasks 1–20 Live Preview"></iframe>
</div>`,
  },
  {
    id: 'lab8-js-basics',
    pillLabel: 'JS Refresher та базові компоненти (1–6)',
    title: 'JS Refresher та базові компоненти (Tasks 1–6)',
    html: `<h2>JS Refresher та базові компоненти React (Tasks 1–6)</h2>
<div class="info-card">
    <p><strong>Файли у <code>LR_IC-43_Andronov/react-labs/src/tasks/lab8/</code>:</strong> <code>Task01Combine.jsx</code>, <code>Task02TransformToObjects.jsx</code>, <code>Task03MainGoal.jsx</code>, <code>Task04User.jsx</code>, <code>Task05CourseGoal.jsx</code>, <code>Task06Card.jsx</code>.</p>
    <p>Перший блок вправ охоплює базові операції JavaScript (чисті функції й перетворення масивів методом <code>.map()</code>), а також фундамент React: оголошення й іменований експорт компонентів, інтерполяцію даних у JSX, передачу <code>props</code> і композицію через <code>children</code>.</p>
</div>

<h3>Task 1 — Функція <code>combine(a, b, c)</code></h3>
<p>Чиста функція приймає три числові параметри та повертає результат виразу <code>a * b / c</code>. В інтерактивній вітрині <code>Task01Combine.jsx</code> обгортка на базі <code>useState</code> дає змогу перевіряти будь-які значення й готові пресети в реальному часі.</p>
${renderLab8CodeBlock(CODE_TASK_01)}

<h3>Task 2 — Метод масивів <code>.map()</code> у <code>transformToObjects()</code></h3>
<p>Функція <code>transformToObjects(numberArray)</code> перетворює кожне число вхідного масиву на об'єкт формату <code>{ val: number }</code> без мутації вихідного масиву. Саме цей прийом у React застосовується для трансформації масивів даних у масиви JSX-елементів.</p>
${renderLab8CodeBlock(CODE_TASK_02)}

<h3>Task 3 — Створення та експорт кастомного компонента <code>&lt;MainGoal /&gt;</code></h3>
<p>Компонент <code>MainGoal</code> оголошено з іменованим експортом <code>export function MainGoal()</code> і вбудовано в розмітку кореневого компонента <code>App</code>. Назва компонента починається з великої літери, щоб JSX відрізняв його від стандартних HTML-тегів.</p>
${renderLab8CodeBlock(CODE_TASK_03)}

<h3>Task 4 — Виведення динамічних значень у JSX (<code>&lt;User /&gt;</code>)</h3>
<p>Властивості експортованого об'єкта <code>userData</code> (<code>firstName</code>, <code>lastName</code>, <code>title</code>) підставляються в JSX усередину фігурних дужок <code>{...}</code>, що автоматично екранує вивід і формує актуальну картку профілю.</p>
${renderLab8CodeBlock(CODE_TASK_04)}

<h3>Task 5 — Передача аргументів через пропси (<code>&lt;CourseGoal /&gt;</code>)</h3>
<p>Деструктуризація <code>({ title, description })</code> у сигнатурі <code>CourseGoal</code> дає змогу повторно використовувати той самий шаблон <code>&lt;li&gt;</code> із різним вмістом, переданим через атрибути JSX у батьківському <code>App</code>.</p>
${renderLab8CodeBlock(CODE_TASK_05)}

<h3>Task 6 — Композиція компонентів через <code>children</code> (<code>&lt;Card /&gt;</code>)</h3>
<p>Компонент <code>Card</code> приймає заголовок через проп <code>name</code>, а довільну вкладену JSX-розмітку (абзаци опису, поштові посилання) виводить через вбудований проп <code>children</code>. Картка оформлена градієнтним фоном і тінню в класі <code>.card</code>.</p>
${renderLab8CodeBlock(CODE_TASK_06)}
${renderLab8CodeBlock(CODE_TASK_06_CSS)}`,
  },
  {
    id: 'lab8-state-events',
    pillLabel: 'Події, useState, умови і списки (7–12)',
    title: 'Події, useState, умовний рендеринг і списки (Tasks 7–12)',
    html: `<h2>Події, керування станом (<code>useState</code>), умовний рендеринг і списки (Tasks 7–12)</h2>
<div class="info-card">
    <p><strong>Файли у <code>LR_IC-43_Andronov/react-labs/src/tasks/lab8/</code>:</strong> <code>Task07LoginEvent.jsx</code>, <code>Task08CreateUser.jsx</code>, <code>Task09DiscountState.jsx</code>, <code>Task10ConditionalAlert.jsx</code>, <code>Task11ToggleStyle.jsx</code>, <code>Task12TodoList.jsx</code>.</p>
    <p>Другий блок завдань демонструє перехід від простих JavaScript-обробників подій до реактивного керування станом через <code>React.useState</code>, умовної побудови інтерфейсу та генерації списків.</p>
</div>

<h3>Task 7 — Обробка кліку <code>onClick={handleLogin}</code></h3>
<p>У проп <code>onClick</code> передається саме посилання на функцію <code>handleLogin</code>, а не її негайний виклик. Під час натискання кнопки оновлюються поля експортованого об'єкта <code>user</code>; водночас приклад наочно показує, що зміна звичайної змінної без <code>useState</code> не ініціює повторний рендер компонента.</p>
${renderLab8CodeBlock(CODE_TASK_07)}

<h3>Task 8 — Передача аргументів в обробник подій</h3>
<p>Щоб передати параметр <code>'Max'</code> у функцію <code>handleCreateUser(name)</code> саме в момент кліку, використовується анонімна стрілочна функція <code>onClick={() =&gt; handleCreateUser('Max')}</code>.</p>
${renderLab8CodeBlock(CODE_TASK_08)}

<h3>Task 9 — Реактивний стан ціни через <code>React.useState</code></h3>
<p>Виклик <code>React.useState(100)</code> повертає поточне значення <code>price</code> та сеттер <code>setPrice</code>. Натискання кнопки <em>Apply Discount</em> викликає <code>setPrice(75)</code>, що запускає повторний рендер <code>App</code> та оновлює <code>$100</code> на <code>$75</code> у DOM.</p>
${renderLab8CodeBlock(CODE_TASK_09)}

<h3>Task 10 — Умовний рендеринг діалогу підтвердження (<code>#alert</code>)</h3>
<p>Стан <code>isDeleting</code> (початково <code>false</code>) визначає, чи записується JSX-блок попередження <code>&lt;div id="alert"&gt;</code> у змінну <code>warning</code>. Кнопка <em>Delete</em> встановлює стан у <code>true</code> і відкриває діалог, а кнопка <em>Proceed</em> повертає <code>false</code> і прибирає його з DOM.</p>
${renderLab8CodeBlock(CODE_TASK_10)}

<h3>Task 11 — Перемикання CSS-класу через функціональне оновлення стану</h3>
<p>Для інвертування булевого прапорця <code>highlighted</code> застосовано функціональну форму сеттера <code>setHighlighted(isHighlighted =&gt; !isHighlighted)</code>, яка гарантує актуальність попереднього значення. Клас <code>'active'</code> додається лише коли <code>highlighted === true</code>.</p>
${renderLab8CodeBlock(CODE_TASK_11)}

<h3>Task 12 — Рендеринг списку завдань із <code>.map()</code></h3>
<p>Масив <code>DUMMY_TODOS</code> трансформується у список <code>&lt;Todo /&gt;</code> за допомогою <code>.map()</code>. Кожен елемент отримує текстовий проп <code>text</code> та унікальний ключ <code>key</code> для коректного узгодження (reconciliation) у віртуальному DOM.</p>
${renderLab8CodeBlock(CODE_TASK_12)}`,
  },
  {
    id: 'lab8-composition',
    pillLabel: 'Фрагменти, гнучкий UI та Binding (13–16)',
    title: 'Фрагменти, гнучкі компоненти та Two-Way Binding (Tasks 13–16)',
    html: `<h2>Фрагменти, гнучкі компоненти та Two-Way Binding (Tasks 13–16)</h2>
<div class="info-card">
    <p><strong>Файли у <code>LR_IC-43_Andronov/react-labs/src/tasks/lab8/</code>:</strong> <code>Task13FragmentSummary.jsx</code>, <code>Task14FlexibleInput.jsx</code>, <code>Task15FlexibleButton.jsx</code>, <code>Task16FeedbackReview.jsx</code>.</p>
    <p>Цей набір завдань зосереджений на чистоті DOM-дерева та створенні перевикористовуваних UI-примітивів із пробросом пропсів (<code>...props</code>) і контрольованими полями введення.</p>
</div>

<h3>Task 13 — Використання React Fragments (<code>&lt;&gt;...&lt;/&gt;</code>)</h3>
<p>Компонент <code>Summary</code> повинен повернути два сусідні елементи (<code>&lt;h1&gt;</code> і <code>&lt;p&gt;</code>). Скорочений синтаксис фрагмента <code>&lt;&gt;...&lt;/&gt;</code> об'єднує їх на рівні JSX без додавання зайвого <code>&lt;div&gt;</code> у реальний DOM.</p>
${renderLab8CodeBlock(CODE_TASK_13)}

<h3>Task 14 — Гнучкий поліморфний компонент <code>&lt;Input /&gt;</code></h3>
<p>Залежно від булевого пропа <code>richText</code> компонент повертає або багаторядковий <code>&lt;textarea&gt;</code>, або стандартний <code>&lt;input&gt;</code>. Оператор залишкових властивостей <code>...props</code> автоматично передає атрибути <code>type</code>, <code>placeholder</code> та інші на відповідний DOM-елемент.</p>
${renderLab8CodeBlock(CODE_TASK_14)}

<h3>Task 15 — Настроювана кнопка <code>&lt;Button /&gt;</code> із режимами та іконками</h3>
<p>Компонент <code>Button</code> комбінує декілька механізмів гнучкого UI: значення за замовчуванням <code>mode = 'filled'</code> (підтримка <code>filled</code>, <code>outline</code>, <code>text</code>), передачу компонента іконки через проп <code>Icon</code> (<code>HomeIcon</code>, <code>PlusIcon</code>), об'єднання зовнішнього <code>className</code> та прокидання будь-яких нативних атрибутів кнопки (<code>disabled</code>, <code>onClick</code>) через <code>{...props}</code>.</p>
${renderLab8CodeBlock(CODE_TASK_15)}
${renderLab8CodeBlock(CODE_TASK_15_CSS)}

<h3>Task 16 — Двостороннє зв'язування (Two-Way Binding) у формі відгуку</h3>
<p>Поля <code>&lt;textarea&gt;</code> та <code>&lt;input&gt;</code> є контрольованими: їхні значення прив'язані до стану (<code>value={feedback}</code>, <code>value={studentName}</code>), а подія <code>onChange</code> синхронно оновлює стан. Завдяки цьому компонент <code>&lt;Review /&gt;</code> миттєво відображає попередній перегляд відгуку під час набору тексту.</p>
${renderLab8CodeBlock(CODE_TASK_16)}`,
  },
  {
    id: 'lab8-styling',
    pillLabel: 'Динамічна стилізація компонентів (17–20)',
    title: 'Динамічна стилізація компонентів (Tasks 17–20)',
    html: `<h2>Динамічна стилізація компонентів React (Tasks 17–20)</h2>
<div class="info-card">
    <p><strong>Файли у <code>LR_IC-43_Andronov/react-labs/src/tasks/lab8/</code>:</strong> <code>Task17DynamicInlineChoice.jsx</code>, <code>Task18DynamicClassChoice.jsx</code>, <code>Task19DynamicInlineToggle.jsx</code>, <code>Task20ProfileCss.jsx</code>.</p>
    <p>Заключний блок ЛР №8 порівнює підходи до динамічного оформлення елементів: обчислювані inline-стилі через об'єкт <code>style={{ ... }}</code>, умовну підстановку CSS-класів у <code>className</code> та підключення зовнішніх таблиць стилів.</p>
</div>

<h3>Task 17 — Динамічний inline-стиль за вибором користувача</h3>
<p>Стан <code>choice</code> набуває значень <code>'yes'</code>, <code>'no'</code> або <code>null</code>. На основі поточного вибору обчислюється змінна <code>textColor</code> (<code>'green'</code>, <code>'red'</code> або <code>'white'</code>), яка передається в <code>style={{ color: textColor }}</code> заголовка.</p>
${renderLab8CodeBlock(CODE_TASK_17)}

<h3>Task 18 — Динамічна зміна CSS-класу за вибором користувача</h3>
<p>На відміну від Task 17, замість inline-властивостей перемикається ім'я класу <code>cssClass</code> між <code>'highlight-green'</code> і <code>'highlight-red'</code>, що дає змогу тримати візуальні правила в окремому CSS-файлі.</p>
${renderLab8CodeBlock(CODE_TASK_18)}

<h3>Task 19 — Перемикач inline-стилю (Toggle Style)</h3>
<p>Тернарний оператор безпосередньо в JSX (<code>highlighted ? 'red' : 'white'</code>) перемикає колір тексту абзацу під час кожного натискання кнопки <em>Toggle style</em> із використанням функціонального оновлення стану.</p>
${renderLab8CodeBlock(CODE_TASK_19)}

<h3>Task 20 — Зовнішня таблиця стилів та базовий профіль</h3>
<p>Імпорт <code>./styles.css</code> підключає ізольовані стилі картки профілю користувача, а стрілочний обробник <code>clickHandler</code> фіксує натискання кнопки в консолі браузера.</p>
${renderLab8CodeBlock(CODE_TASK_20)}`,
  },
  {
    id: 'lab8-conclusions',
    pillLabel: 'ВИСНОВКИ до ЛР №8',
    title: 'Висновки до Лабораторної роботи №8',
    html: `<h2>Висновки до Лабораторної роботи №8</h2>
<div class="info-card">
    <p>Під час виконання лабораторної роботи №8 було опановано базові принципи побудови інтерфейсів у бібліотеці React та виконано всі 20 практичних завдань (Tasks 1–20):</p>
    <ol>
        <li><strong>JS Refresher та декларативний JSX:</strong> Повторено роботу з чистими функціями та методом масивів <code>.map()</code>, який у React є основою для трансформації колекцій даних у елементи списку (з обов'язковим атрибутом <code>key</code>). Відпрацьовано синтаксис JSX, іменований експорт і композицію через вбудований проп <code>children</code>.</li>
        <li><strong>Події та реактивний стан (<code>useState</code>):</strong> Порівняно звичайну мутацію зовнішнього об'єкта з керуванням станом через <code>useState</code>. Продемонстровано, що лише виклик функції-сеттера запускає повторний рендер компонента, а функціональне оновлення <code>prev =&gt; !prev</code> запобігає роботі із застарілим станом.</li>
        <li><strong>Умовний рендеринг, фрагменти та форми:</strong> Застосовано умовне відображення діалогу підтвердження (<code>#alert</code>), групування сусідніх елементів без зайвої обгортки через <code>&lt;&gt;...&lt;/&gt;</code> та двостороннє зв'язування полів (Two-Way Binding) із миттєвим оновленням попереднього перегляду.</li>
        <li><strong>Гнучкі компоненти та динамічна стилізація:</strong> Створено поліморфні компоненти <code>&lt;Input /&gt;</code> і <code>&lt;Button /&gt;</code> із пробросом довільних атрибутів <code>{...props}</code> та передачею компонента-іконки через пропси, а також порівняно динамічні inline-стилі з умовним перемиканням CSS-класів.</li>
        <li><strong>Інтеграція та деплой:</strong> Усі 20 завдань об'єднано в єдину інтерактивну Vite + React 19 вітрину у репозиторії <code>LR_IC-43_Andronov/lab8/</code> та інтегровано до звітного порталу <code>appRECORD</code>.</li>
    </ol>
</div>`,
  },
];

const LAB8_RECORD_DATA = {
  labNumber: 8,
  tabLabel: 'Лабораторна №8',
  tabFullLabel: 'Лабораторна робота №8',
  activeByDefault: false,
  variant: 1,
  student: 'Андронов Данило Юрійович',
  group: 'ІС-43',
  links: LAB8_LINKS,
  subtabs: LAB8_SUBTABS,
};

function renderLab8SidebarPills() {
  const buttonsHtml = LAB8_SUBTABS.map(
    (tab, index) =>
      `                <button class="subtab-pill${index === 0 ? ' active' : ''}" data-target="${escapeLab8Html(tab.id)}">${escapeLab8Html(tab.pillLabel)}</button>`
  ).join('\n');

  return `            <!-- Підвкладки для Лабораторної роботи №8 -->
            <div id="lab8-subtabs" class="subtabs-group" style="display: none;">
${buttonsHtml}
            </div>`;
}

function renderLab8Sections() {
  return LAB8_SUBTABS.map(
    (tab, index) =>
      `            <section id="${escapeLab8Html(tab.id)}" class="tab-content${index === 0 ? ' active' : ''}">
                ${tab.html}
            </section>`
  ).join('\n\n');
}

function mountLab8Report(doc = typeof document !== 'undefined' ? document : null) {
  if (!doc) return false;

  const sidebar = doc.querySelector('.subtabs-sidebar');
  const displayArea = doc.getElementById('info-display-area') || doc.querySelector('.content-display-area');
  if (!sidebar || !displayArea) return false;

  if (!doc.getElementById('lab8-subtabs')) {
    sidebar.insertAdjacentHTML('beforeend', renderLab8SidebarPills());
  }

  const placeholder = doc.getElementById('other-labs-container');
  const existingFirstSection = doc.getElementById(LAB8_SUBTABS[0].id);
  if (!existingFirstSection) {
    if (placeholder) {
      placeholder.insertAdjacentHTML('beforebegin', renderLab8Sections());
    } else {
      displayArea.insertAdjacentHTML('beforeend', renderLab8Sections());
    }
  }

  return true;
}

if (typeof window !== 'undefined') {
  window.LAB8_RECORD_DATA = LAB8_RECORD_DATA;
  window.renderLab8SidebarPills = renderLab8SidebarPills;
  window.renderLab8Sections = renderLab8Sections;
  window.mountLab8Report = mountLab8Report;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    LAB8_RECORD_DATA,
    LAB8_LINKS,
    LAB8_SUBTABS,
    escapeLab8Html,
    renderLab8CodeBlock,
    renderLab8SidebarPills,
    renderLab8Sections,
    mountLab8Report,
  };
}
})();
