document.addEventListener('DOMContentLoaded', () => {
    const sidebar = document.querySelector('.subtabs-sidebar');
    const displayArea = document.getElementById('info-display-area') || document.querySelector('.content-display-area');
    const otherContainer = document.getElementById('other-labs-container');

    // Монтування даних Лабораторної роботи №4 (з js/lab4-record-data.js)
    if (
        sidebar &&
        displayArea &&
        typeof window.renderLab4SubtabsHTML === 'function' &&
        typeof window.renderLab4SectionsHTML === 'function'
    ) {
        if (!document.getElementById('lab4-subtabs')) {
            sidebar.insertAdjacentHTML('beforeend', window.renderLab4SubtabsHTML());
        }
        if (!document.getElementById('lab4-topic')) {
            if (otherContainer) {
                otherContainer.insertAdjacentHTML('beforebegin', window.renderLab4SectionsHTML());
            } else {
                displayArea.insertAdjacentHTML('beforeend', window.renderLab4SectionsHTML());
            }
        }
    }

    // Монтування даних Лабораторної роботи №5 (з js/lab5-record-data.js)
    if (typeof window.mountLab5Report === 'function') {
        window.mountLab5Report(document);
    }

    // Монтування даних Лабораторної роботи №6 (з js/lab6-record-data.js)
    if (typeof window.mountLab6Report === 'function') {
        window.mountLab6Report(document);
    }

    // Монтування даних Лабораторної роботи №7 (з js/lab7-record-data.js)
    if (typeof window.mountLab7Report === 'function') {
        window.mountLab7Report(document);
    }

    // Монтування даних Лабораторної роботи №8 (з js/lab8-record-data.js)
    if (typeof window.mountLab8Report === 'function') {
        window.mountLab8Report(document);
    }

    // Монтування даних Лабораторної роботи №9 (з js/lab9-record-data.js)
    if (typeof window.mountLab9Report === 'function') {
        window.mountLab9Report(document);
    }

    // Монтування даних Командного проєкту (з js/team-project-record-data.js)
    if (typeof window.mountTeamProjectReport === 'function') {
        window.mountTeamProjectReport(document);
    }

    // Монтування даних Персонального проєкту (з js/personal-project-record-data.js)
    if (typeof window.mountPersonalProjectReport === 'function') {
        window.mountPersonalProjectReport(document);
    }

    // Монтування даних React-проєкту (з js/react-project-record-data.js)
    if (typeof window.mountReactProjectReport === 'function') {
        window.mountReactProjectReport(document);
    }

    const labTabButtons = document.querySelectorAll('.lab-tab-btn');
    const subtabsGroups = document.querySelectorAll('.subtabs-group');
    const tabContents = document.querySelectorAll('.tab-content');

    // Налаштування кліків по овальних пілюлях підвкладок у сайдбарі
    function setupSubtabPills() {
        document.querySelectorAll('.subtab-pill').forEach(pill => {
            pill.onclick = () => {
                const targetId = pill.getAttribute('data-target');
                const parentGroup = pill.closest('.subtabs-group');

                if (parentGroup) {
                    parentGroup.querySelectorAll('.subtab-pill').forEach(p => p.classList.remove('active'));
                }
                tabContents.forEach(c => c.classList.remove('active'));
                if (otherContainer) {
                    otherContainer.classList.remove('active');
                    otherContainer.style.display = 'none';
                }

                pill.classList.add('active');
                const targetContent = document.getElementById(targetId);
                if (targetContent) {
                    targetContent.classList.add('active');
                    // Плавний скрол вгору робочої області
                    if (displayArea) {
                        displayArea.scrollTop = 0;
                    }
                }
            };
        });
    }

    function activateLab(labNum) {
        // Активуємо обрану кнопку лаби
        labTabButtons.forEach(b => {
            b.classList.toggle('active', b.getAttribute('data-lab') === String(labNum));
        });

        // Приховуємо всі групи сайдбару та контент
        subtabsGroups.forEach(g => {
            g.style.display = 'none';
        });
        tabContents.forEach(c => c.classList.remove('active'));

        const subtabsIdMap = {
            team: 'team-subtabs',
            personal: 'personal-subtabs',
            react: 'react-subtabs',
        };
        const targetGroup = document.getElementById(
            subtabsIdMap[String(labNum)] || `lab${labNum}-subtabs`
        );

        if (targetGroup) {
            if (otherContainer) {
                otherContainer.classList.remove('active');
                otherContainer.style.display = 'none';
            }
            targetGroup.style.display = 'flex';
            // Активуємо першу доступну кнопку в цій групі
            const firstPill = targetGroup.querySelector('.subtab-pill');
            if (firstPill) {
                firstPill.click();
            }
        } else if (otherContainer) {
            // Заглушка для незаповнених лабораторних робіт
            otherContainer.style.display = 'block';
            otherContainer.classList.add('active');
            const otherTitle = document.getElementById('other-lab-title');
            const otherDesc = document.getElementById('other-lab-desc');
            if (otherTitle) {
                otherTitle.textContent = `Лабораторна робота №${labNum}`;
            }
            if (otherDesc) {
                otherDesc.textContent = `Матеріали та звітність для Лабораторної роботи №${labNum} будуть додані згідно з навчальним планом семестру.`;
            }
        }
    }

    setupSubtabPills();

    // Перемикання лабораторних і командного проєкту у горизонтальному ряду
    labTabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            activateLab(btn.getAttribute('data-lab'));
        });
    });

    // Початкова активація: за замовчуванням Лабораторна робота №9 (data-lab="9")
    const activeBtn =
        document.querySelector('.lab-tab-btn.active') ||
        document.querySelector('.lab-tab-btn[data-lab="9"]') ||
        labTabButtons[0];
    if (activeBtn) {
        activateLab(activeBtn.getAttribute('data-lab'));
    }
});
