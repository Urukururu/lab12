$(function () {
    const WORD_DECKS = {
        A1: [
            { word: "sun", translations: ["сонце"], image: "./pic/words/sun.svg" },
            { word: "apple", translations: ["яблуко"], image: "./pic/words/apple.svg" },
            { word: "house", translations: ["будинок", "дім"], image: "./pic/words/house.svg" },
            { word: "cat", translations: ["кіт", "кішка"], image: "./pic/words/cat.svg" },
            { word: "book", translations: ["книга", "книжка"], image: "./pic/words/book.svg" },
            { word: "car", translations: ["машина", "авто", "автомобіль"], image: "./pic/words/car.svg" },
            { word: "tree", translations: ["дерево"], image: "./pic/words/tree.svg" },
            { word: "water", translations: ["вода"], image: "./pic/words/water.svg" },
            { word: "moon", translations: ["місяць"], image: "./pic/words/moon.svg" },
            { word: "star", translations: ["зірка", "зоря"], image: "./pic/words/star.svg" }
        ],
        A2: [
            { word: "umbrella", translations: ["парасоля", "парасолька"], image: "./pic/words/umbrella.svg" },
            { word: "coffee", translations: ["кава"], image: "./pic/words/coffee.svg" },
            { word: "clock", translations: ["годинник"], image: "./pic/words/clock.svg" },
            { word: "bicycle", translations: ["велосипед"], image: "./pic/words/bicycle.svg" },
            { word: "camera", translations: ["фотоапарат", "камера"], image: "./pic/words/camera.svg" },
            { word: "key", translations: ["ключ"], image: "./pic/words/key.svg" },
            { word: "train", translations: ["поїзд", "потяг"], image: "./pic/words/train.svg" },
            { word: "island", translations: ["острів"], image: "./pic/words/island.svg" },
            { word: "bridge", translations: ["міст"], image: "./pic/words/bridge.svg" },
            { word: "cloud", translations: ["хмара"], image: "./pic/words/cloud.svg" }
        ],
        B1: [
            { word: "compass", translations: ["компас"], image: "./pic/words/compass.svg" },
            { word: "lighthouse", translations: ["маяк"], image: "./pic/words/lighthouse.svg" },
            { word: "telescope", translations: ["телескоп"], image: "./pic/words/telescope.svg" },
            { word: "suitcase", translations: ["валіза", "чемодан"], image: "./pic/words/suitcase.svg" },
            { word: "mountain", translations: ["гора"], image: "./pic/words/mountain.svg" },
            { word: "feather", translations: ["перо", "пір'їна", "пір'я"], image: "./pic/words/feather.svg" },
            { word: "anchor", translations: ["якір"], image: "./pic/words/anchor.svg" },
            { word: "envelope", translations: ["конверт"], image: "./pic/words/envelope.svg" },
            { word: "candle", translations: ["свічка"], image: "./pic/words/candle.svg" },
            { word: "rainbow", translations: ["веселка", "райдуга"], image: "./pic/words/rainbow.svg" }
        ],
        B2: [
            { word: "hourglass", translations: ["пісочний годинник"], image: "./pic/words/hourglass.svg" },
            { word: "microscope", translations: ["мікроскоп"], image: "./pic/words/microscope.svg" },
            { word: "volcano", translations: ["вулкан"], image: "./pic/words/volcano.svg" },
            { word: "parachute", translations: ["парашут"], image: "./pic/words/parachute.svg" },
            { word: "windmill", translations: ["вітряк", "млин"], image: "./pic/words/windmill.svg" },
            { word: "crystal", translations: ["кристал"], image: "./pic/words/crystal.svg" },
            { word: "lantern", translations: ["ліхтар"], image: "./pic/words/lantern.svg" },
            { word: "pyramid", translations: ["піраміда"], image: "./pic/words/pyramid.svg" },
            { word: "submarine", translations: ["підводний човен", "субмарина"], image: "./pic/words/submarine.svg" },
            { word: "waterfall", translations: ["водоспад"], image: "./pic/words/waterfall.svg" }
        ],
        C1: [
            { word: "labyrinth", translations: ["лабіринт"], image: "./pic/words/labyrinth.svg" },
            { word: "pendulum", translations: ["маятник"], image: "./pic/words/pendulum.svg" },
            { word: "constellation", translations: ["сузір'я"], image: "./pic/words/constellation.svg" },
            { word: "eclipse", translations: ["затемнення"], image: "./pic/words/eclipse.svg" },
            { word: "silhouette", translations: ["силует"], image: "./pic/words/silhouette.svg" },
            { word: "prism", translations: ["призма"], image: "./pic/words/prism.svg" },
            { word: "aurora", translations: ["полярне сяйво", "північне сяйво", "аврора"], image: "./pic/words/aurora.svg" },
            { word: "archipelago", translations: ["архіпелаг"], image: "./pic/words/archipelago.svg" },
            { word: "monolith", translations: ["моноліт"], image: "./pic/words/monolith.svg" },
            { word: "kaleidoscope", translations: ["калейдоскоп"], image: "./pic/words/kaleidoscope.svg" }
        ]
    };

    const LEVELS = ["A1", "A2", "B1", "B2", "C1"];
    const AUTO_MODE = "AUTO";
    const AUTO_TOTAL_QUESTIONS = 10;
    const LEVEL_TITLES = {
        A1: "Початковий (Beginner)",
        A2: "Елементарний (Elementary)",
        B1: "Середній (Intermediate)",
        B2: "Вище середнього (Upper-Intermediate)",
        C1: "Просунутий (Advanced)"
    };

    let currentLevel = AUTO_MODE;
    let isAutoMode = true;
    let adaptiveLevelIdx = 2; // Start auto-detection at B1
    let levelHistory = [];
    let usedWords = new Set();
    let detectedLevel = "A1";
    let deck = [];
    let currentIndex = 0;
    let correctCount = 0;
    let wrongCount = 0;
    let autoAdvanceTimer = null;

    const $wordCard = $("#wordCard");
    const $wordText = $("#wordText");
    const $cardHint = $("#cardHint");
    const $cardLevelBadge = $("#cardLevelBadge");
    const $cardFeedback = $("#cardFeedback");
    const $stepCounter = $("#stepCounter");
    const $prevBtn = $("#prevBtn");
    const $nextBtn = $("#nextBtn");
    const $input = $("#translationInput");
    const $validationMsg = $("#validationMsg");
    const $correctCount = $("#correctCount");
    const $wrongCount = $("#wrongCount");
    const $resultModal = $("#resultModal");
    const $modalPracticeBtn = $("#modalPracticeBtn");

    function createCardItem(item, level) {
        return {
            ...item,
            level,
            answered: false,
            isCorrect: null,
            userAnswer: ""
        };
    }

    function shuffleArray(items, level) {
        const copy = items.map(item => createCardItem(item, level));
        for (let i = copy.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [copy[i], copy[j]] = [copy[j], copy[i]];
        }
        return copy;
    }

    function pickNextAutoCard() {
        const level = LEVELS[adaptiveLevelIdx];
        const available = WORD_DECKS[level].filter(item => !usedWords.has(item.word));
        const pool = available.length > 0 ? available : WORD_DECKS[level];
        const chosen = pool[Math.floor(Math.random() * pool.length)];
        usedWords.add(chosen.word);
        return createCardItem(chosen, level);
    }

    function getTotalQuestions() {
        return isAutoMode ? AUTO_TOTAL_QUESTIONS : deck.length;
    }

    function clearAutoAdvance() {
        if (autoAdvanceTimer) {
            clearTimeout(autoAdvanceTimer);
            autoAdvanceTimer = null;
        }
    }

    function startLevel(level) {
        clearAutoAdvance();
        currentLevel = level;
        isAutoMode = level === AUTO_MODE;
        currentIndex = 0;
        correctCount = 0;
        wrongCount = 0;

        if (isAutoMode) {
            adaptiveLevelIdx = 2;
            levelHistory = [];
            usedWords = new Set();
            deck = [pickNextAutoCard()];
        } else {
            deck = shuffleArray(WORD_DECKS[level], level);
        }

        $(".level-btn").removeClass("active");
        $(`.level-btn[data-level="${level}"]`).addClass("active");

        updateStats();
        renderCard();
        $input.focus();
    }

    function updateStats() {
        $correctCount.text(correctCount);
        $wrongCount.text(wrongCount);
    }

    function renderCard() {
        const item = deck[currentIndex];
        const total = getTotalQuestions();
        $wordCard.css("background-image", `url('${item.image}')`);
        $wordCard.removeClass("correct wrong shake");
        $cardLevelBadge.text(isAutoMode ? `Авто · ${item.level}` : currentLevel);
        $wordText.text(item.word);
        $stepCounter.text(`${currentIndex + 1}/${total}`);

        $prevBtn.prop("disabled", currentIndex === 0);
        $nextBtn.prop("disabled", currentIndex >= deck.length - 1);

        $validationMsg.text("");
        $input.removeClass("input-error");

        if (item.answered) {
            $input.val(item.userAnswer).prop("disabled", true);
            $cardHint.text("Відповідь збережено");
            $cardFeedback
                .removeClass("is-correct is-wrong")
                .addClass(item.isCorrect ? "is-correct" : "is-wrong")
                .text(item.isCorrect ? "✓ Правильно!" : `✗ Неправильно: ${item.translations[0]}`)
                .show();
            $wordCard.addClass(item.isCorrect ? "correct" : "wrong");
        } else {
            $input.val("").prop("disabled", false);
            $cardHint.text("Натисніть на картку для перевірки");
            $cardFeedback.hide().removeClass("is-correct is-wrong").text("");
        }
    }

    function normalizeText(value) {
        return value.trim().toLowerCase().replace(/\s+/g, " ");
    }

    function validateInput(rawValue) {
        const cleaned = normalizeText(rawValue);
        if (!cleaned) {
            return "Введіть переклад перед перевіркою!";
        }
        if (!/[а-яіїєґa-z]/i.test(cleaned)) {
            return "Переклад має містити літери.";
        }
        return "";
    }

    function checkCurrentCard() {
        const item = deck[currentIndex];
        if (item.answered) {
            moveToNextUnanswered();
            return;
        }

        const rawValue = $input.val();
        const errorMsg = validateInput(rawValue);
        if (errorMsg) {
            $validationMsg.text(errorMsg);
            $input.addClass("input-error").focus();
            $wordCard.removeClass("shake");
            void $wordCard[0].offsetWidth;
            $wordCard.addClass("shake");
            return;
        }

        const normalized = normalizeText(rawValue);
        const isCorrect = item.translations.some(t => normalizeText(t) === normalized);

        item.answered = true;
        item.isCorrect = isCorrect;
        item.userAnswer = rawValue.trim();

        if (isCorrect) {
            correctCount++;
        } else {
            wrongCount++;
        }

        if (isAutoMode) {
            adaptiveLevelIdx = isCorrect
                ? Math.min(LEVELS.length - 1, adaptiveLevelIdx + 1)
                : Math.max(0, adaptiveLevelIdx - 1);
            levelHistory.push(adaptiveLevelIdx);

            if (deck.length < AUTO_TOTAL_QUESTIONS) {
                deck.push(pickNextAutoCard());
            }
        }

        updateStats();
        renderCard();

        if (correctCount + wrongCount === getTotalQuestions()) {
            clearAutoAdvance();
            autoAdvanceTimer = setTimeout(showResultModal, 700);
        } else {
            clearAutoAdvance();
            autoAdvanceTimer = setTimeout(moveToNextUnanswered, 900);
        }
    }

    function moveToNextUnanswered() {
        const nextIdx = deck.findIndex((item, idx) => idx > currentIndex && !item.answered);
        const fallbackIdx = deck.findIndex(item => !item.answered);
        const target = nextIdx !== -1 ? nextIdx : fallbackIdx;

        if (target !== -1) {
            currentIndex = target;
            renderCard();
            $input.focus();
        } else if (correctCount + wrongCount === getTotalQuestions()) {
            showResultModal();
        }
    }

    function evaluateAutoLevel() {
        if (correctCount === 0 || levelHistory.length === 0) {
            return {
                badge: "A1",
                description: "Автовизначення завершено. Рекомендуємо розпочати вивчення з базового рівня A1."
            };
        }

        const tail = levelHistory.slice(-4);
        const avgIdx = tail.reduce((sum, idx) => sum + idx, 0) / tail.length;
        const finalIdx = Math.max(0, Math.min(LEVELS.length - 1, Math.round(avgIdx - 0.01)));
        const badge = LEVELS[finalIdx];

        return {
            badge,
            description: `Адаптивний тест завершено! Ваш орієнтовний рівень володіння мовою — ${badge} (${LEVEL_TITLES[badge]}).`
        };
    }

    function evaluateLevel(percent) {
        if (isAutoMode) {
            return evaluateAutoLevel();
        }

        const currentIdx = LEVELS.indexOf(currentLevel);
        if (percent >= 80) {
            return {
                badge: currentLevel,
                description: `Відмінний результат! Ви впевнено володієте лексикою рівня ${currentLevel}.`
            };
        }
        if (percent >= 50) {
            const lowerLevel = LEVELS[Math.max(0, currentIdx - 1)];
            return {
                badge: percent >= 65 ? currentLevel : lowerLevel,
                description: `Непоганий результат! Варто ще трохи закріпити слова рівня ${currentLevel}.`
            };
        }
        return {
            badge: "A1",
            description: `Початковий результат для рівня ${currentLevel}. Спробуйте пройти тест ще раз для кращого результату.`
        };
    }

    function showResultModal() {
        const total = getTotalQuestions();
        const percent = Math.round((correctCount / total) * 100);
        const result = evaluateLevel(percent);
        detectedLevel = result.badge;

        $("#modalTitle").text(isAutoMode ? "Визначений рівень мови" : "Рівень знань мови");
        $("#modalLevelBadge").text(result.badge);
        $("#modalLevelName").text(LEVEL_TITLES[result.badge]);
        $("#modalScore").text(`Правильно: ${correctCount} з ${total} (${percent}%)`);
        $("#modalDescription").text(result.description);

        if (isAutoMode || result.badge !== currentLevel) {
            $modalPracticeBtn.text(`Практикувати ${result.badge}`).show();
        } else {
            $modalPracticeBtn.hide();
        }

        $resultModal.fadeIn(200);
    }

    function closeResultModal() {
        $resultModal.fadeOut(160);
    }

    // Event handlers
    $("#themeBtn").on("click", function () {
        $("body").toggleClass("dark");
    });

    $(".level-btn").on("click", function () {
        const level = $(this).data("level");
        if (level === AUTO_MODE || (level && WORD_DECKS[level])) {
            startLevel(level);
        }
    });

    $wordCard.on("click", function () {
        checkCurrentCard();
    });

    $wordCard.on("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            checkCurrentCard();
        }
    });

    $input.on("input", function () {
        if ($validationMsg.text()) {
            $validationMsg.text("");
            $input.removeClass("input-error");
        }
    });

    $input.on("keydown", function (e) {
        if (e.key === "Enter") {
            e.preventDefault();
            checkCurrentCard();
        }
    });

    $prevBtn.on("click", function () {
        clearAutoAdvance();
        if (currentIndex > 0) {
            currentIndex--;
            renderCard();
        }
    });

    $nextBtn.on("click", function () {
        clearAutoAdvance();
        if (currentIndex < deck.length - 1) {
            currentIndex++;
            renderCard();
        }
    });

    $("#resetBtn, #modalRestartBtn").on("click", function () {
        closeResultModal();
        startLevel(currentLevel);
    });

    $modalPracticeBtn.on("click", function () {
        closeResultModal();
        startLevel(detectedLevel);
    });

    $("#modalCloseBtn").on("click", function () {
        closeResultModal();
    });

    $resultModal.on("click", function (e) {
        if (e.target === this) {
            closeResultModal();
        }
    });

    // Initialize app
    startLevel(AUTO_MODE);
});
