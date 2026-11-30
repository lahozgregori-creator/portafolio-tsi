
"use strict";

/* =====================================================
   NUMERO SECRETO - PROYECTO TSI
   Rango fijo: 1 al 10
   Principiante: 3 intentos
   Experto: 2 intentos
   Leyenda: 1 intento
===================================================== */

// =====================================
// CONFIGURACION DE DIFICULTADES
// =====================================

const difficulties = {
    easy: {
        name: "PRINCIPIANTE",
        min: 1,
        max: 10,
        attempts: 3,
        time: 90,
        multiplier: 1
    },
    normal: {
        name: "EXPERTO",
        min: 1,
        max: 10,
        attempts: 2,
        time: 60,
        multiplier: 2
    },
    hard: {
        name: "LEYENDA",
        min: 1,
        max: 10,
        attempts: 1,
        time: 45,
        multiplier: 4
    }
};

// =====================================
// ELEMENTOS HTML
// =====================================

const gameElements = {
    difficultyCards: document.querySelectorAll(".difficulty-card"),
    secretDisplay: document.getElementById("secret-display"),
    gameMessage: document.getElementById("game-message"),
    timer: document.getElementById("game-timer"),
    timerProgress: document.getElementById("timer-progress"),
    timerBox: document.getElementById("timer-box"),
    attemptsLabel: document.getElementById("attempts-label"),
    attemptsDots: document.getElementById("attempt-dots"),
    guessInput: document.getElementById("guess-input"),
    submitGuess: document.getElementById("submit-guess"),
    keypad: document.getElementById("game-keypad"),
    hintButton: document.getElementById("hint-button"),
    startButton: document.getElementById("start-game"),
    restartButton: document.getElementById("restart-game"),
    currentDifficulty: document.getElementById("current-difficulty"),
    guessHistory: document.getElementById("guess-history"),
    historyCount: document.getElementById("history-count"),
    statsGames: document.getElementById("stat-games"),
    statsWins: document.getElementById("stat-wins"),
    statsAccuracy: document.getElementById("stat-accuracy"),
    statsRecord: document.getElementById("stat-record"),
    statsStreak: document.getElementById("stat-streak"),
    statsBestStreak: document.getElementById("stat-best-streak"),
    statsXP: document.getElementById("stat-xp"),
    playerRank: document.getElementById("player-rank"),
    playerLevel: document.getElementById("player-level-number"),
    xpProgress: document.getElementById("xp-progress"),
    xpCurrent: document.getElementById("xp-current"),
    xpNext: document.getElementById("xp-next"),
    matchHistory: document.getElementById("match-history-list"),
    resetStats: document.getElementById("reset-stats"),
    gameBoard: document.querySelector(".game-board")
};

// =====================================
// VERIFICAR ELEMENTOS
// =====================================

function verifyElements() {
    const required = [
        "secretDisplay",
        "gameMessage",
        "timer",
        "timerProgress",
        "timerBox",
        "attemptsLabel",
        "attemptsDots",
        "guessInput",
        "submitGuess",
        "keypad",
        "hintButton",
        "startButton",
        "restartButton",
        "currentDifficulty",
        "guessHistory",
        "historyCount",
        "matchHistory",
        "resetStats"
    ];

    const missing = required.filter(
        name => !gameElements[name]
    );

    if (missing.length) {
        console.error("Faltan elementos HTML:", missing);
        return false;
    }

    return true;
}

// =====================================
// ESTADO DEL JUEGO
// =====================================

let selectedDifficulty = "easy";
let secretNumber = null;

let attemptsLeft = 3;
let totalAttempts = 3;

let timeLeft = 0;
let totalTime = 0;

let timerInterval = null;
let horrorTimeout = null;

let gameActive = false;
let gameFinished = false;
let hintUsed = false;

let guesses = [];

// =====================================
// UTILIDADES
// =====================================

function randomNumber(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const remaining = seconds % 60;

    return (
        String(minutes).padStart(2, "0") +
        ":" +
        String(remaining).padStart(2, "0")
    );
}

function setMessage(message, type = "") {
    gameElements.gameMessage.textContent = message;
    gameElements.gameMessage.className = type;
}

// =====================================
// SISTEMA DE AUDIO
// =====================================

const audioSystem = {
    context: null,
    master: null,
    ambientGain: null,
    ambientOscillators: [],
    ambientFilter: null,
    ambientActive: false,
    enabled: true,
    lastCountdown: null
};

function initializeAudio() {
    if (audioSystem.context) {
        if (audioSystem.context.state === "suspended") {
            audioSystem.context.resume().catch(() => {});
        }

        return true;
    }

    const AudioContextClass =
        window.AudioContext || window.webkitAudioContext;

    if (!AudioContextClass) return false;

    try {
        audioSystem.context = new AudioContextClass();

        audioSystem.master =
            audioSystem.context.createGain();

        audioSystem.master.gain.value =
            audioSystem.enabled ? 0.55 : 0;

        audioSystem.master.connect(
            audioSystem.context.destination
        );

        return true;
    } catch (error) {
        console.error("Error de audio:", error);
        return false;
    }
}

