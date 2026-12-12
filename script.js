/* =====================================
   ВАНЯ ТВ
   АДВЕНТ-КАЛЕНДАРЬ 2026
   ГЛАВЫ 12 И 13
===================================== */

const screen = document.getElementById("screen");
const screenContent = document.getElementById("screenContent");
const indicator = document.getElementById("indicator");

const powerButton = document.getElementById("powerButton");
const channelUp = document.getElementById("channelUp");
const channelDown = document.getElementById("channelDown");
const menuButton = document.getElementById("menuButton");

const STORAGE_KEY = "vanya_tv_calendar_2026";

// ТЕСТОВЫЙ РЕЖИМ:
// 13 — доступны главы до 13 декабря.
// null — календарь работает по реальной дате.
const TEST_DATE = null;

let isOn = false;
let currentDay = null;

// Пройденные главы
let openedDays = loadProgress();

// Состояние задания 12
let selectedCable = null;

let cableConnections = {
    yellow: null,
    white: null,
    red: null
};

// Состояние задания 13
let tuningFrequency = 980;

// Глава 14 — измерения сигнала
let signalMeasurements = {};

// Глава 15 — порядок архивных кассет
let archiveOrder = [];

// Глава 16 — загадка эфира
let chapter16Answer = "";

// Глава 17 — телепрограмма Батек ТВ
let batekOrder = [];

// Глава 18 — секретная комбинация пульта
let remoteSequence = [];

// Глава 19 — восстановление системы
let systemRepairOrder = [];

// Глава 20 — поиск секретной частоты
let secretFrequency = 990;

// Глава 21 — восстановление рекламы
let commercialOrder = [];

// Глава 22 — телевизионная игра
let game22Sequence = [];

// Глава 23 — ночной эфир
let night23Found = [];

// Глава 24 — новогодняя передача
let gift24Opened = [];

// Глава 25 — праздничный канал
let greeting25Order = [];

let secretArchiveOrder = [];

// ГЛАВЫ 27–30
let message27Order = [];
let frequency28 = 980;
let clues29 = [];

// =====================================
// ДАННЫЕ КАЛЕНДАРЯ
// =====================================

const days = [
    { date: 12, title: "Первый эфир", description: "Телевизор оживает. Добро пожаловать на ВАНЯ ТВ!" },
    { date: 13, title: "Старый телевизор", description: "Что скрывается за помехами старого телевизора?" },
    { date: 14, title: "Неизвестный сигнал", description: "На частоте обнаружен странный сигнал." },
    { date: 15, title: "Архив передач", description: "Сегодня заглянем в телевизионный архив." },
    { date: 16, title: "Загадка эфира", description: "Попробуй разгадать загадку." },
    { date: 17, title: "Батек ТВ", description: "Специальный выпуск любимого телеканала." },
    { date: 18, title: "Пульт управления", description: "Пульт скрывает кое-что интересное." },
    { date: 19, title: "Сбой системы", description: "Кажется, с телевизором что-то не так." },
    { date: 20, title: "Секретная частота", description: "Попробуй найти секретную частоту." },
    { date: 21, title: "Рекламная пауза", description: "Необычная реклама прямиком из прошлого." },
    { date: 22, title: "Телевизионная игра", description: "Время проверить свою внимательность." },
    { date: 23, title: "Ночной эфир", description: "После полуночи телевизор ведёт себя странно." },
    { date: 24, title: "Новогодняя передача", description: "Особый праздничный выпуск." },
    { date: 25, title: "Праздничный канал", description: "Сегодня в эфире праздничное настроение." },
    { date: 26, title: "Секретный архив", description: "В старом архиве обнаружена запись." },
    { date: 27, title: "Послание", description: "Для тебя оставили кое-что важное." },
    { date: 28, title: "Последняя настройка", description: "До финала осталось совсем немного." },
    { date: 29, title: "Перед финалом", description: "Последний вечер перед главным эфиром." },
    { date: 30, title: "Большой финал", description: "Главная передача ВАНЯ ТВ!" }
];

// =====================================
// ПРОГРЕСС
// =====================================

function loadProgress() {
    try {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));

        if (!Array.isArray(saved)) return [];

        return saved.filter(date =>
            days.some(day => day.date === date)
        );
    } catch {
        return [];
    }
}

function saveProgress() {
    try {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(openedDays)
        );
    } catch (error) {
        console.warn("Не удалось сохранить прогресс.", error);
    }
}

function completeDay(date) {
    if (openedDays.includes(date)) return;

    openedDays.push(date);
    saveProgress();
}

function resetProgress() {
    const confirmed = confirm(
        "Сбросить весь прогресс ВАНЯ ТВ?\n\n" +
        "Все пройденные главы будут сброшены."
    );

    if (!confirmed) return;

    openedDays = [];

    selectedCable = null;

    cableConnections = {
        yellow: null,
        white: null,
        red: null
    };

    tuningFrequency = 980;

    signalMeasurements = {};
    archiveOrder = [];

    chapter16Answer = "";
    batekOrder = [];
    remoteSequence = [];

    systemRepairOrder = [];
    secretFrequency = 990;
    commercialOrder = [];
    game22Sequence = [];
    night23Found = [];
    gift24Opened = [];
    greeting25Order = [];
    secretArchiveOrder = [];

    saveProgress();

    currentDay = null;

    showCalendar();
}

// =====================================
// ДАТА И ДОСТУПНОСТЬ
// =====================================

function getCurrentDate() {
    if (TEST_DATE !== null) {
        return TEST_DATE;
    }

    const now = new Date();

    if (now.getFullYear() !== 2026 || now.getMonth() !== 11) {
        return now.getFullYear() > 2026 ||
            (now.getFullYear() === 2026 && now.getMonth() > 11)
            ? 30
            : 0;
    }

    return Math.min(30, Math.max(0, now.getDate()));
}

function isDayAvailable(date) {
    return date <= getCurrentDate();
}

// =====================================
// ЭКРАН ТЕЛЕВИЗОРА
// =====================================

function renderScreen(content) {
    screenContent.innerHTML = content;
}

function turnOff() {
    isOn = false;

    screen.classList.add("off");
    screen.classList.remove("static");

    indicator.classList.remove("on");

    renderScreen("");
}

function turnOn() {
    isOn = true;

    screen.classList.remove("off");
    screen.classList.add("static");

    indicator.classList.add("on");

    renderScreen(`
        <div class="boot-message">
            <span class="boot-logo">ВАНЯ ТВ</span>
            <span class="boot-subtitle">ТЕЛЕВИЗИОННЫЙ ПРИЁМНИК</span>
            <span class="boot-status">ПОИСК ЭФИРА...</span>
        </div>
    `);

    setTimeout(() => {
        if (!isOn) return;

        screen.classList.remove("static");

        showCalendar();
    }, 1800);
}

// =====================================
// АДВЕНТ-КАЛЕНДАРЬ
// =====================================

function showCalendar() {
    if (!isOn) return;

    currentDay = null;

    const today = getCurrentDate();

    const cards = days.map(day => {
        const available = isDayAvailable(day.date);
        const completed = openedDays.includes(day.date);

        let status = "locked";
        let symbol = "✦";

        if (available && completed) {
            status = "opened";
            symbol = "✓";
        } else if (available) {
            status = "available";
            symbol = "▶";
        }

        return `
            <button
                class="calendar-window ${status}"
                data-date="${day.date}"
                ${available ? "" : "disabled"}
                aria-label="День ${day.date} декабря"
            >
                <span class="window-number">${day.date}</span>
                <span class="window-symbol">${symbol}</span>
            </button>
        `;
    }).join("");

    const availableCount = days.filter(day =>
        isDayAvailable(day.date)
    ).length;

    renderScreen(`
        <div class="tv-calendar">

            <div class="calendar-heading">
                <span class="calendar-title">ВАНЯ ТВ</span>
                <span class="calendar-subtitle">
                    НОВОГОДНИЙ ЭФИР • 2026
                </span>
            </div>

            <div class="calendar-grid">
                ${cards}
            </div>

            <div class="calendar-footer">
                <span>
                    ДОСТУПНО: ${availableCount} / 19
                </span>

                <span>
                    ${today >= 12 ? "ПРИЁМ СИГНАЛА" : "ОЖИДАНИЕ ЭФИРА"}
                </span>
            </div>

            <button class="tv-reset-button" data-reset>
                ↻ СБРОСИТЬ ПРОГРЕСС
            </button>

        </div>
    `);
}

// =====================================
// ГЛАВА 12 — ПЕРВЫЙ ЭФИР
// =====================================

function renderChapter12() {
    const connections = cableConnections;

    const cables = [
        {
            id: "yellow",
            name: "ЖЁЛТЫЙ",
            color: "#e8c83e"
        },
        {
            id: "white",
            name: "БЕЛЫЙ",
            color: "#eeeeee"
        },
        {
            id: "red",
            name: "КРАСНЫЙ",
            color: "#df5148"
        }
    ];

    const ports = [
        {
            id: "audioR",
            name: "ПРАВЫЙ ЗВУК"
        },
        {
            id: "video",
            name: "ИЗОБРАЖЕНИЕ"
        },
        {
            id: "audioL",
            name: "ЛЕВЫЙ ЗВУК"
        }
    ];

    const connectedCount = Object.values(connections)
        .filter(Boolean).length;

    const solved =
        connections.yellow === "video" &&
        connections.white === "audioL" &&
        connections.red === "audioR";

    const cableButtons = cables.map(cable => `
        <button
            class="cable-button
            ${selectedCable === cable.id ? "selected" : ""}
            ${connections[cable.id] ? "connected" : ""}"
            data-cable="${cable.id}"
            style="--cable-color:${cable.color}"
            ${connections[cable.id] ? "disabled" : ""}
        >
            <span class="cable-dot"></span>
            ${cable.name}
            ${connections[cable.id] ? " ✓" : ""}
        </button>
    `).join("");

    const portButtons = ports.map(port => {
        const connectedCable = Object.keys(connections)
            .find(key => connections[key] === port.id);

        return `
            <button
                class="port-button
                ${connectedCable ? "connected" : ""}"
                data-port="${port.id}"
                ${connectedCable ? "disabled" : ""}
            >
                <span>${port.name}</span>
                <small>
                    ${connectedCable ? "ПОДКЛЮЧЕНО" : "СВОБОДНО"}
                </small>
            </button>
        `;
    }).join("");

    if (solved) {
        completeDay(12);
    }

    renderScreen(`
        <div class="tv-chapter game-chapter">

            <div class="chapter-channel">
                ВАНЯ ТВ • ТЕХНИЧЕСКИЙ ОТДЕЛ
            </div>

            <div class="chapter-date">
                12 ДЕКАБРЯ 2026
            </div>

            <div class="chapter-title">
                Первый эфир
            </div>

            <div class="game-story">
                Телевизор включился, но изображения и звука нет.

                На задней панели обнаружились три отсоединённых
                кабеля. Помоги восстановить подключение!
            </div>

            <div class="game-hint">
                ИНСТРУКЦИЯ ИЗ КОРОБКИ:

                <br>Жёлтый — изображение.
                <br>Белый — левый звук.
                <br>Красный — правый звук.
            </div>

            <div class="repair-panel">

                <div class="repair-column">
                    <div class="repair-heading">
                        КАБЕЛИ
                    </div>

                    ${cableButtons}
                </div>

                <div class="repair-column">
                    <div class="repair-heading">
                        РАЗЪЁМЫ
                    </div>

                    ${portButtons}
                </div>

            </div>

            <div class="game-progress">
                ПОДКЛЮЧЕНО: ${connectedCount} / 3
            </div>

            <div class="chapter-result ${solved ? "success" : ""}">
                ${
                    solved
                        ? "СИГНАЛ ВОССТАНОВЛЕН!"
                        : selectedCable
                            ? "ТЕПЕРЬ ВЫБЕРИ РАЗЪЁМ ДЛЯ КАБЕЛЯ."
                            : "ВЫБЕРИ КАБЕЛЬ, А ЗАТЕМ ЕГО РАЗЪЁМ."
                }
            </div>

            ${
                solved
                    ? `
                        <div class="game-reward">
                            ★ ГЛАВА ПРОЙДЕНА ★
                            <br>Первый эфир состоялся!
                        </div>
                    `
                    : ""
            }

            <button class="tv-back-button" data-calendar>
                ◀ К КАЛЕНДАРЮ
            </button>

        </div>
    `);
}

