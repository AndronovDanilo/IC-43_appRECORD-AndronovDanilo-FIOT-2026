'use strict';

/**
 * Модуль інтеграції звіту ЛР №9 у портал IC-43_appRECORD-AndronovDanilo-FIOT-2026.
 * Структура даних і CSS-класи узгоджені з index.html та js/script.js.
 *
 * Виконавець: Андронов Данило Юрійович, група ІС-43 (№1 у списку, Варіант №1).
 */

(() => {
function escapeLab9Html(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function renderLab9CodeBlock(rawCode) {
  return `<div class="code-container"><pre>${escapeLab9Html(rawCode)}</pre></div>`;
}

const LAB9_LINKS = [
  {
    group: '1. WEB-застосунок із React-завданнями ЛР №9 (Tasks 21–37, LR_IC-43_Andronov)',
    repoLabel: 'Репозиторій на GitHub',
    repoUrl: 'https://github.com/AndronovDanilo/LR_IC-43_Andronov',
    liveLabel: 'Жива сторінка ЛР №9 (GitHub Pages)',
    liveUrl: 'https://andronovdanilo.github.io/LR_IC-43_Andronov/lab9/',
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
// Блок коду для Tasks 21–25: Refs, forwardRef, useImperativeHandle та Portals
// ============================================================================

const CODE_TASK_21 = `// Task 21 — Програмний доступ до прихованого <input type="file"> через useRef
import React from 'react';

function App() {
  const filePicker = React.useRef();

  function handleStartPickImage() {
    filePicker.current.click();
  }

  return (
    <div id="app">
      <p>Please select an image</p>
      <p>
        <input
          data-testid="file-picker"
          type="file"
          accept="image/*"
          ref={filePicker}
        />
        <button onClick={handleStartPickImage}>Pick Image</button>
      </p>
    </div>
  );
}

export default App;`;

const CODE_TASK_22 = `// Task 22 — Таймер тренувань (useRef + setTimeout / clearTimeout)
import React from 'react';

export function Workout({ title, description, time, onComplete }) {
  const timer = React.useRef();

  function handleStartWorkout() {
    timer.current = setTimeout(handleStopWorkout, time);
  }

  function handleStopWorkout() {
    clearTimeout(timer.current);
    onComplete();
  }

  return (
    <article className="workout">
      <h3>{title}</h3>
      <p>{description}</p>
      <p>{time}</p>
      <p>
        <button onClick={handleStartWorkout}>Start</button>
        <button onClick={handleStopWorkout}>Stop</button>
      </p>
    </article>
  );
}

const workouts = [
  { title: 'Pushups', description: 'Do 30 pushups', time: 1000 * 60 * 3 },
  { title: 'Squats', description: 'Do 30 squats', time: 1000 * 60 * 2 },
  { title: 'Pullups', description: 'Do 10 pullups', time: 1000 * 60 * 3 },
];

function App() {
  const [completedWorkouts, setCompletedWorkouts] = React.useState([]);

  function handleWorkoutComplete(workoutTitle) {
    setCompletedWorkouts((prevCompletedWorkouts) => [
      ...prevCompletedWorkouts,
      workoutTitle,
    ]);
  }

  return (
    <main>
      <section>
        <h2>Choose a workout</h2>
        <ul>
          {workouts.map((workout) => (
            <li key={workout.title}>
              <Workout
                {...workout}
                onComplete={() => handleWorkoutComplete(workout.title)}
              />
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2>Completed workouts</h2>
        <ul>
          {completedWorkouts.map((workoutTitle, index) => (
            <li key={index}>{workoutTitle}</li>
          ))}
        </ul>
      </section>
    </main>
  );
}

export default App;`;

const CODE_TASK_23 = `// Task 23 — Проброс ref у кастомний компонент <Input /> через React.forwardRef
import React from 'react';

export const Input = React.forwardRef(function Input({ label, ...props }, ref) {
  return (
    <p className="control">
      <label>{label}</label>
      <input ref={ref} {...props} />
    </p>
  );
});

export const userData = {
  name: '',
  email: '',
};

export function App() {
  const name = React.useRef();
  const email = React.useRef();

  function handleSaveData() {
    const enteredName = name.current.value;
    const enteredEmail = email.current.value;

    userData.name = enteredName;
    userData.email = enteredEmail;
    console.log(userData);
  }

  return (
    <div id="app">
      <Input type="text" label="Your Name" ref={name} />
      <Input type="email" label="Your E-Mail" ref={email} />
      <p id="actions">
        <button onClick={handleSaveData}>Save Data</button>
      </p>
    </div>
  );
}`;

const CODE_TASK_24 = `// Task 24 — Експорт імперативного методу clear() через useImperativeHandle
import React from 'react';

export const Form = React.forwardRef(function Form(props, ref) {
  const form = React.useRef();

  React.useImperativeHandle(ref, () => {
    return {
      clear() {
        form.current.reset();
      },
    };
  });

  return (
    <form ref={form}>
      <p>
        <label>Name</label>
        <input type="text" />
      </p>
      <p>
        <label>Email</label>
        <input type="email" />
      </p>
      <p id="actions">
        <button>Save</button>
      </p>
    </form>
  );
});

export function App() {
  const form = React.useRef();

  function handleRestart() {
    form.current.clear();
  }

  return (
    <div id="app">
      <button onClick={handleRestart}>Restart</button>
      <Form ref={form} />
    </div>
  );
}`;

const CODE_TASK_25 = `// Task 25 — Рендеринг сповіщення <Toast /> у порталі #modal через createPortal
import React from 'react';
import { createPortal } from 'react-dom';

export function Toast({ message }) {
  const portalRoot = document.getElementById('modal') || document.body;

  return createPortal(
    <aside className="toast" data-testid="toast">
      <p>{message}</p>
    </aside>,
    portalRoot
  );
}

function App() {
  const [toastVisible, setToastVisible] = React.useState(false);

  function handleEnrol() {
    setToastVisible(true);

    setTimeout(() => {
      setToastVisible(false);
    }, 3000);
  }

  return (
    <div id="app">
      {toastVisible && <Toast message="Enrolled successfully!" />}
      <article>
        <h2>React Course</h2>
        <p>
          A course that teaches you React from the ground up and in great depth!
        </p>
        <button onClick={handleEnrol}>Enrol</button>
      </article>
    </div>
  );
}

export default App;`;

// ============================================================================
// Блок коду для Tasks 26–27: Context API та useReducer
// ============================================================================

const CODE_TASK_26 = `// Task 26 — Керування темою оформлення через React Context API
import React from 'react';

export const ThemeContext = React.createContext({
  theme: 'light',
  toggleTheme: () => {},
});

export function ThemeContextProvider({ children }) {
  const [theme, setTheme] = React.useState('light');

  const toggleTheme = () => {
    setTheme((prevTheme) => {
      return prevTheme === 'light' ? 'dark' : 'light';
    });
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function Header() {
  const themeCtx = React.useContext(ThemeContext);

  return (
    <header>
      <h1>Demo Website</h1>
      <button onClick={themeCtx.toggleTheme}>Toggle Theme</button>
    </header>
  );
}

export function Page() {
  const themeCtx = React.useContext(ThemeContext);

  return (
    <div id="app" className={themeCtx.theme}>
      <Header />
      <article>
        <h2>React Course</h2>
        <p>
          A course that teaches you React from the ground up and in great depth!
        </p>
      </article>
    </div>
  );
}

export default function App() {
  return (
    <ThemeContextProvider>
      <Page />
    </ThemeContextProvider>
  );
}`;

const CODE_TASK_27 = `// Task 27 — Керування станом лічильника через React.useReducer
import React from 'react';

export function counterReducer(state, action) {
  if (action.type === 'INCREMENT') {
    return { count: state.count + 1 };
  } else if (action.type === 'DECREMENT') {
    return { count: state.count - 1 };
  } else if (action.type === 'RESET') {
    return { count: 0 };
  }

  return state;
}

function App() {
  const [counterState, dispatchCounterAction] = React.useReducer(
    counterReducer,
    { count: 0 }
  );

  return (
    <div id="app">
      <h1>The (Final?) Counter</h1>
      <p id="actions">
        <button onClick={() => dispatchCounterAction({ type: 'INCREMENT' })}>
          Increment
        </button>
        <button onClick={() => dispatchCounterAction({ type: 'DECREMENT' })}>
          Decrement
        </button>
        <button onClick={() => dispatchCounterAction({ type: 'RESET' })}>
          Reset
        </button>
      </p>
      <p id="counter">{counterState.count}</p>
    </div>
  );
}

export default App;`;

// ============================================================================
// Блок коду для Tasks 28–37: Компонентні вправи, стан та стилізація
// ============================================================================

const CODE_TASK_28 = `// Task 28 — Перший JSX-компонент
import React from 'react';

export default function App() {
  return (
    <div>
      <h1>Exercise done!</h1>
      <p>Practicing React...</p>
    </div>
  );
}`;

const CODE_TASK_29 = `// Task 29 — Модульне винесення дочірнього компонента <ExerciseComponent />
export function ExerciseComponent() {
  return <h1>First exercise - done!</h1>;
}

function App() {
  return <ExerciseComponent />;
}

export default App;`;

const CODE_TASK_30 = `// Task 30 — Вітрина товарів <Product /> з передачею props та стилями
export function Product(props) {
  return (
    <article className="product">
      <h2>{props.title}</h2>
      <p className="price">\${props.price}</p>
      <p>{props.description}</p>
    </article>
  );
}

export default function App() {
  return (
    <div>
      <h1>My Demo Shop</h1>
      <Product title="Product 1" price="10" description="First product" />
      <Product title="Product 2" price="20" description="Second product" />
    </div>
  );
}`;

const CODE_TASK_31 = `// Task 31 — Композиція списку справ через універсальну обгортку <Card />
export function Card(props) {
  return <div className="card">{props.children}</div>;
}

export default function App() {
  return (
    <div>
      <h1>Todos</h1>

      <Card>
        <p>Please note: Below are just the most important todos - feel free to add more.</p>
      </Card>

      <ul>
        <li className="todo">
          <Card>
            <h2>Learn React</h2>
            <p>Learn React fundamentals &amp; explore core concepts</p>
          </Card>
        </li>
        <li className="todo">
          <Card>
            <h2>Practice React</h2>
            <p>Apply your knowledge &amp; build demo projects</p>
          </Card>
        </li>
      </ul>
    </div>
  );
}`;

const CODE_TASK_32 = `// Task 32 — Обробник кліку кнопки Bookmark
import React from 'react';

export default function App() {
  const clickHandler = () => {
    console.log('Stored!');
  };

  return <button onClick={clickHandler}>Bookmark</button>;
}`;

const CODE_TASK_33 = `// Task 33 — Іменований імпорт { useState } і застосування знижки ($100 -> $75)
import React, { useState } from 'react';

export default function App() {
  const [price, setPrice] = useState(100);

  function clickHandler() {
    setPrice(75);
  }

  return (
    <div>
      <p>\${price}</p>
      <button onClick={clickHandler}>Apply Discount</button>
    </div>
  );
}`;

const CODE_TASK_34 = `// Task 34 — Валідація довжини повідомлення в реальному часі
import React from 'react';

export default function App() {
  const [messageValidity, setMessageValidity] = React.useState('Invalid');

  function messageChangeHandler(event) {
    const value = event.target.value;
    if (value.trim().length < 3) {
      setMessageValidity('Invalid');
    } else {
      setMessageValidity('Valid');
    }
  }

  return (
    <form>
      <label>Your message</label>
      <input type="text" onChange={messageChangeHandler} />
      <p>{messageValidity} message</p>
    </form>
  );
}`;

const CODE_TASK_35 = `// Task 35 — Лічильник із функціональним оновленням prevCounter => prevCounter + 1
import React from 'react';

export default function App() {
  const [counter, setCounter] = React.useState(0);

  function incrementCounterHandler() {
    setCounter((prevCounter) => prevCounter + 1);
  }

  return (
    <div>
      <p id="counter">{counter}</p>
      <button onClick={incrementCounterHandler}>Increment</button>
    </div>
  );
}`;

const CODE_TASK_36 = `// Task 36 — Стилізований список завдань DUMMY_TODOS із компонентом <Todo />
export function Todo(props) {
  return <li>{props.text}</li>;
}

const DUMMY_TODOS = [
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

const CODE_TASK_36_CSS = `/* Стилізація елементів списку у Task 36 */
li {
  list-style: none;
  margin: 1rem;
  padding: 1rem;
  background-color: #444047;
  color: #b2adad;
  border: 2px solid #8567fd;
}`;

const CODE_TASK_37 = `// Task 37 — Умовний рендеринг блоку підтвердження #alert (Delete / Proceed)
import React from 'react';

export default function App() {
  const [isDeleting, setIsDeleting] = React.useState(false);

  function deleteHandler() {
    setIsDeleting(true);
  }

  function proceedHandler() {
    setIsDeleting(false);
  }

  let warning;

  if (isDeleting) {
    warning = (
      <div id="alert">
        <h2>Are you sure?</h2>
        <p>These changes can't be reverted!</p>
        <button onClick={proceedHandler}>Proceed</button>
      </div>
    );
  }

  return (
    <div>
      {warning}
      <button onClick={deleteHandler}>Delete</button>
    </div>
  );
}`;

// ============================================================================
// Підвкладки ЛР №9
// ============================================================================

const LAB9_SUBTABS = [
  {
    id: 'lab9-topic',
    pillLabel: 'Тема, мета, посилання та застосунок',
    title: 'Лабораторна робота №9',
    html: `<h2>Лабораторна робота №9</h2>
<div class="info-card">
    <p><strong>Тема:</strong> РОЗШИРЕНІ МОЖЛИВОСТІ REACT: REFS (<code>useRef</code>, <code>forwardRef</code>, <code>useImperativeHandle</code>), PORTALS (<code>createPortal</code>), CONTEXT API, <code>useReducer</code> ТА КОМПОНЕНТНА ПРАКТИКА (ЗАВДАННЯ 21–37).</p>
    <p><strong>Мета:</strong> Опанувати імперативну взаємодію з DOM і таймерами без зайвих ререндерів через <code>useRef</code>, прокидання посилань у дочірні компоненти за допомогою <code>forwardRef</code> і <code>useImperativeHandle</code>, рендеринг спливаючих елементів поза основним деревом через <code>createPortal</code>, спільний доступ до теми через Context API, керування складною логікою стану через <code>useReducer</code>, а також закріпити валідацію введення, композицію та стилізацію компонентів.</p>
    <p><strong>Виконавець:</strong> Андронов Данило Юрійович, група <strong>ІС-43</strong> (№1 у списку, Варіант №1).</p>
</div>

<h3>Огляд та структура реалізованих завдань (Tasks 21–37):</h3>
<p>Усі 17 завдань ЛР №9 зібрано в інтерактивний React 19 застосунок на базі Vite у репозиторії <code>LR_IC-43_Andronov</code> (вихідний код у <code>react-labs/src/tasks/lab9/</code>, готова статична збірка у <code>lab9/</code> з контейнером порталів <code>&lt;div id="modal"&gt;&lt;/div&gt;</code> у <code>lab9.html</code>).</p>
<ul>
    <li><strong>Tasks 21–25:</strong> прямий виклик <code>filePicker.current.click()</code>, таймери тренувань на <code>useRef</code>, передача <code>ref</code> через <code>React.forwardRef</code>, експорт методу <code>clear()</code> через <code>useImperativeHandle</code> та портали <code>createPortal</code> для <code>&lt;Toast /&gt;</code>.</li>
    <li><strong>Tasks 26–27:</strong> перемикання теми <code>light</code> / <code>dark</code> через <code>ThemeContextProvider</code> і <code>useContext</code>, а також лічильник із функцією <code>counterReducer</code> та <code>useReducer</code>.</li>
    <li><strong>Tasks 28–37:</strong> практичні вправи з JSX, імпорту компонентів, передачі <code>props</code> у вітрині магазину, композиції <code>&lt;Card /&gt;</code>, обробки подій, миттєвої валідації повідомлення (<code>trim().length &gt;= 3</code>), функціонального інкременту лічильника, стилізованих списків та умовного діалогу підтвердження.</li>
</ul>

<h3>Місце розташування проєктів та живих сторінок:</h3>
<div class="links-card">
    <ul>
${LAB9_LINKS.map(
  (link) => `        <li>
            <strong>${escapeLab9Html(link.group)}:</strong><br>
            &bull; ${escapeLab9Html(link.repoLabel)}: <a href="${escapeLab9Html(link.repoUrl)}" target="_blank" rel="noopener noreferrer">${escapeLab9Html(link.repoUrl)}</a><br>
            &bull; ${escapeLab9Html(link.liveLabel)}: <a href="${escapeLab9Html(link.liveUrl)}" target="_blank" rel="noopener noreferrer">${escapeLab9Html(link.liveUrl)}</a>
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

<h3>Живий попередній перегляд ЛР №9 (GitHub Pages):</h3>
<div class="preview-box" style="padding: 12px; background: #0f172a; border: 2px solid #334155;">
    <div style="display: flex; justify-content: space-between; align-items: center; padding: 8px 14px; background: #1e293b; border-radius: 6px 6px 0 0; color: #94a3b8; font-size: 12px;">
        <span>🌐 Інтерактивна вітрина React-завдань ЛР №9 (Tasks 21–37):</span>
        <span style="color: #38bdf8; font-weight: bold;">andronovdanilo.github.io/LR_IC-43_Andronov/lab9/</span>
    </div>
    <iframe src="https://andronovdanilo.github.io/LR_IC-43_Andronov/lab9/" style="width: 100%; height: 720px; border: none; background: #ffffff; border-radius: 0 0 6px 6px;" title="Лабораторна робота №9 — React Tasks 21–37 Live Preview"></iframe>
</div>`,
  },
  {
    id: 'lab9-refs-portals',
    pillLabel: 'Refs, forwardRef, ImperativeHandle і Portals (21–25)',
    title: 'Refs, forwardRef, useImperativeHandle та Portals (Tasks 21–25)',
    html: `<h2>Refs, <code>forwardRef</code>, <code>useImperativeHandle</code> та Portals (Tasks 21–25)</h2>
<div class="info-card">
    <p><strong>Файли у <code>LR_IC-43_Andronov/react-labs/src/tasks/lab9/</code>:</strong> <code>Task21FilePickerRef.jsx</code>, <code>Task22WorkoutTimer.jsx</code>, <code>Task23ForwardRefInput.jsx</code>, <code>Task24ImperativeForm.jsx</code>, <code>Task25ToastPortal.jsx</code>.</p>
    <p>У цьому модулі реалізовано імперативний доступ до DOM-елементів та збереження мутабельних посилань між рендерами за допомогою хуків групи Ref, а також рендеринг спливаючих сповіщень за межами батьківського контейнера через <code>createPortal</code>.</p>
</div>

<h3>Task 21 — Вибір файлу через <code>React.useRef()</code></h3>
<p>Посилання <code>filePicker</code> прив'язане до прихованого елемента <code>&lt;input type="file" accept="image/*" /&gt;</code>. Натискання стилізованої кнопки <em>Pick Image</em> програмно викликає <code>filePicker.current.click()</code>, відкриваючи системне вікно вибору зображення без зайвого повторного рендеру.</p>
${renderLab9CodeBlock(CODE_TASK_21)}

<h3>Task 22 — Таймери тренувань із <code>useRef</code> (<code>&lt;Workout /&gt;</code>)</h3>
<p>У кожній картці <code>Workout</code> ідентифікатор таймера <code>setTimeout</code> зберігається в <code>timer.current</code>. Це дає змогу при натисканні <em>Stop</em> скасувати активний таймер через <code>clearTimeout(timer.current)</code> і зафіксувати завершене тренування у стані <code>completedWorkouts</code> батьківського компонента <code>App</code>.</p>
${renderLab9CodeBlock(CODE_TASK_22)}

<h3>Task 23 — Проброс посилання через <code>React.forwardRef</code> (<code>&lt;Input /&gt;</code>)</h3>
<p>Кастомні компоненти за замовчуванням не приймають атрибут <code>ref</code> напряму. Обгортка <code>React.forwardRef</code> у компоненті <code>Input</code> передає отриманий <code>ref</code> безпосередньо до вбудованого <code>&lt;input ref={ref} /&gt;</code>, що дає змогу функції <code>handleSaveData</code> зчитати поточні значення <code>name.current.value</code> та <code>email.current.value</code>.</p>
${renderLab9CodeBlock(CODE_TASK_23)}

<h3>Task 24 — Контрольований імперативний API через <code>React.useImperativeHandle</code></h3>
<p>Замість відкриття всього DOM-елемента <code>&lt;form&gt;</code> назовні, компонент <code>Form</code> визначає через <code>useImperativeHandle</code> об'єкт із єдиним публічним методом <code>clear()</code>, який викликає внутрішній <code>form.current.reset()</code>. Кнопка <em>Restart</em> у <code>App</code> звертається лише до <code>form.current.clear()</code>.</p>
${renderLab9CodeBlock(CODE_TASK_24)}

<h3>Task 25 — Винесення сповіщення <code>&lt;Toast /&gt;</code> через <code>createPortal</code></h3>
<p>Компонент <code>Toast</code> використовує функцію <code>createPortal</code> із пакета <code>react-dom</code>, щоб монтувати блок <code>&lt;aside className="toast"&gt;</code> безпосередньо в окремий кореневий контейнер <code>&lt;div id="modal"&gt;&lt;/div&gt;</code> (підключений у <code>lab9.html</code>), а не всередині <code>#app</code>. Таймер автоматично прибирає сповіщення через 3000 мс.</p>
${renderLab9CodeBlock(CODE_TASK_25)}`,
  },
  {
    id: 'lab9-context-reducer',
    pillLabel: 'Context API та useReducer (26–27)',
    title: 'Context API та useReducer (Tasks 26–27)',
    html: `<h2>Context API та <code>useReducer</code> для керування станом (Tasks 26–27)</h2>
<div class="info-card">
    <p><strong>Файли у <code>LR_IC-43_Andronov/react-labs/src/tasks/lab9/</code>:</strong> <code>Task26ThemeContext.jsx</code>, <code>Task27CounterReducer.jsx</code>.</p>
    <p>Завдання демонструють масштабовані патерни керування станом застосунку: передачу даних глибоко в дерево компонентів без проміжного прокидання пропсів (prop drilling) та централізацію переходів стану в чистій reducer-функції.</p>
</div>

<h3>Task 26 — Перемикач теми оформлення через Context API</h3>
<p>Контекст <code>ThemeContext</code> створено через <code>React.createContext</code> зі структурою <code>{ theme, toggleTheme }</code>. Компонент-провайдер <code>ThemeContextProvider</code> зберігає стан теми (<code>'light'</code> / <code>'dark'</code>) та роздає його всьому піддереву. Дочірні компоненти <code>Header</code> і <code>Page</code> отримують доступ до теми та функції перемикання напряму через <code>React.useContext(ThemeContext)</code>.</p>
${renderLab9CodeBlock(CODE_TASK_26)}

<h3>Task 27 — Керування лічильником через <code>React.useReducer</code></h3>
<p>Замість кількох окремих сеттерів логіку зміни стану винесено в чисту функцію <code>counterReducer(state, action)</code>, яка обробляє три дії: <code>'INCREMENT'</code>, <code>'DECREMENT'</code> та <code>'RESET'</code>. Кнопки інтерфейсу відправляють відповідні action-об'єкти через функцію <code>dispatchCounterAction</code>.</p>
${renderLab9CodeBlock(CODE_TASK_27)}`,
  },
  {
    id: 'lab9-extra-tasks',
    pillLabel: 'Компонентні вправи, стан і стилі (28–37)',
    title: 'Компонентні вправи, стан та стилізація (Tasks 28–37)',
    html: `<h2>Компонентні вправи, стан та стилізація (Tasks 28–37)</h2>
<div class="info-card">
    <p><strong>Файли у <code>LR_IC-43_Andronov/react-labs/src/tasks/lab9/</code>:</strong> <code>Task28ExerciseDone.jsx</code> – <code>Task37ConditionalAlertV2.jsx</code>.</p>
    <p>Заключна серія з 10 вправ закріплює декомпозицію компонентів, передачу пропсів і <code>children</code>, обробку подій, іменований імпорт <code>useState</code>, валідацію введеного тексту в реальному часі, функціональне оновлення лічильника та умовний рендеринг.</p>
</div>

<h3>Task 28 — Перший JSX-компонент</h3>
<p>Базовий функціональний компонент <code>App</code> повертає єдиний кореневий контейнер <code>&lt;div&gt;</code> із заголовком <code>&lt;h1&gt;</code> та абзацом.</p>
${renderLab9CodeBlock(CODE_TASK_28)}

<h3>Task 29 — Модульне винесення <code>&lt;ExerciseComponent /&gt;</code></h3>
<p>Розмітку заголовка винесено в окремий компонент <code>ExerciseComponent</code>, який імпортується та рендериться з <code>App</code>.</p>
${renderLab9CodeBlock(CODE_TASK_29)}

<h3>Task 30 — Картки товарів <code>&lt;Product /&gt;</code> з пропсами</h3>
<p>Компонент <code>Product</code> отримує об'єкт <code>props</code> і підставляє <code>props.title</code>, <code>props.price</code> та <code>props.description</code> для кожного товару вітрини магазину.</p>
${renderLab9CodeBlock(CODE_TASK_30)}

<h3>Task 31 — Композиція списку справ через <code>&lt;Card /&gt;</code></h3>
<p>Універсальний контейнер <code>Card</code> огортає довільний вкладений вміст через <code>props.children</code>, забезпечуючи однакове візуальне оформлення як для ввідної примітки, так і для карток завдань.</p>
${renderLab9CodeBlock(CODE_TASK_31)}

<h3>Task 32 — Обробник події натискання кнопки <code>Bookmark</code></h3>
<p>Стрілочна функція <code>clickHandler</code> передається у проп <code>onClick</code> кнопки та записує повідомлення <code>'Stored!'</code> до консолі браузера.</p>
${renderLab9CodeBlock(CODE_TASK_32)}

<h3>Task 33 — Зміна ціни через іменований імпорт <code>useState</code></h3>
<p>Хук <code>useState</code> імпортовано напряму (<code>import React, { useState } from 'react'</code>). Натискання кнопки <em>Apply Discount</em> оновлює стан <code>price</code> зі <code>100</code> на <code>75</code>.</p>
${renderLab9CodeBlock(CODE_TASK_33)}

<h3>Task 34 — Валідація повідомлення в реальному часі</h3>
<p>Обробник <code>messageChangeHandler</code> на кожній зміні поля перевіряє умову <code>event.target.value.trim().length &lt; 3</code> та оновлює статус <code>messageValidity</code> між значеннями <code>'Invalid'</code> і <code>'Valid'</code>.</p>
${renderLab9CodeBlock(CODE_TASK_34)}

<h3>Task 35 — Лічильник із функціональним оновленням стану</h3>
<p>Виклик <code>setCounter(prevCounter =&gt; prevCounter + 1)</code> гарантує коректний інкремент значення лічильника на основі попереднього стану навіть при серії швидких кліків.</p>
${renderLab9CodeBlock(CODE_TASK_35)}

<h3>Task 36 — Стилізований список завдань <code>&lt;Todo /&gt;</code></h3>
<p>Елементи масиву <code>DUMMY_TODOS</code> відображаються у вигляді стилізованих карток списку <code>&lt;li&gt;</code> із фіолетовою рамкою через компонент <code>Todo</code> і метод <code>.map()</code>.</p>
${renderLab9CodeBlock(CODE_TASK_36)}
${renderLab9CodeBlock(CODE_TASK_36_CSS)}

<h3>Task 37 — Умовний діалог підтвердження видалення (<code>#alert</code>)</h3>
<p>Стан <code>isDeleting</code> керує відображенням попередження <code>&lt;div id="alert"&gt;</code>: кнопка <em>Delete</em> активує блок підтвердження, а кнопка <em>Proceed</em> приховує його.</p>
${renderLab9CodeBlock(CODE_TASK_37)}`,
  },
  {
    id: 'lab9-conclusions',
    pillLabel: 'ВИСНОВКИ до ЛР №9',
    title: 'Висновки до Лабораторної роботи №9',
    html: `<h2>Висновки до Лабораторної роботи №9</h2>
<div class="info-card">
    <p>Під час виконання лабораторної роботи №9 було засвоєно розширені інструменти та архітектурні патерни React на базі 17 практичних завдань (Tasks 21–37):</p>
    <ol>
        <li><strong>Робота з <code>useRef</code>, <code>forwardRef</code> і <code>useImperativeHandle</code>:</strong> На прикладі вибору файлів та керування таймерами тренувань доведено доцільність <code>useRef</code> для звернення до нативних DOM-вузлів і збереження мутабельних посилань (<code>timer.current</code>) без повторного рендеру. Використання <code>React.forwardRef</code> та <code>useImperativeHandle</code> дало змогу прокинути посилання в кастомні поля та інкапсулювати лише необхідний метод <code>clear()</code>.</li>
        <li><strong>Портали (<code>createPortal</code>):</strong> Реалізовано перенесення спливаючих сповіщень <code>&lt;Toast /&gt;</code> у виділений кореневий контейнер <code>#modal</code>, що забезпечує семантично чистий DOM і незалежність шарів накладання від батьківських контейнерів.</li>
        <li><strong>Масштабоване керування станом (Context API та <code>useReducer</code>):</strong> Налаштовано <code>ThemeContextProvider</code> і споживання теми через <code>useContext</code> у компонентах <code>Header</code> та <code>Page</code> без прокидання пропсів через проміжні рівні, а логіку лічильника централізовано в чистій функції <code>counterReducer(state, action)</code>.</li>
        <li><strong>Комплексна компонентна практика:</strong> Закріплено композицію через <code>props.children</code>, валідацію довжини рядка в реальному часі, функціональне оновлення стану (<code>prevCounter =&gt; prevCounter + 1</code>), умовне відображення діалогів і стилізацію списків.</li>
        <li><strong>Інтеграція в екосистему курсу:</strong> Зібрано автономну вітрину <code>LR_IC-43_Andronov/lab9/</code> на Vite + React 19 та інтегровано повний звіт до порталу <code>IC-43_appRECORD-AndronovDanilo-FIOT-2026</code>.</li>
    </ol>
</div>`,
  },
];

const LAB9_RECORD_DATA = {
  labNumber: 9,
  tabLabel: 'Лабораторна №9',
  tabFullLabel: 'Лабораторна робота №9',
  activeByDefault: true,
  variant: 1,
  student: 'Андронов Данило Юрійович',
  group: 'ІС-43',
  links: LAB9_LINKS,
  subtabs: LAB9_SUBTABS,
};

function renderLab9SidebarPills() {
  const buttonsHtml = LAB9_SUBTABS.map(
    (tab, index) =>
      `                <button class="subtab-pill${index === 0 ? ' active' : ''}" data-target="${escapeLab9Html(tab.id)}">${escapeLab9Html(tab.pillLabel)}</button>`
  ).join('\n');

  return `            <!-- Підвкладки для Лабораторної роботи №9 -->
            <div id="lab9-subtabs" class="subtabs-group">
${buttonsHtml}
            </div>`;
}

function renderLab9Sections() {
  return LAB9_SUBTABS.map(
    (tab, index) =>
      `            <section id="${escapeLab9Html(tab.id)}" class="tab-content${index === 0 ? ' active' : ''}">
                ${tab.html}
            </section>`
  ).join('\n\n');
}

function mountLab9Report(doc = typeof document !== 'undefined' ? document : null) {
  if (!doc) return false;

  const sidebar = doc.querySelector('.subtabs-sidebar');
  const displayArea = doc.getElementById('info-display-area') || doc.querySelector('.content-display-area');
  if (!sidebar || !displayArea) return false;

  if (!doc.getElementById('lab9-subtabs')) {
    sidebar.insertAdjacentHTML('beforeend', renderLab9SidebarPills());
  }

  const placeholder = doc.getElementById('other-labs-container');
  const existingFirstSection = doc.getElementById(LAB9_SUBTABS[0].id);
  if (!existingFirstSection) {
    if (placeholder) {
      placeholder.insertAdjacentHTML('beforebegin', renderLab9Sections());
    } else {
      displayArea.insertAdjacentHTML('beforeend', renderLab9Sections());
    }
  }

  return true;
}

if (typeof window !== 'undefined') {
  window.LAB9_RECORD_DATA = LAB9_RECORD_DATA;
  window.renderLab9SidebarPills = renderLab9SidebarPills;
  window.renderLab9Sections = renderLab9Sections;
  window.mountLab9Report = mountLab9Report;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    LAB9_RECORD_DATA,
    LAB9_LINKS,
    LAB9_SUBTABS,
    escapeLab9Html,
    renderLab9CodeBlock,
    renderLab9SidebarPills,
    renderLab9Sections,
    mountLab9Report,
  };
}
})();