function resumeAudio() {
    if (!audioSystem.enabled) return false;

    if (!initializeAudio()) return false;

    if (audioSystem.context.state === "suspended") {
        audioSystem.context.resume().catch(() => {});
    }

    return true;
}

function playTone(options = {}) {
    if (!resumeAudio()) return;

    const ctx = audioSystem.context;

    const {
        frequency = 440,
        endFrequency = frequency,
        duration = 0.3,
        type = "sine",
        volume = 0.2,
        delay = 0
    } = options;

    const oscillator = ctx.createOscillator();
    const gain = ctx.createGain();

    const start = ctx.currentTime + delay;
    const finish = start + duration;

    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, start);

    if (endFrequency !== frequency) {
        oscillator.frequency.exponentialRampToValueAtTime(
            Math.max(1, endFrequency),
            finish
        );
    }

    gain.gain.setValueAtTime(0.0001, start);

    gain.gain.exponentialRampToValueAtTime(
        Math.max(0.0002, volume),
        start + Math.min(0.04, duration / 3)
    );

    gain.gain.exponentialRampToValueAtTime(
        0.0001,
        finish
    );

    oscillator.connect(gain);
    gain.connect(audioSystem.master);

    oscillator.start(start);
    oscillator.stop(finish + 0.03);

    oscillator.onended = () => {
        oscillator.disconnect();
        gain.disconnect();
    };
}