// =====================================
// ГЛАВА 13 — СТАРЫЙ ТЕЛЕВИЗОР
// =====================================

function renderChapter13() {
    const targetFrequency = 1047;

    const difference = Math.abs(
        targetFrequency - tuningFrequency
    );

    const quality = Math.max(
        0,
        Math.round(100 - difference * 1.4)
    );

    const solved = tuningFrequency === targetFrequency;

    if (solved) {
        completeDay(13);
    }

    renderScreen(`
        <div class="tv-chapter game-chapter">

            <div class="chapter-channel">
                ВАНЯ ТВ • ПОИСК ЧАСТОТЫ
            </div>

            <div class="chapter-date">
                13 ДЕКАБРЯ 2026
            </div>

            <div class="chapter-title">
                Старый телевизор
            </div>

            <div class="game-story">
                Изображение пропадает, а из динамиков слышны помехи.

                На корпусе телевизора найдена старая записка.
                Похоже, нужно вручную поймать нужную частоту.
            </div>

            <div class="game-hint">
                СТАРАЯ ЗАПИСКА:

                <br>«Частота выше 100.0 MHz.
                <br>Последние две цифры — 47».
            </div>

            <div class="tuning-panel">

                <div class="tuning-label">
                    ТЕКУЩАЯ ЧАСТОТА
                </div>

                <div class="frequency-display">
                    ${(tuningFrequency / 10).toFixed(1)}
                    <small>MHz</small>
                </div>

                <div class="signal-label">
                    КАЧЕСТВО СИГНАЛА: ${quality}%
                </div>

                <div class="signal-track">
                    <div
                        class="signal-fill"
                        style="width:${quality}%"
                    ></div>
                </div>

                <div class="tuning-buttons">

                    <button
                        class="tv-action-button"
                        data-tune="-10"
                        ${solved ? "disabled" : ""}
                    >
                        −1.0
                    </button>

                    <button
                        class="tv-action-button"
                        data-tune="-1"
                        ${solved ? "disabled" : ""}
                    >
                        −0.1
                    </button>

                    <button
                        class="tv-action-button"
                        data-tune="1"
                        ${solved ? "disabled" : ""}
                    >
                        +0.1
                    </button>

                    <button
                        class="tv-action-button"
                        data-tune="10"
                        ${solved ? "disabled" : ""}
                    >
                        +1.0
                    </button>

                </div>

                <div class="tuning-scale">
                    ДИАПАЗОН: 88.0 — 108.0 MHz
                </div>

            </div>

            <div class="chapter-result ${solved ? "success" : ""}">
                ${
                    solved
                        ? "СИГНАЛ ПОЙМАН! ИЗОБРАЖЕНИЕ ВОССТАНОВЛЕНО."
                        : quality > 85
                            ? "ОЧЕНЬ СИЛЬНЫЙ СИГНАЛ! ТЫ УЖЕ РЯДОМ."
                            : quality > 50
                                ? "СИГНАЛ УЛУЧШАЕТСЯ. ПРОДОЛЖАЙ."
                                : quality > 15
                                    ? "СЛЫШНЫ ПОМЕХИ. ПОПРОБУЙ ДРУГУЮ ЧАСТОТУ."
                                    : "СИГНАЛ ПОЧТИ ОТСУТСТВУЕТ."
                }
            </div>

            ${
                solved
                    ? `
                        <div class="game-reward">
                            ★ ГЛАВА ПРОЙДЕНА ★
                            <br>Неизвестная станция найдена!
                        </div>
                    `
                    : ""
            }

            <button class="tv-back-button" data-calendar>
                ◀ К КАЛЕНДАРЮ
            </button>

        </div>
    `);
}

// =====================================
// ОТКРЫТИЕ ГЛАВ
// =====================================

function openDay(date) {
    if (!isOn || !isDayAvailable(date)) return;

    const day = days.find(item => item.date === date);

    if (!day) return;

    currentDay = date;

    if (date === 12) {
        renderChapter12();
        return;
    }

    if (date === 13) {
        renderChapter13();
        return;
    }

    if (date === 14) {
        renderChapter14();
        return;
    }

    if (date === 15) {
        renderChapter15();
        return;
    }

    if (date === 16) {
        renderChapter16();
        return;
    }

    if (date === 17) {
        renderChapter17();
        return;
    }

    if (date === 18) {
        renderChapter18();
        return;
    }

    if (date === 19) {
        renderChapter19();
        return;
    }

    if (date === 20) {
        renderChapter20();
        return;
    }

    if (date === 21) {
        renderChapter21();
        return;
    }

    if (date === 22) {
        renderChapter22();
        return;
    }

    if (date === 23) {
        renderChapter23();
        return;
    }

    if (date === 24) {
        renderChapter24();
        return;
    }

    if (date === 25) {
        renderChapter25();
        return;
    }

    if (date === 26) {
    showDay26();
    return;
    }

    if (date === 27) {
    showDay27();
    return;
    }

    if (date === 28) {
    showDay28();
    return;
    }

    if (date === 29) {
    showDay29();
    return;
    }

    if (date === 30) {
    showDay30();
    return;
    }

    renderScreen(`
        <div class="tv-chapter">

            <div class="chapter-channel">
                ВАНЯ ТВ • ЭФИР ${String(date).padStart(2, "0")}
            </div>

            <div class="chapter-date">
                ${date} ДЕКАБРЯ 2026
            </div>

            <div class="chapter-title">
                ${day.title}
            </div>

            <div class="chapter-description">
                ${day.description}
            </div>

            <div class="chapter-placeholder">
                <span class="signal-symbol">✦</span>
                <p>ПЕРЕДАЧА ГОТОВИТСЯ К ЭФИРУ</p>
            </div>

            <button class="tv-back-button" data-calendar>
                ◀ К КАЛЕНДАРЮ
            </button>

        </div>
    `);
}

// =====================================
// ОБРАБОТКА КЛИКОВ НА ЭКРАНЕ
// =====================================