function playNoise(duration = 0.7, volume = 0.2, frequency = 1500) {
    if (!resumeAudio()) return;

    const ctx = audioSystem.context;
    const size = Math.floor(ctx.sampleRate * duration);

    const buffer = ctx.createBuffer(1, size, ctx.sampleRate);
    const data = buffer.getChannelData(0);

    for (let i = 0; i < size; i++) {
        data[i] = Math.random() * 2 - 1;
    }

    const source = ctx.createBufferSource();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    source.buffer = buffer;

    filter.type = "lowpass";
    filter.frequency.value = frequency;

    const start = ctx.currentTime;

    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.linearRampToValueAtTime(volume, start + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

    source.connect(filter);
    filter.connect(gain);
    gain.connect(audioSystem.master);

    source.start(start);
    source.stop(start + duration + 0.02);

    source.onended = () => {
        source.disconnect();
        filter.disconnect();
        gain.disconnect();
    };
}

function startAmbientSound() {
    if (!audioSystem.enabled || audioSystem.ambientActive) return;
    if (!resumeAudio()) return;

    const ctx = audioSystem.context;

    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    filter.type = "lowpass";
    filter.frequency.value = 220;

    gain.gain.setValueAtTime(0.0001, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.055, ctx.currentTime + 2);

    const oscillator1 = ctx.createOscillator();
    const oscillator2 = ctx.createOscillator();

    oscillator1.type = "sine";
    oscillator1.frequency.value = 48;

    oscillator2.type = "triangle";
    oscillator2.frequency.value = 51;
    oscillator2.detune.value = -8;

    oscillator1.connect(filter);
    oscillator2.connect(filter);

    filter.connect(gain);
    gain.connect(audioSystem.master);

    oscillator1.start();
    oscillator2.start();

    audioSystem.ambientGain = gain;
    audioSystem.ambientFilter = filter;
    audioSystem.ambientOscillators = [oscillator1, oscillator2];
    audioSystem.ambientActive = true;
}

function stopAmbientSound() {
    if (!audioSystem.ambientActive || !audioSystem.context) return;

    const ctx = audioSystem.context;
    const gain = audioSystem.ambientGain;
    const filter = audioSystem.ambientFilter;
    const oscillators = [...audioSystem.ambientOscillators];

    if (gain) {
        gain.gain.cancelScheduledValues(ctx.currentTime);

        gain.gain.setTargetAtTime(
            0.0001,
            ctx.currentTime,
            0.15
        );
    }

    audioSystem.ambientActive = false;
    audioSystem.ambientGain = null;
    audioSystem.ambientFilter = null;
    audioSystem.ambientOscillators = [];

    setTimeout(() => {
        oscillators.forEach(oscillator => {
            try {
                oscillator.stop();
                oscillator.disconnect();
            } catch (error) {}
        });

        filter?.disconnect();
        gain?.disconnect();
    }, 700);
}

function playCountdownSound(seconds) {
    if (!audioSystem.enabled || seconds > 10 || seconds <= 0) return;
    if (audioSystem.lastCountdown === seconds) return;

    audioSystem.lastCountdown = seconds;

    playTone({
        frequency: seconds <= 5 ? 780 : 540,
        endFrequency: seconds <= 5 ? 610 : 420,
        duration: 0.12,
        volume: seconds <= 5 ? 0.17 : 0.09
    });

    if (seconds <= 5) {
        playTone({
            frequency: 95,
            endFrequency: 65,
            duration: 0.18,
            type: "triangle",
            volume: 0.11,
            delay: 0.08
        });
    }
}

function playVictorySound() {
    if (!audioSystem.enabled) return;

    stopAmbientSound();

    [523, 659, 784, 1046].forEach((frequency, index) => {
        playTone({
            frequency,
            duration: 0.32,
            volume: 0.19,
            delay: index * 0.13
        });
    });
}

function playHorrorSound() {
    if (!audioSystem.enabled) return;

    stopAmbientSound();

    playNoise(1.1, 0.32, 2400);

    playTone({
        frequency: 180,
        endFrequency: 38,
        duration: 1.1,
        type: "sawtooth",
        volume: 0.23
    });

    playTone({
        frequency: 75,
        endFrequency: 32,
        duration: 1.4,
        type: "triangle",
        volume: 0.27,
        delay: 0.08
    });
}

// =====================================
// CONTROL DE AUDIO
// =====================================

function createAudioControl() {
    if (document.getElementById("audio-control")) return;

    const style = document.createElement("style");
    style.id = "audio-control-style";

    style.textContent = `
        #audio-control {
            position: fixed;
            right: 22px;
            bottom: 22px;
            z-index: 99990;
            display: flex;
            align-items: center;
            gap: 9px;
            padding: 12px 17px;
            border: 1px solid rgba(120,150,255,.35);
            border-radius: 30px;
            background: rgba(12,16,30,.94);
            color: #fff;
            font-size: 12px;
            font-weight: bold;
            cursor: pointer;
        }

        #audio-control.muted {
            opacity: .7;
        }

        @media(max-width:600px) {
            #audio-control {
                right: 12px;
                bottom: 12px;
                padding: 10px 13px;
            }
        }
    `;

    document.head.appendChild(style);

    const button = document.createElement("button");

    button.id = "audio-control";
    button.type = "button";

    button.innerHTML = `
        <span class="audio-icon">🔊</span>
        <span class="audio-label">SONIDO ACTIVADO</span>
    `;

    button.addEventListener("click", toggleAudio);

    document.body.appendChild(button);
}

function toggleAudio() {
    audioSystem.enabled = !audioSystem.enabled;

    const button = document.getElementById("audio-control");
    if (!button) return;

    const icon = button.querySelector(".audio-icon");
    const label = button.querySelector(".audio-label");

    if (audioSystem.enabled) {
        button.classList.remove("muted");

        icon.textContent = "🔊";
        label.textContent = "SONIDO ACTIVADO";

        initializeAudio();

        audioSystem.master.gain.setTargetAtTime(
            0.55,
            audioSystem.context.currentTime,
            0.08
        );

        if (gameActive) startAmbientSound();

        playTone({ frequency: 620, duration: 0.12, volume: 0.1 });

    } else {
        button.classList.add("muted");

        icon.textContent = "🔇";
        label.textContent = "SONIDO DESACTIVADO";

        if (audioSystem.master && audioSystem.context) {
            audioSystem.master.gain.setTargetAtTime(
                0,
                audioSystem.context.currentTime,
                0.06
            );
        }

        stopAmbientSound();
    }
}

// =====================================
// SISTEMA VISUAL DE TERROR
// =====================================

function createHorrorSystem() {
    if (document.getElementById("horror-style")) return;

    const style = document.createElement("style");
    style.id = "horror-style";

    style.textContent = `
        #horror-overlay {
            position: fixed;
            inset: 0;
            z-index: 99999;
            display: flex;
            align-items: center;
            justify-content: center;
            flex-direction: column;
            padding: 20px;
            background: #000;
            opacity: 0;
            visibility: hidden;
            transition: opacity .25s ease, visibility .25s ease;
            font-family: Arial, sans-serif;
        }

        #horror-overlay.active {
            opacity: 1;
            visibility: visible;
            animation: horrorShake .45s ease-out;
        }

        .horror-creature {
            width: min(300px,75vw);
            height: min(350px,48vh);
            min-height: 220px;
            display: flex;
            align-items: center;
            justify-content: center;
            transform: scale(.1);
            opacity: 0;
        }

        #horror-overlay.active .horror-creature {
            animation: horrorAppear .65s forwards;
        }

        .horror-head {
            position: relative;
            width: 72%;
            height: 88%;
            border-radius: 48%;
            background: radial-gradient(#252020,#080808 65%,#000);
            clip-path: polygon(12% 0,88% 0,100% 65%,75% 100%,50% 87%,25% 100%,0 65%);
        }

        .horror-eye {
            position: absolute;
            top: 36%;
            width: 24%;
            height: 9%;
            background: #ff1010;
            border-radius: 50%;
            box-shadow: 0 0 20px red,0 0 45px red;
            animation: horrorEyes .8s infinite alternate;
        }

        .horror-eye.left { left: 17%; }
        .horror-eye.right { right: 17%; }

        .horror-mouth {
            position: absolute;
            left: 32%;
            top: 61%;
            width: 36%;
            height: 18%;
            border-radius: 10% 10% 50% 50%;
            background: #000;
        }

        .horror-title {
            color: #f1eeee;
            font-size: clamp(27px,6vw,48px);
            font-weight: 900;
            letter-spacing: 5px;
            text-shadow: 0 0 15px #a00000;
            opacity: 0;
        }

        #horror-overlay.active .horror-title {
            animation: horrorText .6s ease .5s forwards;
        }

        .horror-message {
            color: #aaa;
            font-size: 12px;
            letter-spacing: 3px;
            opacity: 0;
        }

        #horror-overlay.active .horror-message {
            animation: horrorText .6s ease .9s forwards;
        }

        .horror-retry {
            margin-top: 25px;
            padding: 15px 25px;
            border: 1px solid #8e1717;
            border-radius: 5px;
            background: #210606;
            color: white;
            font-weight: bold;
            cursor: pointer;
            opacity: 0;
        }

        #horror-overlay.active .horror-retry {
            animation: horrorText .5s ease 1.5s forwards;
        }

        .horror-retry:hover {
            background: #8e1010;
        }

        @keyframes horrorAppear {
            0% { transform: scale(.1) translateY(60px); opacity: 0; }
            55% { transform: scale(1.18); opacity: 1; }
            75% { transform: scale(.95); }
            100% { transform: scale(1); opacity: 1; }
        }

        @keyframes horrorEyes {
            from { opacity: .65; }
            to { opacity: 1; }
        }

        @keyframes horrorText {
            from { opacity: 0; transform: translateY(12px); }
            to { opacity: 1; transform: translateY(0); }
        }

        @keyframes horrorShake {
            0%,100% { transform: translate(0); }
            20% { transform: translate(-7px,4px); }
            40% { transform: translate(7px,-4px); }
            60% { transform: translate(-5px,-2px); }
            80% { transform: translate(5px,3px); }
        }
    `;

    document.head.appendChild(style);

    const overlay = document.createElement("div");

    overlay.id = "horror-overlay";
    overlay.setAttribute("aria-hidden", "true");

    overlay.innerHTML = `
        <div class="horror-creature">
            <div class="horror-head">
                <span class="horror-eye left"></span>
                <span class="horror-eye right"></span>
                <span class="horror-mouth"></span>
            </div>
        </div>

        <h2 class="horror-title">TE ENCONTRÓ</h2>
        <p class="horror-message">NO DEBISTE FALLAR...</p>

        <button class="horror-retry" type="button">
            VOLVER A INTENTAR
        </button>
    `;

    document.body.appendChild(overlay);

    overlay.querySelector(".horror-retry")
        .addEventListener("click", () => {
            hideHorrorJumpscare();
            restartGame();
        });
}

function showHorrorJumpscare() {
    createHorrorSystem();

    const overlay = document.getElementById("horror-overlay");
    if (!overlay) return;

    overlay.classList.remove("active");
    void overlay.offsetWidth;

    overlay.setAttribute("aria-hidden", "false");
    overlay.classList.add("active");

    playHorrorSound();
}

function hideHorrorJumpscare() {
    const overlay = document.getElementById("horror-overlay");
    if (!overlay) return;

    overlay.classList.remove("active");
    overlay.setAttribute("aria-hidden", "true");
}

// =====================================
// ESTADISTICAS
// =====================================

const STORAGE_KEY = "tsi_numero_secreto_v1";

function createDefaultStats() {
    return {
        games: 0,
        wins: 0,
        losses: 0,
        record: 0,
        streak: 0,
        bestStreak: 0,
        xp: 0,
        history: []
    };
}

function loadStats() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);

        if (!saved) return createDefaultStats();

        const parsed = JSON.parse(saved);

        if (!parsed || typeof parsed !== "object") {
            return createDefaultStats();
        }

        const defaults = createDefaultStats();

        return {
            ...defaults,
            ...parsed,
            history: Array.isArray(parsed.history)
                ? parsed.history.slice(0, 10)
                : []
        };

    } catch (error) {
        console.error("Error cargando estadísticas:", error);
        return createDefaultStats();
    }
}

let playerStats = loadStats();

function saveStats() {
    try {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(playerStats)
        );
    } catch (error) {
        console.error("Error guardando estadísticas:", error);
    }
}

// =====================================
// MOSTRAR TEMPORIZADOR
// =====================================

function updateTimerDisplay() {
    gameElements.timer.textContent = formatTime(timeLeft);

    const percentage = totalTime > 0
        ? (timeLeft / totalTime) * 100
        : 0;

    gameElements.timerProgress.style.width =
        Math.max(0, percentage) + "%";

    const warning = timeLeft <= 10;

    gameElements.timerProgress.classList.toggle(
        "warning",
        warning
    );

    gameElements.timerBox.classList.toggle(
        "warning",
        warning
    );
}

// =====================================
// MOSTRAR OPORTUNIDADES
// =====================================

function renderAttempts() {
    gameElements.attemptsLabel.textContent =
        attemptsLeft + " / " + totalAttempts;

    gameElements.attemptsDots.innerHTML = "";

    for (let i = 0; i < totalAttempts; i++) {
        const dot = document.createElement("span");

        dot.className = "attempt-dot";

        if (i >= attemptsLeft) {
            dot.classList.add("used");
        }

        gameElements.attemptsDots.appendChild(dot);
    }
}

// =====================================
// ACTUALIZAR TEXTOS DE LAS TARJETAS
// =====================================