screenContent.addEventListener("click", event => {
    const dateButton = event.target.closest("[data-date]");
    const calendarButton = event.target.closest("[data-calendar]");
    const resetButton = event.target.closest("[data-reset]");

    const cableButton = event.target.closest("[data-cable]");
    const portButton = event.target.closest("[data-port]");
    const tuneButton = event.target.closest("[data-tune]");

    // Глава 14 — измерение сигнала
    const scanButton = event.target.closest("[data-scan]");
    if (scanButton) {
        scanDirection(scanButton.dataset.scan);
        return;
    }

    const directionButton = event.target.closest("[data-direction]");
    if (directionButton) {
        chooseSignalDirection(directionButton.dataset.direction);
        return;
    }

    // Глава 15 — архив
    const tapeButton = event.target.closest("[data-tape]");
    if (tapeButton) {
        selectArchiveTape(tapeButton.dataset.tape);
        return;
    }

    if (event.target.closest("[data-archive-check]")) {
        checkArchive();
        return;
    }

    if (event.target.closest("[data-archive-clear]")) {
        archiveOrder = [];
        renderChapter15();
        return;
    }

    // Глава 16 — буквы
    const letterButton = event.target.closest("[data-letter]");

    if (letterButton) {
        chooseChapter16Letter(letterButton.dataset.letter);
        return;
    }

    if (event.target.closest("[data-letter-clear]")) {
        chapter16Answer = "";
        renderChapter16();
        return;
    }

    // Глава 17 — телепрограмма
    const programButton = event.target.closest("[data-program]");

    if (programButton) {
        selectProgram(programButton.dataset.program);
        return;
    }

    if (event.target.closest("[data-program-check]")) {
        checkProgram();
        return;
    }

    if (event.target.closest("[data-program-clear]")) {
        batekOrder = [];
        renderChapter17();
        return;
    }

    // Глава 18 — пульт
    const remoteButton = event.target.closest("[data-remote]");

    if (remoteButton) {
        pressRemoteButton(remoteButton.dataset.remote);
        return;
    }

    if (event.target.closest("[data-remote-clear]")) {
        remoteSequence = [];
        renderChapter18();
        return;
    }

    // =====================================
    // ГЛАВА 19 — СБОЙ СИСТЕМЫ
    // =====================================

    const systemButton = event.target.closest("[data-system-step]");

    if (systemButton) {
        selectSystemStep(systemButton.dataset.systemStep);
        return;
    }

    if (event.target.closest("[data-system-reset]")) {
        systemRepairOrder = [];
        renderChapter19();
        return;
    }

    // =====================================
    // ГЛАВА 20 — СЕКРЕТНАЯ ЧАСТОТА
    // =====================================

    const secretTuneButton = event.target.closest("[data-secret-tune]");

    if (secretTuneButton) {
        secretFrequency = Math.max(
            1000,
            Math.min(
                1020,
                secretFrequency + Number(secretTuneButton.dataset.secretTune)
            )
        );

        renderChapter20();
        return;
    }

    // =====================================
    // ГЛАВА 21 — РЕКЛАМНАЯ ПАУЗА
    // =====================================

    const commercialButton = event.target.closest("[data-commercial]");

    if (commercialButton) {
        selectCommercialScene(commercialButton.dataset.commercial);
        return;
    }

    if (event.target.closest("[data-commercial-check]")) {
        checkCommercial();
        return;
    }

    if (event.target.closest("[data-commercial-clear]")) {
        commercialOrder = [];
        renderChapter21();
        return;
    }

    // =====================================
    // ГЛАВА 22 — ТЕЛЕВИЗИОННАЯ ИГРА
    // =====================================

    const game22Button = event.target.closest("[data-game22]");

    if (game22Button) {
        chooseGame22(game22Button.dataset.game22);
        return;
    }

    if (event.target.closest("[data-game22-reset]")) {
        game22Sequence = [];
        renderChapter22();
        return;
    }

    // =====================================
    // ГЛАВА 23 — НОЧНОЙ ЭФИР
    // =====================================

    const night23Button = event.target.closest("[data-night23]");

    if (night23Button) {
        findNightObject(night23Button.dataset.night23);
        return;
    }

    // =====================================
    // ГЛАВА 24 — ПРАЗДНИЧНАЯ КОРОБКА
    // =====================================

    const gift24Button = event.target.closest("[data-gift24]");

    if (gift24Button) {
        openGift24(gift24Button.dataset.gift24);
        return;
    }

    // =====================================
    // ГЛАВА 25 — ПОЗДРАВЛЕНИЕ
    // =====================================

    const greeting25Button = event.target.closest("[data-greeting25]");

    if (greeting25Button) {
        chooseGreeting25(greeting25Button.dataset.greeting25);
        return;
    }

    if (event.target.closest("[data-greeting25-reset]")) {
        greeting25Order = [];
        renderChapter25();
        return;
    }

    // Открытие главы
    if (dateButton) {
        openDay(Number(dateButton.dataset.date));
        return;
    }

    // Возврат к календарю
    if (calendarButton) {
        showCalendar();
        return;
    }

    // Сброс прогресса
    if (resetButton) {
        resetProgress();
        return;
    }

    // Выбор кабеля
    if (cableButton && currentDay === 12) {
        selectedCable = cableButton.dataset.cable;
        renderChapter12();
        return;
    }

    // Подключение кабеля к разъёму
    if (portButton && currentDay === 12 && selectedCable) {
        const cable = selectedCable;
        const port = portButton.dataset.port;

        const correctConnections = {
            yellow: "video",
            white: "audioL",
            red: "audioR"
        };

        if (correctConnections[cable] === port) {
            cableConnections[cable] = port;
            selectedCable = null;

            renderChapter12();
        } else {
            selectedCable = null;

            renderChapter12();

            const result = screenContent.querySelector(
                ".chapter-result"
            );

            if (result) {
                result.textContent =
                    "ОШИБКА ПОДКЛЮЧЕНИЯ! ПРОВЕРЬ ИНСТРУКЦИЮ.";
            }
        }

        return;
    }

    // Настройка частоты
    if (tuneButton && currentDay === 13) {
        const change = Number(tuneButton.dataset.tune);

        tuningFrequency = Math.max(
            880,
            Math.min(1080, tuningFrequency + change)
        );

        renderChapter13();
    }

// Выбор фрагментов секретного архива
const archiveFragmentButton = event.target.closest("[data-archive-fragment]");

if (archiveFragmentButton) {
    const fragment = archiveFragmentButton.dataset.archiveFragment;

    if (!secretArchiveOrder.includes(fragment)) {
        secretArchiveOrder.push(fragment);
    }

    updateArchive26();
}

// Проверка последовательности
if (event.target.closest("#archive26-check")) {
    const correctOrder = ["b", "c", "a", "d"];
    const result = document.getElementById("archive26-result");

    if (secretArchiveOrder.length !== 4) {
        result.innerHTML = "Сначала выбери все четыре фрагмента.";
        result.className = "archive26-error";
    } else if (
        JSON.stringify(secretArchiveOrder) === JSON.stringify(correctOrder)
    ) {
        result.innerHTML = `
            <strong>АРХИВ ВОССТАНОВЛЕН!</strong>
            <p>Запись успешно собрана. Но кто отправил этот сигнал?</p>
            <p>Возможно, ответ ждёт тебя в следующих передачах...</p>
        `;
        result.className = "archive26-success";

        completeDay(26);
    } else {
        result.innerHTML = `
            Последовательность неверная.
            Попробуй ещё раз — внимательно изучи время каждого фрагмента.
        `;
        result.className = "archive26-error";
    }
}

// Сброс последовательности
if (event.target.closest("#archive26-clear")) {
    secretArchiveOrder = [];
    updateArchive26();
    document.getElementById("archive26-result").innerHTML = "";
}
});

// =====================================
// КНОПКИ ТЕЛЕВИЗОРА
// =====================================

powerButton.addEventListener("click", () => {
    if (isOn) {
        turnOff();
    } else {
        turnOn();
    }
});

menuButton.addEventListener("click", () => {
    if (!isOn) return;

    showCalendar();
});

channelUp.addEventListener("click", () => {
    if (!isOn) return;

    if (currentDay !== null) {
        const next = Math.min(30, currentDay + 1);

        if (isDayAvailable(next)) {
            openDay(next);
        }
    } else {
        showCalendar();
    }
});

channelDown.addEventListener("click", () => {
    if (!isOn) return;

    if (currentDay !== null) {
        const previous = Math.max(12, currentDay - 1);

        if (isDayAvailable(previous)) {
            openDay(previous);
        }
    } else {
        showCalendar();
    }
});

function renderChapter14() {
    const directions = [
        { id: "north", name: "Север", value: 24 },
        { id: "east", name: "Восток", value: 91 },
        { id: "south", name: "Юг", value: 48 },
        { id: "west", name: "Запад", value: 12 }
    ];

    const measured = Object.keys(signalMeasurements).length;
    const solved = openedDays.includes(14);

    screenContent.innerHTML = `
        <div class="game-chapter">
            <div class="chapter-number">ГЛАВА 14 · 14 ДЕКАБРЯ</div>
            <h2>НЕИЗВЕСТНЫЙ СИГНАЛ</h2>

            <div class="game-story">
                Телевизор внезапно начинает ловить странные помехи.
                На экране появляется сообщение:
                <br><br>
                «ИСТОЧНИК СИГНАЛА ОБНАРУЖЕН.
                КООРДИНАТЫ НЕИЗВЕСТНЫ».
                <br><br>
                Нужно проверить антенну со всех четырёх сторон
                и найти направление с самым сильным сигналом.
            </div>

            <div class="signal-measurements">
                <div class="repair-heading">ИЗМЕРЕНИЕ СИГНАЛА</div>

                ${directions.map(direction => `
                    <div class="measurement-row">
                        <span>${direction.name}</span>
                        <span>
                            ${signalMeasurements[direction.id] !== undefined
                                ? signalMeasurements[direction.id] + "%"
                                : "НЕ ПРОВЕРЕНО"}
                        </span>
                        <button
                            class="tv-action-button"
                            data-scan="${direction.id}"
                            ${signalMeasurements[direction.id] !== undefined || solved ? "disabled" : ""}
                        >
                            ${signalMeasurements[direction.id] !== undefined ? "ГОТОВО" : "ИЗМЕРИТЬ"}
                        </button>
                    </div>
                `).join("")}
            </div>

            <div class="game-progress">
                Проверено направлений: ${measured} / 4
            </div>

            ${measured === 4 && !solved ? `
                <div class="game-hint">
                    Все показания получены. Теперь выбери направление,
                    где сигнал оказался сильнее всего.
                </div>

                <div class="direction-choices">
                    ${directions.map(direction => `
                        <button class="tv-action-button"
                            data-direction="${direction.id}">
                            ${direction.name.toUpperCase()}
                        </button>
                    `).join("")}
                </div>
            ` : ""}

            <div class="chapter-result ${solved ? "success" : ""}" id="chapter14-result">
                ${solved ? "СИГНАЛ ВОССТАНОВЛЕН. ИСТОЧНИК НАЙДЕН!" : ""}
            </div>

            ${solved ? `
                <div class="game-reward">
                    ГЛАВА 14 ПРОЙДЕНА<br>
                    Неизвестный сигнал больше не мешает телевизору.
                </div>
            ` : ""}

            <button class="tv-back-button" data-calendar>
                ◀ К КАЛЕНДАРЮ
            </button>
        </div>
    `;
}

function scanDirection(id) {
    const values = {
        north: 24,
        east: 91,
        south: 48,
        west: 12
    };

    if (signalMeasurements[id] !== undefined) return;

    signalMeasurements[id] = values[id];
    renderChapter14();
}

function chooseSignalDirection(id) {
    if (Object.keys(signalMeasurements).length !== 4) return;

    const strongest = Object.entries(signalMeasurements)
        .sort((a, b) => b[1] - a[1])[0][0];

    const result = document.getElementById("chapter14-result");

    if (id === strongest) {
        completeDay(14);
        renderChapter14();
    } else if (result) {
        result.textContent = "СЛАБЫЙ СИГНАЛ. ПРОВЕРЬ ПОКАЗАНИЯ ЕЩЁ РАЗ.";
    }
}

function renderChapter15() {
    const tapes = [
        { id: "tape1", title: "ЗАПИСЬ № 01", time: "23:40", clue: "Перед самым завершением эфира." },
        { id: "tape2", title: "ЗАПИСЬ № 02", time: "22:15", clue: "Самая ранняя запись вечера." },
        { id: "tape3", title: "ЗАПИСЬ № 03", time: "00:05", clue: "Записана уже после полуночи." },
        { id: "tape4", title: "ЗАПИСЬ № 04", time: "23:05", clue: "Между началом и концом эфира." }
    ];

    const solved = openedDays.includes(15);

    screenContent.innerHTML = `
        <div class="game-chapter">
            <div class="chapter-number">ГЛАВА 15 · 15 ДЕКАБРЯ</div>
            <h2>СТАРЫЙ АРХИВ</h2>

            <div class="game-story">
                Ты нашёл коробку с четырьмя видеокассетами.
                На каждой сохранилась отметка времени.
                <br><br>
                Архив повреждён: записи перемешались.
                Расставь кассеты от самой ранней к самой поздней.
                Не забудь, что после 23:59 наступает 00:00!
            </div>

            <div class="archive-panel">
                <div class="repair-heading">НАЙДЕННЫЕ КАССЕТЫ</div>

                ${tapes.map(tape => `
                    <button
                        class="archive-tape ${archiveOrder.includes(tape.id) ? "archive-selected" : ""}"
                        data-tape="${tape.id}"
                        ${solved || archiveOrder.includes(tape.id) ? "disabled" : ""}
                    >
                        <span class="tape-icon">▰</span>
                        <span>
                            <strong>${tape.title}</strong>
                            <small>${tape.time} · ${tape.clue}</small>
                        </span>
                        <span class="tape-position">
                            ${archiveOrder.includes(tape.id)
                                ? archiveOrder.indexOf(tape.id) + 1
                                : "—"}
                        </span>
                    </button>
                `).join("")}
            </div>

            <div class="archive-order">
                <div class="repair-heading">ПОРЯДОК ВОСПРОИЗВЕДЕНИЯ</div>
                <div class="archive-slots">
                    ${[0, 1, 2, 3].map(index => `
                        <div class="archive-slot">
                            <span>${index + 1}</span>
                            ${archiveOrder[index]
                                ? tapes.find(t => t.id === archiveOrder[index]).time
                                : "ПУСТО"}
                        </div>
                    `).join("")}
                </div>
            </div>

            <div class="game-progress">
                Выбрано кассет: ${archiveOrder.length} / 4
            </div>

            <div class="archive-controls">
                <button class="tv-action-button" data-archive-check
                    ${archiveOrder.length !== 4 || solved ? "disabled" : ""}>
                    ПРОВЕРИТЬ АРХИВ
                </button>

                <button class="tv-action-button" data-archive-clear
                    ${archiveOrder.length === 0 || solved ? "disabled" : ""}>
                    НАЧАТЬ ЗАНОВО
                </button>
            </div>

            <div class="chapter-result ${solved ? "success" : ""}" id="chapter15-result">
                ${solved ? "АРХИВ ВОССТАНОВЛЕН!" : ""}
            </div>

            ${solved ? `
                <div class="game-reward">
                    ГЛАВА 15 ПРОЙДЕНА<br>
                    Все записи снова на своих местах.
                </div>
            ` : ""}

            <button class="tv-back-button" data-calendar>
                ◀ К КАЛЕНДАРЮ
            </button>
        </div>
    `;
}

function selectArchiveTape(id) {
    if (archiveOrder.includes(id) || archiveOrder.length >= 4) return;

    archiveOrder.push(id);
    renderChapter15();
}

function checkArchive() {
    if (archiveOrder.length !== 4) return;

    const correctOrder = ["tape2", "tape4", "tape1", "tape3"];
    const isCorrect = archiveOrder.every(
        (id, index) => id === correctOrder[index]
    );

    if (isCorrect) {
        completeDay(15);
        renderChapter15();
    } else {
        const result = document.getElementById("chapter15-result");
        if (result) {
            result.textContent = "ПОРЯДОК НЕВЕРНЫЙ. ПРОВЕРЬ ВРЕМЕННЫЕ ОТМЕТКИ.";
            result.classList.remove("success");
        }
    }
}

// =====================================
// ГЛАВА 16 — ЗАГАДКА ЭФИРА
// =====================================

function renderChapter16() {
    const letters = ["Г", "Н", "А", "С", "И", "Л"];
    const solved = openedDays.includes(16);

    screenContent.innerHTML = `
        <div class="tv-chapter game-chapter">
            <div class="chapter-number">ГЛАВА 16 · 16 ДЕКАБРЯ</div>
            <h2>ЗАГАДКА ЭФИРА</h2>

            <div class="game-story">
                Во время ночного эфира телевизор поймал странное сообщение.
                Но оно оказалось повреждено.

                <br><br>
                «Я невидим, но могу передавать голоса.
                Меня ищут на частотах, а иногда я пропадаю
                из-за помех».

                <br><br>
                На экране появились шесть букв.
                Собери из них слово, которое поможет восстановить эфир.
            </div>

            <div class="game-hint">
                ПОДСКАЗКА: ЭТО ИМЕННО ТО, ЧТО ТЕЛЕВИЗОР
                ПЫТАЛСЯ ПОЙМАТЬ В ПРЕДЫДУЩИХ ГЛАВАХ.
            </div>

            <div class="signal-word-panel">
                <div class="repair-heading">СЕКРЕТНОЕ СЛОВО</div>

                <div class="signal-word-slots">
                    ${[0, 1, 2, 3, 4, 5].map(index => `
                        <div class="signal-letter-slot">
                            ${chapter16Answer[index] || "·"}
                        </div>
                    `).join("")}
                </div>

                <div class="signal-letter-buttons">
                    ${letters.map(letter => `
                        <button
                            class="tv-action-button signal-letter"
                            data-letter="${letter}"
                            ${solved || chapter16Answer.includes(letter) ? "disabled" : ""}
                        >
                            ${letter}
                        </button>
                    `).join("")}
                </div>

                <button class="tv-action-button"
                    data-letter-clear
                    ${!chapter16Answer || solved ? "disabled" : ""}>
                    ОЧИСТИТЬ
                </button>
            </div>

            <div class="chapter-result ${solved ? "success" : ""}" id="chapter16-result">
                ${solved
                    ? "ВЕРНО! СИГНАЛ ВОССТАНОВЛЕН."
                    : "СОСТАВЬ СЛОВО ИЗ ШЕСТИ БУКВ."}
            </div>

            ${solved ? `
                <div class="game-reward">
                    ★ ГЛАВА 16 ПРОЙДЕНА ★
                    <br>Телевизор снова принимает сигнал!
                </div>
            ` : ""}

            <button class="tv-back-button" data-calendar>
                ◀ К КАЛЕНДАРЮ
            </button>
        </div>
    `;
}

function chooseChapter16Letter(letter) {
    if (openedDays.includes(16)) return;
    if (chapter16Answer.includes(letter)) return;
    if (chapter16Answer.length >= 6) return;

    chapter16Answer += letter;

    if (chapter16Answer.length === 6) {
        if (chapter16Answer === "СИГНАЛ") {
            completeDay(16);
        } else {
            renderChapter16();

            const result = document.getElementById("chapter16-result");
            if (result) {
                result.textContent =
                    "НЕПРАВИЛЬНО. ПОПРОБУЙ ЕЩЁ РАЗ.";
            }
            return;
        }
    }

    renderChapter16();
}

// =====================================
// ГЛАВА 17 — БАТЕК ТВ
// =====================================

function renderChapter17() {
    const programs = [
        {
            id: "weather",
            title: "ПРОГНОЗ ПОГОДЫ",
            time: "18:00",
            description: "Ведущий рассказывает о погоде."
        },
        {
            id: "news",
            title: "ВЕЧЕРНИЕ НОВОСТИ",
            time: "19:00",
            description: "Главные события дня."
        },
        {
            id: "movie",
            title: "КИНОВЕЧЕР",
            time: "20:30",
            description: "Большой фильм для всей семьи."
        },
        {
            id: "batek",
            title: "БАТЕК ТВ",
            time: "22:00",
            description: "Главный выпуск сегодняшнего вечера!"
        }
    ];

    const solved = openedDays.includes(17);

    screenContent.innerHTML = `
        <div class="tv-chapter game-chapter">
            <div class="chapter-number">ГЛАВА 17 · 17 ДЕКАБРЯ</div>
            <h2>БАТЕК ТВ</h2>

            <div class="game-story">
                В телевизионном архиве найдено расписание
                специального выпуска «Батек ТВ».

                <br><br>
                Кто-то перемешал карточки передач.
                Восстанови телепрограмму по времени начала.
                Начинай с самой ранней передачи!
            </div>

            <div class="game-hint">
                АРХИВНАЯ ЗАПИСЬ:
                <br>18:00 — первая передача.
                <br>22:00 — специальный выпуск «Батек ТВ».
            </div>

            <div class="archive-panel">
                <div class="repair-heading">КАРТОЧКИ ПЕРЕДАЧ</div>

                ${programs.map(program => `
                    <button
                        class="archive-tape ${batekOrder.includes(program.id) ? "archive-selected" : ""}"
                        data-program="${program.id}"
                        ${solved || batekOrder.includes(program.id) ? "disabled" : ""}
                    >
                        <span class="tape-icon">▣</span>
                        <span>
                            <strong>${program.title}</strong>
                            <small>${program.time} · ${program.description}</small>
                        </span>
                        <span class="tape-position">
                            ${batekOrder.includes(program.id)
                                ? batekOrder.indexOf(program.id) + 1
                                : "—"}
                        </span>
                    </button>
                `).join("")}
            </div>

            <div class="archive-order">
                <div class="repair-heading">ТВОЯ ТЕЛЕПРОГРАММА</div>

                <div class="archive-slots">
                    ${[0, 1, 2, 3].map(index => {
                        const selected = programs.find(
                            p => p.id === batekOrder[index]
                        );

                        return `
                            <div class="archive-slot">
                                <span>${index + 1}</span>
                                ${selected ? selected.time : "ПУСТО"}
                            </div>
                        `;
                    }).join("")}
                </div>
            </div>

            <div class="game-progress">
                ВЫБРАНО ПЕРЕДАЧ: ${batekOrder.length} / 4
            </div>

            <div class="archive-controls">
                <button class="tv-action-button"
                    data-program-check
                    ${batekOrder.length !== 4 || solved ? "disabled" : ""}>
                    ПРОВЕРИТЬ ПРОГРАММУ
                </button>

                <button class="tv-action-button"
                    data-program-clear
                    ${batekOrder.length === 0 || solved ? "disabled" : ""}>
                    НАЧАТЬ ЗАНОВО
                </button>
            </div>

            <div class="chapter-result ${solved ? "success" : ""}"
                id="chapter17-result">
                ${solved ? "ТЕЛЕПРОГРАММА ВОССТАНОВЛЕНА!" : ""}
            </div>

            ${solved ? `
                <div class="game-reward">
                    ★ ГЛАВА 17 ПРОЙДЕНА ★
                    <br>Батек ТВ выходит в эфир!
                </div>
            ` : ""}

            <button class="tv-back-button" data-calendar>
                ◀ К КАЛЕНДАРЮ
            </button>
        </div>
    `;
}

function selectProgram(id) {
    if (openedDays.includes(17)) return;
    if (batekOrder.includes(id) || batekOrder.length >= 4) return;

    batekOrder.push(id);
    renderChapter17();
}

function checkProgram() {
    if (batekOrder.length !== 4) return;

    const correctOrder = ["weather", "news", "movie", "batek"];

    const isCorrect = batekOrder.every(
        (id, index) => id === correctOrder[index]
    );

    if (isCorrect) {
        completeDay(17);
        renderChapter17();
    } else {
        const result = document.getElementById("chapter17-result");

        if (result) {
            result.textContent =
                "НЕВЕРНЫЙ ПОРЯДОК! СВЕРЬ ВРЕМЯ НАЧАЛА ПЕРЕДАЧ.";
        }
    }
}

// =====================================
// ГЛАВА 18 — ПУЛЬТ УПРАВЛЕНИЯ
// =====================================