function updateDifficultyCardLabels() {
    gameElements.difficultyCards.forEach(card => {
        const level = card.dataset.difficulty;
        const config = difficulties[level];

        if (!config) return;

        card.dataset.range = "1-10";
        card.dataset.attempts = String(config.attempts);

        // Eliminar los textos antiguos de rangos,
        // segundos y oportunidades de las tarjetas.
        const elements = Array.from(card.querySelectorAll("*"));

        elements.forEach(element => {
            if (element.children.length > 0) return;

            const text = element.textContent.trim();

            const oldRange =
                /1\s*[-–a]\s*(20|100|500)/i.test(text) ||
                /del\s+1\s+al\s+(20|100|500)/i.test(text);

            const oldTime =
                /\d+\s*(segundos?|segs?\.?|seconds?|secs?\.?)/i.test(text);

            const oldAttempts =
                /\d+\s*(oportunidades?|intentos?)/i.test(text);

            if (oldRange || oldTime || oldAttempts) {
                element.remove();
            }
        });

        // Ocultar cualquier etiqueta antigua del rango.
        const rangeLabel = card.querySelector(
            ".difficulty-range, [data-role='range']"
        );

        if (rangeLabel) {
            rangeLabel.textContent = "";
            rangeLabel.hidden = true;
        }

        // Mostrar únicamente los intentos correspondientes.
        let attemptsLabel = card.querySelector(
            ".difficulty-attempts, [data-role='attempts']"
        );

        if (!attemptsLabel) {
            attemptsLabel = document.createElement("span");
            attemptsLabel.className = "difficulty-attempts";
            card.appendChild(attemptsLabel);
        }

        attemptsLabel.hidden = false;

        attemptsLabel.textContent =
            config.attempts +
            (config.attempts === 1 ? " intento" : " intentos");
    });
}

// =====================================
// SELECCIONAR DIFICULTAD
// =====================================

function selectDifficulty(level) {
    if (!difficulties[level]) return;

    if (gameActive) {
        setMessage(
            "Termina la partida actual antes de cambiar de dificultad.",
            "hint"
        );

        return;
    }

    selectedDifficulty = level;

    const config = difficulties[level];

    gameElements.difficultyCards.forEach(card => {
        card.classList.toggle(
            "selected",
            card.dataset.difficulty === level
        );
    });

    gameElements.currentDifficulty.textContent =
        config.name;

    gameElements.guessInput.min = "1";
    gameElements.guessInput.max = "10";
    gameElements.guessInput.step = "1";
    gameElements.guessInput.placeholder = "1 - 10";

    attemptsLeft = config.attempts;
    totalAttempts = config.attempts;

    totalTime = config.time;
    timeLeft = config.time;

    renderAttempts();
    updateTimerDisplay();

    setMessage(
        config.name +
        ": adivina un número del 1 al 10. Tienes " +
        config.attempts +
        (config.attempts === 1
            ? " oportunidad."
            : " oportunidades.")
    );
}

// =====================================
// INICIAR PARTIDA
// =====================================

function startGame() {
    hideHorrorJumpscare();

    clearTimeout(horrorTimeout);
    clearInterval(timerInterval);

    resumeAudio();
    stopAmbientSound();

    audioSystem.lastCountdown = null;

    const config = difficulties[selectedDifficulty];

    secretNumber = randomNumber(1, 10);

    attemptsLeft = config.attempts;
    totalAttempts = config.attempts;

    totalTime = config.time;
    timeLeft = config.time;

    guesses = [];
    hintUsed = false;

    gameActive = true;
    gameFinished = false;

    gameElements.secretDisplay.textContent = "?";
    gameElements.secretDisplay.classList.remove("reveal");

    gameElements.guessInput.value = "";
    gameElements.guessInput.disabled = false;

    gameElements.submitGuess.disabled = false;
    gameElements.hintButton.disabled = false;

    gameElements.startButton.hidden = true;
    gameElements.restartButton.hidden = false;

    gameElements.secretDisplay.style.borderColor = "";
    gameElements.secretDisplay.style.color = "";

    gameElements.gameBoard?.classList.remove("victory");

    gameElements.guessHistory.innerHTML = `
        <p class="empty-history">
            Tus intentos aparecerán aquí.
        </p>
    `;

    gameElements.historyCount.textContent = "0 intentos";

    gameElements.difficultyCards.forEach(card => {
        card.disabled = true;
    });

    document.querySelectorAll("#game-keypad button")
        .forEach(button => {
            button.disabled = false;
        });

    setMessage(
        "¡Desafío iniciado! Adivina el número del 1 al 10. Tienes " +
        attemptsLeft +
        (attemptsLeft === 1 ? " oportunidad." : " oportunidades.")
    );

    renderAttempts();
    updateTimerDisplay();

    startAmbientSound();

    timerInterval = setInterval(countdown, 1000);

    gameElements.guessInput.focus();
}

// =====================================
// TEMPORIZADOR
// =====================================

function countdown() {
    if (!gameActive) return;

    timeLeft--;

    updateTimerDisplay();

    if (timeLeft <= 10 && timeLeft > 0) {
        playCountdownSound(timeLeft);
    }

    if (timeLeft <= 0) {
        timeLeft = 0;
        updateTimerDisplay();

        finishGame(false, "¡Tiempo agotado!");
    }
}

// =====================================
// VALIDAR NUMERO
// =====================================

function validateGuess() {
    if (!gameActive) return;

    const rawValue = gameElements.guessInput.value.trim();

    if (rawValue === "") {
        setMessage(
            "Debes introducir un número para continuar.",
            "error"
        );

        return;
    }

    const guess = Number(rawValue);

    if (
        !Number.isInteger(guess) ||
        guess < 1 ||
        guess > 10
    ) {
        setMessage(
            "Introduce un número entero entre 1 y 10.",
            "error"
        );

        shakeBoard();
        return;
    }

    if (guesses.some(item => item.number === guess)) {
        setMessage(
            "Ya intentaste ese número. Prueba con otro.",
            "hint"
        );

        return;
    }

    checkGuess(guess);
}

// =====================================
// COMPROBAR INTENTO
// =====================================

function checkGuess(guess) {
    if (!gameActive) return;

    attemptsLeft--;

    const difference = Math.abs(secretNumber - guess);

    let resultText;
    let resultClass = "wrong";

    if (guess === secretNumber) {
        resultText = "¡CORRECTO!";
        resultClass = "correct";

    } else if (guess < secretNumber) {
        resultText = "Demasiado bajo";

    } else {
        resultText = "Demasiado alto";
    }

    guesses.push({
        number: guess,
        result: resultText
    });

    renderAttempts();
    renderGuessHistory();

    gameElements.guessInput.value = "";

    if (guess === secretNumber) {
        finishGame(true);
        return;
    }

    if (attemptsLeft <= 0) {
        finishGame(false, "Te quedaste sin oportunidades.");
        return;
    }

    if (difference <= 3) {
        setMessage(
            "¡Estás muy cerca! Sigue concentrado.",
            "success"
        );

    } else if (difference <= 5) {
        setMessage(
            "Vas por buen camino. Ajusta tu estrategia.",
            "hint"
        );

    } else if (guess < secretNumber) {
        setMessage(
            "El número secreto es MAYOR que " + guess + ".",
            "error"
        );

    } else {
        setMessage(
            "El número secreto es MENOR que " + guess + ".",
            "error"
        );
    }

    shakeBoard();
    gameElements.guessInput.focus();
}

// =====================================
// HISTORIAL DE INTENTOS
// =====================================

function renderGuessHistory() {
    gameElements.guessHistory.innerHTML = "";

    gameElements.historyCount.textContent =
        guesses.length +
        (guesses.length === 1 ? " intento" : " intentos");

    guesses.forEach(item => {
        const entry = document.createElement("div");

        entry.className =
            "history-item " +
            (item.result === "¡CORRECTO!" ? "correct" : "wrong");

        const number = document.createElement("strong");
        number.textContent = item.number;

        const result = document.createElement("small");
        result.textContent = item.result;

        entry.append(number, result);

        gameElements.guessHistory.appendChild(entry);
    });
}

// =====================================
// SISTEMA DE PISTAS
// =====================================

function useHint() {
    if (!gameActive || hintUsed) return;

    hintUsed = true;
    gameElements.hintButton.disabled = true;

    const parity =
        secretNumber % 2 === 0 ? "PAR" : "IMPAR";

    setMessage(
        "PISTA: El número secreto es " +
        parity +
        ". Recuerda que está entre 1 y 10. Usar pistas reduce tu puntuación.",
        "hint"
    );
}

// =====================================
// CALCULAR PUNTUACION
// =====================================

function calculateScore() {
    const config = difficulties[selectedDifficulty];

    const attemptBonus = attemptsLeft * 100;
    const timeBonus = timeLeft * 10;
    const difficultyBonus = config.multiplier * 250;
    const hintPenalty = hintUsed ? 150 : 0;

    return Math.max(
        100,
        500 + attemptBonus + timeBonus +
        difficultyBonus - hintPenalty
    );
}

// =====================================
// FINALIZAR PARTIDA
// =====================================