function renderChapter18() {
    const solved = openedDays.includes(18);

    const buttons = [
        { id: "menu", title: "MENU" },
        { id: "up", title: "CH +" },
        { id: "down", title: "CH −" },
        { id: "power", title: "POWER" },
        { id: "volume", title: "VOL +" }
    ];

    screenContent.innerHTML = `
        <div class="tv-chapter game-chapter">
            <div class="chapter-number">ГЛАВА 18 · 18 ДЕКАБРЯ</div>
            <h2>ПУЛЬТ УПРАВЛЕНИЯ</h2>

            <div class="game-story">
                Под телевизором найден старый пульт.
                На его задней крышке написано:

                <br><br>
                «Три нажатия откроют скрытый режим.
                Сначала меню, затем канал вверх,
                а после — канал вниз».

                <br><br>
                Попробуй повторить комбинацию!
            </div>

            <div class="game-hint">
                ПОДСКАЗКА ИЗ ИНСТРУКЦИИ:
                <br>1. Открой MENU.
                <br>2. Переключи канал вверх.
                <br>3. Вернись на предыдущий канал.
            </div>

            <div class="remote-panel">
                <div class="remote-display">
                    <span>ВВЕДЁННАЯ КОМБИНАЦИЯ</span>
                    <div class="remote-sequence">
                        ${[0, 1, 2].map(index => `
                            <div class="remote-sequence-slot">
                                ${remoteSequence[index]
                                    ? buttons.find(b => b.id === remoteSequence[index]).title
                                    : "—"}
                            </div>
                        `).join("")}
                    </div>
                </div>

                <div class="remote-buttons">
                    ${buttons.map(button => `
                        <button
                            class="remote-key"
                            data-remote="${button.id}"
                            ${solved || remoteSequence.length >= 3 ? "disabled" : ""}
                        >
                            ${button.title}
                        </button>
                    `).join("")}
                </div>

                <button class="tv-action-button"
                    data-remote-clear
                    ${remoteSequence.length === 0 || solved ? "disabled" : ""}>
                    СБРОСИТЬ КОМБИНАЦИЮ
                </button>
            </div>

            <div class="chapter-result ${solved ? "success" : ""}"
                id="chapter18-result">
                ${solved ? "СКРЫТЫЙ РЕЖИМ АКТИВИРОВАН!" : "ВВЕДИ ТРИ КОМАНДЫ ПО ПОРЯДКУ."}
            </div>

            ${solved ? `
                <div class="game-reward">
                    ★ ГЛАВА 18 ПРОЙДЕНА ★
                    <br>Ты нашёл секретный режим ВАНЯ ТВ!
                </div>
            ` : ""}

            <button class="tv-back-button" data-calendar>
                ◀ К КАЛЕНДАРЮ
            </button>
        </div>
    `;
}

function pressRemoteButton(id) {
    if (openedDays.includes(18)) return;
    if (remoteSequence.length >= 3) return;

    remoteSequence.push(id);

    if (remoteSequence.length === 3) {
        const correctSequence = ["menu", "up", "down"];

        const isCorrect = remoteSequence.every(
            (value, index) => value === correctSequence[index]
        );

        if (isCorrect) {
            completeDay(18);
        } else {
            renderChapter18();

            const result = document.getElementById("chapter18-result");
            if (result) {
                result.textContent =
                    "КОМБИНАЦИЯ НЕ ПОДХОДИТ. ПРОЧИТАЙ ЗАПИСКУ ЕЩЁ РАЗ.";
            }
            return;
        }
    }

    renderChapter18();
}

// =====================================
// ГЛАВА 19 — СБОЙ СИСТЕМЫ
// =====================================

function renderChapter19() {
    const steps = [
        {
            id: "power",
            title: "ПОДАТЬ ПИТАНИЕ",
            description: "Проверить питание телевизора."
        },
        {
            id: "antenna",
            title: "ПОДКЛЮЧИТЬ АНТЕННУ",
            description: "Восстановить приём сигнала."
        },
        {
            id: "image",
            title: "ЗАПУСТИТЬ ИЗОБРАЖЕНИЕ",
            description: "Вернуть картинку на экран."
        }
    ];

    const solved = openedDays.includes(19);

    screenContent.innerHTML = `
        <div class="tv-chapter game-chapter">
            <div class="chapter-number">ГЛАВА 19 · 19 ДЕКАБРЯ</div>
            <h2>СБОЙ СИСТЕМЫ</h2>

            <div class="game-story">
                ВАНЯ ТВ внезапно выключился.
                На экране появилась системная ошибка:

                <br><br>
                <strong>ERROR 019: SYSTEM FAILURE</strong>

                <br><br>
                В сервисном меню сохранилась инструкция
                по восстановлению. Выполни три операции
                в правильной последовательности.
            </div>

            <div class="game-hint">
                СООБЩЕНИЕ СЕРВИСНОГО ИНЖЕНЕРА:

                <br>«Нельзя запускать изображение без сигнала.
                А сигнал не появится без питания».
            </div>

            <div class="system-repair-panel">
                <div class="repair-heading">ПАНЕЛЬ ВОССТАНОВЛЕНИЯ</div>

                <div class="system-steps">
                    ${steps.map(step => `
                        <button
                            class="system-step"
                            data-system-step="${step.id}"
                            ${solved || systemRepairOrder.includes(step.id) ? "disabled" : ""}
                        >
                            <span class="system-step-icon">⚙</span>
                            <span class="system-step-text">
                                <strong>${step.title}</strong>
                                <small>${step.description}</small>
                            </span>
                            <span class="system-step-number">
                                ${systemRepairOrder.includes(step.id)
                                    ? systemRepairOrder.indexOf(step.id) + 1
                                    : "—"}
                            </span>
                        </button>
                    `).join("")}
                </div>

                <div class="system-progress">
                    ВЫПОЛНЕНО ОПЕРАЦИЙ:
                    ${systemRepairOrder.length} / 3
                </div>

                <button class="tv-action-button"
                    data-system-reset
                    ${systemRepairOrder.length === 0 || solved ? "disabled" : ""}>
                    СБРОСИТЬ ОПЕРАЦИИ
                </button>
            </div>

            <div class="chapter-result ${solved ? "success" : ""}"
                id="chapter19-result">
                ${solved
                    ? "СИСТЕМА ВОССТАНОВЛЕНА!"
                    : "ВЫБЕРИ ПЕРВУЮ ОПЕРАЦИЮ."}
            </div>

            ${solved ? `
                <div class="game-reward">
                    ★ ГЛАВА 19 ПРОЙДЕНА ★
                    <br>ВАНЯ ТВ снова работает!
                </div>
            ` : ""}

            <button class="tv-back-button" data-calendar>
                ◀ К КАЛЕНДАРЮ
            </button>
        </div>
    `;
}

function selectSystemStep(id) {
    if (openedDays.includes(19)) return;
    if (systemRepairOrder.includes(id)) return;
    if (systemRepairOrder.length >= 3) return;

    systemRepairOrder.push(id);

    const correctOrder = ["power", "antenna", "image"];

    const isCorrect = systemRepairOrder.every(
        (value, index) => value === correctOrder[index]
    );

    if (!isCorrect) {
        systemRepairOrder = [];
        renderChapter19();

        const result = document.getElementById("chapter19-result");

        if (result) {
            result.textContent =
                "ОШИБКА ПОСЛЕДОВАТЕЛЬНОСТИ! ОПЕРАЦИИ СБРОШЕНЫ.";
        }

        return;
    }

    if (systemRepairOrder.length === 3) {
        completeDay(19);
    }

    renderChapter19();
}

// =====================================
// ГЛАВА 20 — СЕКРЕТНАЯ ЧАСТОТА
// =====================================

function renderChapter20() {
    const targetFrequency = 1013;

    const difference = Math.abs(
        targetFrequency - secretFrequency
    );

    const quality = Math.max(
        0,
        Math.round(100 - difference * 1.5)
    );

    const solved = secretFrequency === targetFrequency;

    if (solved) {
        completeDay(20);
    }

    screenContent.innerHTML = `
        <div class="tv-chapter game-chapter">
            <div class="chapter-number">ГЛАВА 20 · 20 ДЕКАБРЯ</div>
            <h2>СЕКРЕТНАЯ ЧАСТОТА</h2>

            <div class="game-story">
                После восстановления системы телевизор
                поймал неизвестную радиостанцию.

                <br><br>
                Голос из динамика произнёс:

                <br><br>
                «Если ты слышишь меня, значит,
                секретная станция ещё существует.
                Найди мою частоту».
            </div>

            <div class="game-hint">
                ЗАПИСЬ ИЗ ЭФИРА:

                <br>• Частота выше 100.0 MHz.
                <br>• Частота ниже 102.0 MHz.
                <br>• Целое число после точки — 1.
                <br>• Последняя цифра — 3.
            </div>

            <div class="tuning-panel">
                <div class="tuning-label">
                    СЕКРЕТНЫЙ ДИАПАЗОН
                </div>

                <div class="frequency-display">
                    ${(secretFrequency / 10).toFixed(1)}
                    <small>MHz</small>
                </div>

                <div class="signal-label">
                    КАЧЕСТВО ПРИЁМА: ${quality}%
                </div>

                <div class="signal-track">
                    <div class="signal-fill"
                        style="width:${quality}%">
                    </div>
                </div>

                <div class="tuning-buttons">
                    <button class="tv-action-button"
                        data-secret-tune="-10"
                        ${solved ? "disabled" : ""}>
                        −1.0
                    </button>

                    <button class="tv-action-button"
                        data-secret-tune="-1"
                        ${solved ? "disabled" : ""}>
                        −0.1
                    </button>

                    <button class="tv-action-button"
                        data-secret-tune="1"
                        ${solved ? "disabled" : ""}>
                        +0.1
                    </button>

                    <button class="tv-action-button"
                        data-secret-tune="10"
                        ${solved ? "disabled" : ""}>
                        +1.0
                    </button>
                </div>

                <div class="tuning-scale">
                    ДОСТУПНЫЙ ДИАПАЗОН: 100.0 — 102.0 MHz
                </div>
            </div>

            <div class="chapter-result ${solved ? "success" : ""}">
                ${
                    solved
                        ? "СЕКРЕТНАЯ СТАНЦИЯ НАЙДЕНА!"
                        : quality >= 90
                            ? "ПОЧТИ ИДЕАЛЬНЫЙ ПРИЁМ! ТЫ РЯДОМ."
                            : quality >= 60
                                ? "СИГНАЛ СТАНОВИТСЯ СИЛЬНЕЕ."
                                : "МНОГО ПОМЕХ. ПРОДОЛЖАЙ ПОИСК."
                }
            </div>

            ${solved ? `
                <div class="game-reward">
                    ★ ГЛАВА 20 ПРОЙДЕНА ★
                    <br>Ты нашёл секретную станцию!
                </div>
            ` : ""}

            <button class="tv-back-button" data-calendar>
                ◀ К КАЛЕНДАРЮ
            </button>
        </div>
    `;
}

// =====================================
// ГЛАВА 21 — РЕКЛАМНАЯ ПАУЗА
// =====================================

function renderChapter21() {
    const scenes = [
        {
            id: "problem",
            title: "ПРОБЛЕМА",
            description: "Человек устал и хочет отдохнуть."
        },
        {
            id: "product",
            title: "ПОЯВЛЕНИЕ ТОВАРА",
            description: "На экране появляется рекламируемый продукт."
        },
        {
            id: "demo",
            title: "ДЕМОНСТРАЦИЯ",
            description: "Показывают, как товар помогает."
        },
        {
            id: "ending",
            title: "ФИНАЛЬНЫЙ СЛОГАН",
            description: "Звучит название и запоминающаяся фраза."
        }
    ];

    const solved = openedDays.includes(21);

    screenContent.innerHTML = `
        <div class="tv-chapter game-chapter">
            <div class="chapter-number">ГЛАВА 21 · 21 ДЕКАБРЯ</div>
            <h2>РЕКЛАМНАЯ ПАУЗА</h2>

            <div class="game-story">
                В архиве обнаружена старая рекламная плёнка.
                Но при оцифровке её кадры перемешались.

                <br><br>
                На записи можно увидеть четыре сцены.
                Восстанови рекламный ролик от начала до конца.
            </div>

            <div class="game-hint">
                ПОДСКАЗКА РЕЖИССЁРА:

                <br>Сначала зритель узнаёт о проблеме.
                <br>Затем видит товар.
                <br>После этого — результат его использования.
                <br>И только в конце слышит слоган.
            </div>

            <div class="commercial-panel">
                <div class="repair-heading">КАДРЫ СТАРОЙ РЕКЛАМЫ</div>

                ${scenes.map(scene => `
                    <button
                        class="commercial-scene"
                        data-commercial="${scene.id}"
                        ${solved || commercialOrder.includes(scene.id) ? "disabled" : ""}
                    >
                        <span class="commercial-icon">▣</span>
                        <span class="commercial-description">
                            <strong>${scene.title}</strong>
                            <small>${scene.description}</small>
                        </span>
                        <span class="commercial-number">
                            ${commercialOrder.includes(scene.id)
                                ? commercialOrder.indexOf(scene.id) + 1
                                : "—"}
                        </span>
                    </button>
                `).join("")}
            </div>

            <div class="archive-order">
                <div class="repair-heading">ВОССТАНОВЛЕННЫЙ РОЛИК</div>

                <div class="commercial-timeline">
                    ${[0, 1, 2, 3].map(index => {
                        const selected = scenes.find(
                            scene => scene.id === commercialOrder[index]
                        );

                        return `
                            <div class="commercial-frame">
                                <span>КАДР ${index + 1}</span>
                                <strong>
                                    ${selected ? selected.title : "ПУСТО"}
                                </strong>
                            </div>
                        `;
                    }).join("")}
                </div>
            </div>

            <div class="game-progress">
                ВОССТАНОВЛЕНО КАДРОВ:
                ${commercialOrder.length} / 4
            </div>

            <div class="archive-controls">
                <button class="tv-action-button"
                    data-commercial-check
                    ${commercialOrder.length !== 4 || solved ? "disabled" : ""}>
                    СОБРАТЬ РОЛИК
                </button>

                <button class="tv-action-button"
                    data-commercial-clear
                    ${commercialOrder.length === 0 || solved ? "disabled" : ""}>
                    НАЧАТЬ ЗАНОВО
                </button>
            </div>

            <div class="chapter-result ${solved ? "success" : ""}"
                id="chapter21-result">
                ${solved ? "РЕКЛАМНЫЙ РОЛИК ВОССТАНОВЛЕН!" : ""}
            </div>

            ${solved ? `
                <div class="game-reward">
                    ★ ГЛАВА 21 ПРОЙДЕНА ★
                    <br>Реклама снова выходит в эфир!
                </div>
            ` : ""}

            <button class="tv-back-button" data-calendar>
                ◀ К КАЛЕНДАРЮ
            </button>
        </div>
    `;
}

function selectCommercialScene(id) {
    if (openedDays.includes(21)) return;
    if (commercialOrder.includes(id) || commercialOrder.length >= 4) return;

    commercialOrder.push(id);
    renderChapter21();
}

function checkCommercial() {
    if (commercialOrder.length !== 4) return;

    const correctOrder = ["problem", "product", "demo", "ending"];

    const isCorrect = commercialOrder.every(
        (id, index) => id === correctOrder[index]
    );

    if (isCorrect) {
        completeDay(21);
        renderChapter21();
    } else {
        const result = document.getElementById("chapter21-result");

        if (result) {
            result.textContent =
                "КАДРЫ ПЕРЕМЕШАНЫ! ПОПРОБУЙ ВОССТАНОВИТЬ ИСТОРИЮ.";
        }
    }
}

// =====================================
// ГЛАВА 22 — ТЕЛЕВИЗИОННАЯ ИГРА
// =====================================

function renderChapter22() {
    const symbols = [
        { id: "bell", icon: "🔔", title: "ЗВОНОК" },
        { id: "snow", icon: "❄", title: "СНЕЖИНКА" },
        { id: "star", icon: "★", title: "ЗВЕЗДА" },
        { id: "tree", icon: "🎄", title: "ЁЛКА" }
    ];

    const solved = openedDays.includes(22);

    screenContent.innerHTML = `
        <div class="tv-chapter game-chapter">
            <div class="chapter-number">ГЛАВА 22 · 22 ДЕКАБРЯ</div>
            <h2>ТЕЛЕВИЗИОННАЯ ИГРА</h2>

            <div class="game-story">
                В эфире появилась старая телевизионная игра.
                Ведущий предлагает повторить праздничную комбинацию.

                <br><br>
                Посмотри на последовательность и нажми
                символы в точно таком же порядке.
            </div>

            <div class="game-hint">
                ПОСЛЕДОВАТЕЛЬНОСТЬ ВЕДУЩЕГО:

                <br>1. ЗВОНОК
                <br>2. СНЕЖИНКА
                <br>3. ЗВЕЗДА
                <br>4. ЁЛКА
            </div>

            <div class="sequence-panel">
                <div class="repair-heading">ТВОЙ ОТВЕТ</div>

                <div class="sequence-slots">
                    ${[0, 1, 2, 3].map(index => `
                        <div class="sequence-slot">
                            ${game22Sequence[index]
                                ? symbols.find(s => s.id === game22Sequence[index]).icon
                                : "?"}
                        </div>
                    `).join("")}
                </div>

                <div class="sequence-buttons">
                    ${symbols.map(symbol => `
                        <button
                            class="sequence-button"
                            data-game22="${symbol.id}"
                            ${solved || game22Sequence.length >= 4 ? "disabled" : ""}
                        >
                            <span>${symbol.icon}</span>
                            <small>${symbol.title}</small>
                        </button>
                    `).join("")}
                </div>

                <div class="game-progress">
                    ВЫБРАНО: ${game22Sequence.length} / 4
                </div>

                <button class="tv-action-button"
                    data-game22-reset
                    ${game22Sequence.length === 0 || solved ? "disabled" : ""}>
                    НАЧАТЬ ЗАНОВО
                </button>
            </div>

            <div class="chapter-result ${solved ? "success" : ""}"
                id="chapter22-result">
                ${solved ? "ОТЛИЧНО! ТЫ ВЫИГРАЛ!" : "ПОВТОРИ КОМБИНАЦИЮ ВЕДУЩЕГО."}
            </div>

            ${solved ? `
                <div class="game-reward">
                    ★ ГЛАВА 22 ПРОЙДЕНА ★
                    <br>Ты стал чемпионом телевизионной игры!
                </div>
            ` : ""}

            <button class="tv-back-button" data-calendar>
                ◀ К КАЛЕНДАРЮ
            </button>
        </div>
    `;
}

function chooseGame22(id) {
    if (openedDays.includes(22)) return;
    if (game22Sequence.length >= 4) return;

    game22Sequence.push(id);

    const correct = ["bell", "snow", "star", "tree"];

    const isCorrect = game22Sequence.every(
        (value, index) => value === correct[index]
    );

    if (!isCorrect) {
        game22Sequence = [];
        renderChapter22();

        const result = document.getElementById("chapter22-result");
        if (result) {
            result.textContent =
                "ОШИБКА! ВЕДУЩИЙ ПОВТОРЯЕТ КОМБИНАЦИЮ. ПОПРОБУЙ СНОВА.";
        }
        return;
    }

    if (game22Sequence.length === 4) {
        completeDay(22);
    }

    renderChapter22();
}

// =====================================
// ГЛАВА 23 — НОЧНОЙ ЭФИР
// =====================================

function renderChapter23() {
    const objects = [
        { id: "flashlight", icon: "🔦", title: "ФОНАРИК" },
        { id: "book", icon: "📕", title: "КНИГА" },
        { id: "batteries", icon: "🔋", title: "БАТАРЕЙКИ" },
        { id: "cup", icon: "☕", title: "ЧАШКА" },
        { id: "key", icon: "🔑", title: "КЛЮЧ" },
        { id: "sock", icon: "🧦", title: "НОСОК" }
    ];

    const solved = openedDays.includes(23);

    screenContent.innerHTML = `
        <div class="tv-chapter game-chapter">
            <div class="chapter-number">ГЛАВА 23 · 23 ДЕКАБРЯ</div>
            <h2>НОЧНОЙ ЭФИР</h2>

            <div class="game-story">
                Поздно ночью телевизор сам включился.
                На экране появилась тёмная комната.

                <br><br>
                Из динамиков раздался шёпот:

                <br>«Свет отключился. Нужно найти три вещи,
                чтобы добраться до выхода».
            </div>

            <div class="game-hint">
                ЧТО НУЖНО НАЙТИ:

                <br>• Фонарик — чтобы осветить комнату.
                <br>• Батарейки — чтобы он заработал.
                <br>• Ключ — чтобы открыть дверь.
            </div>

            <div class="night-room">
                <div class="repair-heading">ОСМОТР КОМНАТЫ</div>

                <div class="night-object-grid">
                    ${objects.map(object => `
                        <button
                            class="night-object
                            ${night23Found.includes(object.id) ? "night-found" : ""}"
                            data-night23="${object.id}"
                            ${solved || night23Found.includes(object.id) ? "disabled" : ""}
                        >
                            <span>${object.icon}</span>
                            <small>${object.title}</small>
                            ${night23Found.includes(object.id)
                                ? "<b>НАЙДЕНО ✓</b>"
                                : ""}
                        </button>
                    `).join("")}
                </div>
            </div>

            <div class="game-progress">
                НАЙДЕНО ПРЕДМЕТОВ:
                ${night23Found.length} / 3
            </div>

            <div class="chapter-result ${solved ? "success" : ""}"
                id="chapter23-result">
                ${solved
                    ? "ДВЕРЬ ОТКРЫТА! ТЫ ВЫБРАЛСЯ ИЗ КОМНАТЫ."
                    : "ОСМОТРИ ПРЕДМЕТЫ И НАЙДИ НУЖНЫЕ."}
            </div>

            ${solved ? `
                <div class="game-reward">
                    ★ ГЛАВА 23 ПРОЙДЕНА ★
                    <br>Ночной эфир завершён!
                </div>
            ` : ""}

            <button class="tv-back-button" data-calendar>
                ◀ К КАЛЕНДАРЮ
            </button>
        </div>
    `;
}