function finishGame(won, reason = "") {
    if (gameFinished) return;

    clearInterval(timerInterval);

    gameActive = false;
    gameFinished = true;

    stopAmbientSound();

    gameElements.secretDisplay.textContent = secretNumber;
    gameElements.secretDisplay.classList.add("reveal");

    gameElements.guessInput.disabled = true;
    gameElements.submitGuess.disabled = true;
    gameElements.hintButton.disabled = true;

    document.querySelectorAll("#game-keypad button")
        .forEach(button => {
            button.disabled = true;
        });

    gameElements.difficultyCards.forEach(card => {
        card.disabled = false;
    });

    const score = won ? calculateScore() : 0;
    const earnedXP = won ? Math.round(score / 10) : 10;

    playerStats.games++;

    if (won) {
        playerStats.wins++;
        playerStats.streak++;

        playerStats.bestStreak = Math.max(
            playerStats.bestStreak,
            playerStats.streak
        );

        playerStats.record = Math.max(
            playerStats.record,
            score
        );

        playerStats.xp += earnedXP;

        setMessage(
            "¡VICTORIA! Descifraste el número secreto. +" +
            score +
            " puntos y +" +
            earnedXP +
            " XP.",
            "success"
        );

        gameElements.secretDisplay.style.borderColor =
            "rgba(74,222,128,.6)";

        gameElements.secretDisplay.style.color = "#4ade80";

        playVictorySound();
        celebrateVictory();

        gameElements.gameBoard?.classList.add("victory");

    } else {
        playerStats.losses++;
        playerStats.streak = 0;

        gameElements.secretDisplay.style.borderColor =
            "rgba(248,113,113,.5)";

        gameElements.secretDisplay.style.color = "#f87171";

        setMessage(
            reason +
            " El número secreto era " +
            secretNumber +
            ".",
            "error"
        );

        horrorTimeout = setTimeout(() => {
            showHorrorJumpscare();
        }, 650);
    }

    playerStats.history.unshift({
        difficulty: difficulties[selectedDifficulty].name,
        result: won ? "VICTORIA" : "DERROTA",
        score,
        date: new Date().toLocaleDateString("es-DO"),
        attempts: guesses.length
    });

    playerStats.history = playerStats.history.slice(0, 10);

    saveStats();
    renderStats();
    renderMatchHistory();

    gameElements.startButton.hidden = true;
    gameElements.restartButton.hidden = false;
}

// =====================================
// CELEBRACION DE VICTORIA
// =====================================

function celebrateVictory() {
    const container = document.querySelector(".game-board");
    if (!container) return;

    const colors = [
        "#3986ff",
        "#69a5ff",
        "#4ade80",
        "#a78bfa",
        "#facc15"
    ];

    for (let i = 0; i < 32; i++) {
        const particle = document.createElement("span");

        particle.className = "confetti";

        particle.style.left = randomNumber(0, 100) + "%";

        particle.style.background =
            colors[randomNumber(0, colors.length - 1)];

        particle.style.setProperty(
            "--fall",
            randomNumber(60, 180) + "px"
        );

        particle.style.setProperty(
            "--duration",
            (Math.random() * 1.5 + 1) + "s"
        );

        container.appendChild(particle);

        setTimeout(() => particle.remove(), 3000);
    }
}

// =====================================
// ANIMACION DE ERROR
// =====================================

function shakeBoard() {
    const board = document.querySelector(".game-board");
    if (!board) return;

    board.classList.remove("shake");

    void board.offsetWidth;

    board.classList.add("shake");
}

// =====================================
// NUEVA PARTIDA
// =====================================

function restartGame() {
    hideHorrorJumpscare();

    clearTimeout(horrorTimeout);

    gameElements.secretDisplay.style.borderColor = "";
    gameElements.secretDisplay.style.color = "";

    gameElements.gameBoard?.classList.remove("victory");

    startGame();
}

// =====================================
// MOSTRAR ESTADISTICAS
// =====================================

function renderStats() {
    const accuracy = playerStats.games > 0
        ? Math.round(
            (playerStats.wins / playerStats.games) * 100
        )
        : 0;

    gameElements.statsGames.textContent = playerStats.games;
    gameElements.statsWins.textContent = playerStats.wins;
    gameElements.statsAccuracy.textContent = accuracy + "%";

    gameElements.statsRecord.textContent =
        playerStats.record.toLocaleString("es-DO");

    gameElements.statsStreak.textContent = playerStats.streak;
    gameElements.statsBestStreak.textContent = playerStats.bestStreak;

    gameElements.statsXP.textContent = playerStats.xp + " XP";

    renderPlayerLevel();
}

// =====================================
// SISTEMA DE NIVELES
// =====================================