function findNightObject(id) {
    if (openedDays.includes(23)) return;
    if (night23Found.includes(id)) return;

    const required = ["flashlight", "batteries", "key"];

    if (!required.includes(id)) {
        const result = document.getElementById("chapter23-result");
        if (result) {
            result.textContent =
                "ЭТОТ ПРЕДМЕТ НЕ ПОМОЖЕТ ВЫБРАТЬСЯ. ИЩИ ДАЛЬШЕ.";
        }
        return;
    }

    night23Found.push(id);

    if (required.every(item => night23Found.includes(item))) {
        completeDay(23);
    }

    renderChapter23();
}

// =====================================
// ГЛАВА 24 — НОВОГОДНЯЯ ПЕРЕДАЧА
// =====================================

function renderChapter24() {
    const boxes = [
        {
            id: "box1",
            number: "01",
            ribbon: "СИНЯЯ ЛЕНТА",
            symbol: "СНЕЖИНКА"
        },
        {
            id: "box2",
            number: "02",
            ribbon: "КРАСНАЯ ЛЕНТА",
            symbol: "ЗВЕЗДА"
        },
        {
            id: "box3",
            number: "03",
            ribbon: "ЗОЛОТАЯ ЛЕНТА",
            symbol: "ЁЛКА"
        },
        {
            id: "box4",
            number: "04",
            ribbon: "ЗЕЛЁНАЯ ЛЕНТА",
            symbol: "КОЛОКОЛЬЧИК"
        }
    ];

    const solved = openedDays.includes(24);

    screenContent.innerHTML = `
        <div class="tv-chapter game-chapter">
            <div class="chapter-number">ГЛАВА 24 · 24 ДЕКАБРЯ</div>
            <h2>НОВОГОДНЯЯ ПЕРЕДАЧА</h2>

            <div class="game-story">
                В студии ВАНЯ ТВ подготовили четыре праздничные коробки.
                В одной из них находится особый подарок.

                <br><br>
                Ведущий оставил подсказки, но забыл отметить,
                какая коробка правильная.
                Попробуй разгадать загадку!
            </div>

            <div class="game-hint">
                ЗАПИСКА ВЕДУЩЕГО:

                <br>«Ищи коробку под номером 03.
                На ней должна быть золотая лента,
                а сверху — ёлка».
            </div>

            <div class="gift-box-panel">
                <div class="repair-heading">ПРАЗДНИЧНЫЕ КОРОБКИ</div>

                <div class="gift-box-grid">
                    ${boxes.map(box => `
                        <button
                            class="gift-box
                            ${gift24Opened.includes(box.id) ? "gift-box-opened" : ""}"
                            data-gift24="${box.id}"
                            ${solved || gift24Opened.includes(box.id) ? "disabled" : ""}
                        >
                            <span class="gift-box-icon">🎁</span>
                            <strong>КОРОБКА ${box.number}</strong>
                            <small>${box.ribbon}</small>
                            <small>${box.symbol}</small>
                            ${gift24Opened.includes(box.id)
                                ? "<b>ОТКРЫТА</b>"
                                : ""}
                        </button>
                    `).join("")}
                </div>
            </div>

            <div class="game-progress">
                ПРОВЕРЕНО КОРОБОК: ${gift24Opened.length} / 4
            </div>

            <div class="chapter-result ${solved ? "success" : ""}"
                id="chapter24-result">
                ${solved
                    ? "ТЫ НАШЁЛ ОСОБЫЙ ПОДАРОК!"
                    : "ВНИМАТЕЛЬНО ПРОЧИТАЙ ЗАПИСКУ."}
            </div>

            ${solved ? `
                <div class="game-reward">
                    ★ ГЛАВА 24 ПРОЙДЕНА ★
                    <br>С наступающим праздником!
                    <br>Подарок найден!
                </div>
            ` : ""}

            <button class="tv-back-button" data-calendar>
                ◀ К КАЛЕНДАРЮ
            </button>
        </div>
    `;
}

function openGift24(id) {
    if (openedDays.includes(24)) return;
    if (gift24Opened.includes(id)) return;

    gift24Opened.push(id);

    if (id === "box3") {
        completeDay(24);
    }

    renderChapter24();

    if (id !== "box3") {
        const result = document.getElementById("chapter24-result");
        if (result) {
            result.textContent =
                "ВНУТРИ НЕТ ОСОБОГО ПОДАРКА. ПОПРОБУЙ ДРУГУЮ КОРОБКУ.";
        }
    }
}

// =====================================
// ГЛАВА 25 — ПРАЗДНИЧНЫЙ КАНАЛ
// =====================================

function renderChapter25() {
    const words = [
        { id: "merry", text: "С" },
        { id: "christmas", text: "РОЖДЕСТВОМ" },
        { id: "vanya", text: "ВАНЯ" },
        { id: "mark", text: "!" }
    ];

    const solved = openedDays.includes(25);

    screenContent.innerHTML = `
        <div class="tv-chapter game-chapter">
            <div class="chapter-number">ГЛАВА 25 · 25 ДЕКАБРЯ</div>
            <h2>ПРАЗДНИЧНЫЙ КАНАЛ</h2>

            <div class="game-story">
                Сегодня особенный день!
                ВАНЯ ТВ подготовил праздничный выпуск.

                <br><br>
                Но передача не может начаться:
                поздравительная надпись рассыпалась на части.

                <br><br>
                Собери её в правильном порядке,
                чтобы запустить рождественский эфир!
            </div>

            <div class="game-hint">
                ПОДСКАЗКА:

                <br>Сначала короткое слово.
                <br>Затем название праздника.
                <br>После него — имя адресата.
                <br>В конце поставь восклицательный знак.
            </div>

            <div class="greeting-panel">
                <div class="repair-heading">ПОЗДРАВИТЕЛЬНАЯ НАДПИСЬ</div>

                <div class="greeting-slots">
                    ${[0, 1, 2, 3].map(index => {
                        const selected = words.find(
                            word => word.id === greeting25Order[index]
                        );

                        return `
                            <div class="greeting-slot">
                                ${selected ? selected.text : "·"}
                            </div>
                        `;
                    }).join("")}
                </div>

                <div class="greeting-buttons">
                    ${words.map(word => `
                        <button
                            class="tv-action-button"
                            data-greeting25="${word.id}"
                            ${solved || greeting25Order.includes(word.id) ? "disabled" : ""}
                        >
                            ${word.text}
                        </button>
                    `).join("")}
                </div>

                <button class="tv-action-button"
                    data-greeting25-reset
                    ${greeting25Order.length === 0 || solved ? "disabled" : ""}>
                    ОЧИСТИТЬ НАДПИСЬ
                </button>
            </div>

            <div class="chapter-result ${solved ? "success" : ""}"
                id="chapter25-result">
                ${solved
                    ? "ПОЗДРАВИТЕЛЬНАЯ ПЕРЕДАЧА ЗАПУЩЕНА!"
                    : "СОБЕРИ ПОЗДРАВЛЕНИЕ ПО ПОРЯДКУ."}
            </div>

            ${solved ? `
                <div class="game-reward">
                    ★ ГЛАВА 25 ПРОЙДЕНА ★
                    <br>
                    С РОЖДЕСТВОМ, ВАНЯ!
                    <br><br>
                    Пусть этот день принесёт радость,
                    уют и много хороших моментов!
                </div>
            ` : ""}

            <button class="tv-back-button" data-calendar>
                ◀ К КАЛЕНДАРЮ
            </button>
        </div>
    `;
}

function chooseGreeting25(id) {
    if (openedDays.includes(25)) return;
    if (greeting25Order.includes(id)) return;
    if (greeting25Order.length >= 4) return;

    greeting25Order.push(id);

    const correct = ["merry", "christmas", "vanya", "mark"];

    const isCorrect = greeting25Order.every(
        (value, index) => value === correct[index]
    );

    if (!isCorrect) {
        greeting25Order = [];
        renderChapter25();

        const result = document.getElementById("chapter25-result");
        if (result) {
            result.textContent =
                "НАДПИСЬ НЕ СЛОЖИЛАСЬ. ПОПРОБУЙ ЕЩЁ РАЗ.";
        }
        return;
    }

    if (greeting25Order.length === 4) {
        completeDay(25);
    }

    renderChapter25();
}

// =====================================
// ГЛАВА 26 — СЕКРЕТНЫЙ АРХИВ
// =====================================

function showDay26() {
    secretArchiveOrder = [];

    screenContent.innerHTML = `
        <div class="archive26">
            <div class="archive26-label">ВАНЯ ТВ / АРХИВ №026</div>

            <h2>СЕКРЕТНЫЙ АРХИВ</h2>

            <p class="archive26-intro">
                В старом хранилище найдена повреждённая запись.
                Четыре фрагмента перемешались.
            </p>

            <div class="archive26-warning">
                ⚠ ЗАПИСЬ ПОВРЕЖДЕНА
            </div>

            <p class="archive26-task">
                Восстанови события в правильном порядке —
                от самого раннего к самому позднему.
            </p>

            <div class="archive26-fragments">
                <button class="archive26-fragment" data-archive-fragment="a">
                    <span>ФРАГМЕНТ А</span>
                    <strong>21:40</strong>
                    <small>На станции внезапно пропал сигнал.</small>
                </button>

                <button class="archive26-fragment" data-archive-fragment="b">
                    <span>ФРАГМЕНТ Б</span>
                    <strong>21:10</strong>
                    <small>Началась запись неизвестной передачи.</small>
                </button>

                <button class="archive26-fragment" data-archive-fragment="c">
                    <span>ФРАГМЕНТ В</span>
                    <strong>21:25</strong>
                    <small>Оператор заметил странные помехи.</small>
                </button>

                <button class="archive26-fragment" data-archive-fragment="d">
                    <span>ФРАГМЕНТ Г</span>
                    <strong>21:55</strong>
                    <small>Сигнал неожиданно восстановился.</small>
                </button>
            </div>

            <div class="archive26-progress">
                Выбрано фрагментов: <span id="archive26-count">0</span>/4
            </div>

            <div class="archive26-order" id="archive26-order">
                <span>ТВОЯ ПОСЛЕДОВАТЕЛЬНОСТЬ:</span>
                <div id="archive26-slots">Пока пусто...</div>
            </div>

            <div class="archive26-actions">
                <button id="archive26-check">ПРОВЕРИТЬ</button>
                <button id="archive26-clear">СБРОСИТЬ</button>
            </div>

            <div id="archive26-result"></div>
        </div>
    `;
}

function updateArchive26() {
    const count = document.getElementById("archive26-count");
    const slots = document.getElementById("archive26-slots");

    if (!count || !slots) return;

    const names = {
        a: "Фрагмент А",
        b: "Фрагмент Б",
        c: "Фрагмент В",
        d: "Фрагмент Г"
    };

    count.textContent = secretArchiveOrder.length;

    slots.textContent = secretArchiveOrder.length
        ? secretArchiveOrder.map((id, index) =>
            `${index + 1}. ${names[id]}`
        ).join(" → ")
        : "Пока пусто...";

    document.querySelectorAll("[data-archive-fragment]").forEach(button => {
        const selected = secretArchiveOrder.includes(
            button.dataset.archiveFragment
        );

        button.disabled = selected;
        button.classList.toggle("archive26-selected", selected);
    });
}