function renderPlayerLevel() {
    const level = Math.floor(playerStats.xp / 100) + 1;
    const xpInLevel = playerStats.xp % 100;

    let rank = "Principiante";

    if (level >= 3) rank = "Aprendiz";
    if (level >= 5) rank = "Estratega";
    if (level >= 8) rank = "Experto";
    if (level >= 12) rank = "Maestro";
    if (level >= 20) rank = "Leyenda";

    gameElements.playerLevel.textContent = level;
    gameElements.playerRank.textContent = rank;

    gameElements.xpProgress.style.width = xpInLevel + "%";

    gameElements.xpCurrent.textContent =
        playerStats.xp + " XP";

    gameElements.xpNext.textContent =
        (100 - xpInLevel) + " XP para el siguiente nivel";
}

// =====================================
// HISTORIAL DE PARTIDAS
// =====================================

function renderMatchHistory() {
    gameElements.matchHistory.innerHTML = "";

    if (playerStats.history.length === 0) {
        gameElements.matchHistory.innerHTML = `
            <p class="empty-history">
                Todavía no tienes partidas registradas.
            </p>
        `;

        return;
    }

    playerStats.history.forEach(match => {
        const item = document.createElement("div");
        item.className = "match-item";

        const information = document.createElement("div");

        const title = document.createElement("strong");
        title.textContent = match.difficulty;

        const details = document.createElement("small");

        details.textContent =
            match.date +
            " · " +
            match.attempts +
            " intentos";

        information.append(title, details);

        const result = document.createElement("span");

        result.className =
            "match-result " +
            (match.result === "VICTORIA" ? "win" : "loss");

        result.textContent = match.result;

        const points = document.createElement("span");
        points.className = "match-points";
        points.textContent = "+" + match.score + " pts";

        item.append(information, result, points);

        gameElements.matchHistory.appendChild(item);
    });
}

// =====================================
// REINICIAR ESTADISTICAS
// =====================================

function resetStatistics() {
    if (gameActive) {
        setMessage(
            "Termina la partida antes de reiniciar las estadísticas.",
            "hint"
        );

        return;
    }

    const confirmation = window.confirm(
        "¿Estás seguro de que quieres borrar todos tus récords, puntos, niveles e historial?"
    );

    if (!confirmation) return;

    playerStats = createDefaultStats();

    saveStats();
    renderStats();
    renderMatchHistory();

    setMessage(
        "Tus estadísticas se han reiniciado. ¡Comienza una nueva aventura!"
    );
}

// =====================================
// TECLADO NUMERICO
// =====================================

function handleKeypad(event) {
    const button = event.target.closest("button");

    if (!button || !gameActive || button.disabled) return;

    if (button.dataset.key !== undefined) {
        const currentValue = gameElements.guessInput.value;
        const newValue = currentValue + button.dataset.key;

        if (newValue.length > 2) return;
        if (Number(newValue) > 10) return;

        gameElements.guessInput.value = newValue;
        gameElements.guessInput.focus();

        return;
    }

    if (button.dataset.action === "clear") {
        gameElements.guessInput.value = "";
    }

    if (button.dataset.action === "delete") {
        gameElements.guessInput.value =
            gameElements.guessInput.value.slice(0, -1);
    }
}

// =====================================
// EVENTOS DE DIFICULTAD
// =====================================

gameElements.difficultyCards.forEach(card => {
    card.addEventListener("click", () => {
        selectDifficulty(card.dataset.difficulty);
    });
});

// =====================================
// EVENTOS PRINCIPALES
// =====================================

gameElements.startButton.addEventListener("click", startGame);

gameElements.restartButton.addEventListener("click", restartGame);

gameElements.submitGuess.addEventListener("click", validateGuess);

gameElements.hintButton.addEventListener("click", useHint);

gameElements.keypad.addEventListener("click", handleKeypad);

gameElements.resetStats.addEventListener("click", resetStatistics);

// =====================================
// TECLA ENTER
// =====================================

gameElements.guessInput.addEventListener("keydown", event => {
    if (event.key === "Enter") {
        validateGuess();
    }
});

// =====================================
// VALIDACION DEL CAMPO
// =====================================

gameElements.guessInput.addEventListener("input", () => {
    const value = gameElements.guessInput.value;

    if (value.length > 2) {
        gameElements.guessInput.value = value.slice(0, 2);
    }

    if (Number(value) > 10) {
        gameElements.guessInput.value = "10";
    }
});

// =====================================
// INICIALIZAR JUEGO
// =====================================

function initializeGame() {
    if (!verifyElements()) return;

    updateDifficultyCardLabels();

    selectDifficulty("easy");

    renderStats();
    renderMatchHistory();

    createAudioControl();
    createHorrorSystem();

    gameElements.startButton.hidden = false;
    gameElements.restartButton.hidden = true;

    gameElements.hintButton.disabled = true;
    gameElements.guessInput.disabled = true;
    gameElements.submitGuess.disabled = true;

    document.querySelectorAll("#game-keypad button")
        .forEach(button => {
            button.disabled = true;
        });

    gameActive = false;
    gameFinished = false;
}

// =====================================
// EJECUTAR
// =====================================

initializeGame();