function showDay28() {
    frequency28 = 980;

    screenContent.innerHTML = `
        <div class="chapter28">
            <div class="chapter28-label">ВАНЯ ТВ / НАСТРОЙКА ПЕРЕДАТЧИКА</div>

            <h2>ПОСЛЕДНЯЯ НАСТРОЙКА</h2>

            <p>
                До главного эфира осталась одна настройка.
                Где-то здесь спрятан последний сигнал.
            </p>

            <div class="frequency28-display">
                <span>ТЕКУЩАЯ ЧАСТОТА</span>
                <strong id="frequency28-value">98.0</strong>
                <small>MHz</small>
            </div>

            <div class="frequency28-buttons">
                <button data-frequency28="-10">−1.0</button>
                <button data-frequency28="-1">−0.1</button>
                <button data-frequency28="1">+0.1</button>
                <button data-frequency28="10">+1.0</button>
            </div>

            <div class="frequency28-signal">
                <div id="frequency28-bar"></div>
            </div>

            <p id="frequency28-status">
                Сигнал не найден. Продолжай настройку.
            </p>
        </div>
    `;

    updateFrequency28();
}

function showDay27() {
    message27Order = [];

    screenContent.innerHTML = `
        <div class="chapter27">
            <div class="chapter27-label">ВАНЯ ТВ / ПЕРЕХВАЧЕННОЕ СООБЩЕНИЕ</div>

            <h2>ПОСЛАНИЕ</h2>

            <p>
                В архиве обнаружено сообщение, которое кто-то
                пытался передать через старый телевизионный сигнал.
            </p>

            <div class="message27-warning">
                СООБЩЕНИЕ РАЗДЕЛЕНО НА ЧАСТИ
            </div>

            <p>Собери фразу, нажимая на блоки по порядку:</p>

            <div class="message27-parts">
                <button data-message27="d">вместе.</button>
                <button data-message27="b">впереди</button>
                <button data-message27="a">Самое интересное</button>
                <button data-message27="c">ещё</button>
            </div>

            <div class="message27-order">
                <span>СОБРАННОЕ СООБЩЕНИЕ:</span>
                <div id="message27-result">Пока пусто...</div>
            </div>

            <div class="message27-actions">
                <button id="message27-check">ПРОВЕРИТЬ</button>
                <button id="message27-reset">СБРОСИТЬ</button>
            </div>

            <div id="message27-status"></div>
        </div>
    `;
}

function updateMessage27() {
    const result = document.getElementById("message27-result");

    if (!result) return;

    const words = {
        a: "Самое интересное",
        b: "впереди",
        c: "ещё",
        d: "вместе."
    };

    result.textContent = message27Order.length
        ? message27Order.map(id => words[id]).join(" ")
        : "Пока пусто...";

    document.querySelectorAll("[data-message27]").forEach(button => {
        const selected = message27Order.includes(button.dataset.message27);

        button.disabled = selected;
        button.classList.toggle("message27-selected", selected);
    });
}

function updateFrequency28() {
    const value = document.getElementById("frequency28-value");
    const bar = document.getElementById("frequency28-bar");
    const status = document.getElementById("frequency28-status");

    if (!value || !bar || !status) return;

    value.textContent = (frequency28 / 10).toFixed(1);

    const distance = Math.abs(1013 - frequency28);
    const signal = Math.max(0, 100 - distance * 3);

    bar.style.width = signal + "%";

    if (frequency28 === 1013) {
        status.textContent = "СИГНАЛ НАЙДЕН! Последняя настройка завершена.";
        status.className = "frequency28-success";

        if (!status.dataset.completed) {
            status.dataset.completed = "true";
            completeDay(28);
        }
    } else if (distance <= 5) {
        status.textContent = "Сигнал совсем близко!";
        status.className = "frequency28-near";
    } else {
        status.textContent = "Сигнал не найден. Продолжай настройку.";
        status.className = "";
    }
}

function showDay29() {
    clues29 = [];

    screenContent.innerHTML = `
        <div class="chapter29">
            <div class="chapter29-label">ВАНЯ ТВ / 29 ДЕКАБРЯ</div>

            <h2>ПЕРЕД ФИНАЛОМ</h2>

            <p>
                Завтра состоится последний эфир.
                Но телевизор ещё не готов.
            </p>

            <p>Найди три вещи, необходимые для финальной передачи:</p>

            <div class="clues29">
                <button data-clue29="tape">
                    <strong>📼</strong>
                    <span>СТАРАЯ КАССЕТА</span>
                </button>

                <button data-clue29="antenna">
                    <strong>📡</strong>
                    <span>АНТЕННА</span>
                </button>

                <button data-clue29="letter">
                    <strong>✉</strong>
                    <span>КОНВЕРТ</span>
                </button>
            </div>

            <div class="clues29-progress">
                Найдено предметов: <span id="clues29-count">0</span>/3
            </div>

            <div id="clues29-status"></div>
        </div>
    `;
}

/* =====================================
   ГЛАВА 30 — БОЛЬШОЙ ФИНАЛ
===================================== */

function showDay30() {
    screenContent.innerHTML = `
        <div class="chapter30">

            <div class="chapter30-label">
                ВАНЯ ТВ / ПОСЛЕДНИЙ ЭФИР 2026
            </div>

            <div class="chapter30-stars">✦ ✧ ★ ✧ ✦</div>

            <h2>БОЛЬШОЙ ФИНАЛ</h2>

            <p class="chapter30-subtitle">
                Передача завершена. Спасибо, что был с нами!
            </p>

            <div class="chapter30-tv">
                <div class="chapter30-screen">
                    <span>ВАНЯ ТВ</span>
                    <strong>2026 → 2027</strong>
                    <small>С НОВЫМ ГОДОМ!</small>
                </div>
            </div>

            <div class="chapter30-letter">

                <div class="chapter30-letter-title">
                    ЛИЧНОЕ СООБЩЕНИЕ ОТ КОЛЬТИШКИ
                </div>

                <h3>Ваня, привет!</h3>

                <p>
                    Вот и подошёл к концу наш небольшой телевизионный
                    марафон. Надеюсь, тебе было интересно открывать
                    новые передачи, разгадывать загадки и находить
                    секреты на ВАНЯ ТВ.
                </p>

                <p>
                    Я хотел сделать для тебя не просто обычное
                    поздравление, а что-то необычное, что можно было
                    бы проходить день за днём. Поэтому и появился
                    этот маленький телевизор со своими каналами,
                    помехами и историями.
                </p>

                <p>
                    Спасибо тебе за общение, за наши разговоры,
                    шутки и совместные моменты. Я надеюсь, что впереди
                    нас ждёт ещё много интересных вечеров и воспоминаний.
                </p>

                <p>
                    Желаю тебе отличного настроения, удачи,
                    исполнения желаний и побольше приятных событий
                    в новом году!
                </p>

                <div class="chapter30-invite">
                    <h3>А ЕЩЁ — ПРИГЛАШЕНИЕ!</h3>

                    <p>
                        Приглашаю тебя на наш общий новогодний созвон
                        в Discord!
                    </p>

                    <div class="chapter30-date">
                        <strong>30 ИЛИ 31 ДЕКАБРЯ 2026</strong>
                        <strong>15:00 ПО МОСКОВСКОМУ ВРЕМЕНИ</strong>
                    </div>

                    <p>
                        Точный день мы ещё определим, поэтому пока
                        просто оставь это время свободным, если получится.
                    </p>

                    <p>
                        Буду очень рад, если ты присоединишься!
                        Надеюсь, мы все вместе соберёмся, пообщаемся,
                        повеселимся и хорошо проводим уходящий год.
                    </p>
                </div>

                <p class="chapter30-final">
                    С наступающим Новым годом, Ваня!
                </p>

                <p class="chapter30-sign">
                    Твой Кольтишка
                </p>

            </div>

            <div class="chapter30-end">
                <p>ВАНЯ ТВ — КОНЕЦ ПЕРЕДАЧИ</p>
                <button id="chapter30-finish">
                    ЗАВЕРШИТЬ ЭФИР
                </button>
            </div>

        </div>
    `;
}

/* =====================================
   ОБРАБОТЧИКИ ГЛАВ 27–30
===================================== */

screenContent.addEventListener("click", (event) => {

    // ГЛАВА 27 — выбор частей сообщения
    const messageButton = event.target.closest("[data-message27]");

    if (messageButton) {
        const id = messageButton.dataset.message27;

        if (!message27Order.includes(id)) {
            message27Order.push(id);
            updateMessage27();
        }
    }

    if (event.target.closest("#message27-reset")) {
        message27Order = [];
        updateMessage27();

        const status = document.getElementById("message27-status");
        if (status) status.textContent = "";
    }

    if (event.target.closest("#message27-check")) {
        const status = document.getElementById("message27-status");

        if (message27Order.length !== 4) {
            status.textContent = "Сначала собери все четыре части сообщения.";
            status.className = "chapter27-error";
        } else if (
            JSON.stringify(message27Order) ===
            JSON.stringify(["a", "b", "c", "d"])
        ) {
            status.textContent =
                "СООБЩЕНИЕ ВОССТАНОВЛЕНО! Самое интересное действительно впереди!";
            status.className = "chapter27-success";

            completeDay(27);
        } else {
            status.textContent =
                "Не получилось. Попробуй переставить части сообщения.";
            status.className = "chapter27-error";
        }
    }

    // ГЛАВА 28 — настройка частоты
    const frequencyButton = event.target.closest("[data-frequency28]");

    if (frequencyButton) {
        const change = Number(frequencyButton.dataset.frequency28);

        frequency28 = Math.max(
            970,
            Math.min(1030, frequency28 + change)
        );

        updateFrequency28();
    }

    // ГЛАВА 29 — поиск предметов
    const clueButton = event.target.closest("[data-clue29]");

    if (clueButton) {
        const clue = clueButton.dataset.clue29;

        if (!clues29.includes(clue)) {
            clues29.push(clue);
            clueButton.disabled = true;
            clueButton.classList.add("clue29-found");

            const count = document.getElementById("clues29-count");
            const status = document.getElementById("clues29-status");

            if (count) {
                count.textContent = clues29.length;
            }

            if (clues29.length === 3) {
                status.textContent =
                    "ВСЁ ГОТОВО! Телевизор подготовлен к последнему эфиру. До встречи завтра!";
                status.className = "chapter29-success";

                completeDay(29);
            } else if (status) {
                status.textContent = "Отлично! Продолжай искать.";
                status.className = "";
            }
        }
    }

    // ГЛАВА 30 — завершение финального эфира
    if (event.target.closest("#chapter30-finish")) {
        completeDay(30);
    }
});

// =====================================
// ЗАПУСК
// =====================================

turnOff();