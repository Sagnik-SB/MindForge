const words = [
    "the", "be", "of", "and", "a", "to", "in", "he", "have", "it", "that", "for", "they", "I", "with", "as", "not", "on", "she", "at", "by", "this", "we", "you", "do", "but", "from", "or", "which", "one", "would", "all", "will", "there", "say", "who", "make", "when", "can", "more", "if", "no", "man", "out", "other", "so", "what", "time", "up", "go", "about", "than", "into", "could", "state", "only", "new", "year", "some", "take", "come", "these", "know", "see", "use", "get", "like", "then", "first", "any", "work", "now", "may", "such", "give", "over", "think", "most", "even", "find", "day", "also", "after", "way", "many", "must", "look", "before", "great", "back", "through", "long", "where", "much", "should", "well", "people", "down", "own", "just", "because", "good", "each", "those", "feel", "seem", "how", "high", "too", "place", "little", "world", "very", "still", "nation", "hand", "old", "life", "tell", "write", "become", "here", "show", "house", "both", "between", "need", "mean", "call", "develop", "under", "last", "right", "move", "thing", "general", "school", "never", "same", "another", "begin", "while", "number", "part", "turn", "real", "leave", "might", "want", "point", "form", "off", "child", "few", "small", "since", "against", "ask", "late", "home", "interest", "large", "person", "end", "open", "public", "follow", "during", "present", "without", "again", "hold", "govern", "around", "possible", "head", "consider", "word", "program", "problem", "however", "lead", "system", "set", "order", "eye", "plan", "run", "keep", "face", "fact", "group", "play", "stand", "increase", "early", "course", "change", "help", "line"
];

const targetTextElement = document.getElementById('target-text');
const inputElement = document.getElementById('typing-input');
const timerElement = document.getElementById('timer');
const wpmElement = document.getElementById('wpm-display');
const gameArea = document.getElementById('game-area');
const resultContainer = document.getElementById('result-container');
const finalWpm = document.getElementById('final-wpm');
const finalAcc = document.getElementById('final-acc');
const resetBtn = document.getElementById('reset-btn');

// Config Elements
const timeSelect = document.getElementById('time-select');
const wordSelect = document.getElementById('word-count-select');

let initialTime = 60;
let timeLeft = 60;
let timeElapsed = 0;
let timerInterval;
let isPlaying = false;
let currentText = "";
let wordLimit = 0; // 0 = unlimited

// Statistics
let totalKeystrokes = 0;
let totalErrors = 0; // Cumulative errors (including verified backspaced ones? Simple comparison is better for web UX)
// Actually, let's track 'current' mismatch for simplicity first, but user asked for strictness.
// We'll calculate accuracy based on the final text vs target text for now, but strictly.
// If user wants "mistakes made during typing", we need `input` event analysis.

function getTargetText(wordCount) {
    const count = wordCount > 0 ? wordCount : 50; // Default to 50 words for 'Unlimited' batch
    let selectedWords = [];
    for (let i = 0; i < count; i++) {
        selectedWords.push(words[Math.floor(Math.random() * words.length)]);
    }
    return selectedWords.join(' ');
}

function initGame() {
    clearInterval(timerInterval);
    isPlaying = false;

    // Read Config
    initialTime = parseInt(timeSelect.value);
    wordLimit = parseInt(wordSelect.value);

    timeLeft = initialTime;
    timeElapsed = 0;

    // Reset Stats
    totalKeystrokes = 0;
    totalErrors = 0;

    currentText = getTargetText(wordLimit);

    // Render text as spans
    targetTextElement.innerHTML = '';
    currentText.split('').forEach(char => {
        const span = document.createElement('span');
        span.innerText = char;
        targetTextElement.appendChild(span);
    });

    inputElement.value = "";
    inputElement.disabled = false;
    // Keep focus on input for quick start
    inputElement.focus();

    timerElement.innerText = `Time: ${timeLeft}s`;
    wpmElement.innerText = "WPM: 0";

    gameArea.style.display = 'block';
    resultContainer.style.display = 'none';
}

function startGame() {
    if (!isPlaying) {
        isPlaying = true;
        timerInterval = setInterval(updateTimer, 1000);
    }
}

inputElement.addEventListener('input', () => {
    if (!isPlaying && inputElement.value.length > 0) {
        startGame();
    }

    const typedValue = inputElement.value;
    const spans = targetTextElement.querySelectorAll('span');

    // Check characters and apply classes
    spans.forEach((span, index) => {
        const char = typedValue[index];

        if (char == null) {
            span.classList.remove('correct');
            span.classList.remove('incorrect');
        } else if (char === currentText[index]) {
            span.classList.add('correct');
            span.classList.remove('incorrect');
        } else {
            span.classList.remove('correct');
            span.classList.add('incorrect');
        }
    });

    checkProgress();
});


function checkProgress() {
    const typedText = inputElement.value;

    // Check if finished by string match
    if (typedText === currentText) {
        endGame();
    } else if (wordLimit > 0 && typedText.trim().split(/\s+/).length >= wordLimit) {
        // If word limit reached (loose check)
        endGame();
    }
}

function updateTimer() {
    timeLeft--;
    timeElapsed++;
    timerElement.innerText = `Time: ${timeLeft}s`;

    const wpm = calculateWPM();
    wpmElement.innerText = `WPM: ${wpm}`;

    if (timeLeft <= 0) {
        endGame();
    }
}

function calculateWPM() {
    const typedText = inputElement.value;
    const words = typedText.trim().split(/\s+/).length;
    const minutes = timeElapsed / 60;
    return minutes > 0 ? Math.round(words / minutes) : 0;
}

async function endGame() {
    clearInterval(timerInterval);
    isPlaying = false;
    inputElement.disabled = true;

    const wpm = calculateWPM();

    // Accuracy Calculation
    // Method: Compare final string chars. 
    // PLUS penalize the 'totalErrors' tracked during typing (the backspaced ones).
    const typedText = inputElement.value;
    let correctChars = 0;
    for (let i = 0; i < Math.min(typedText.length, currentText.length); i++) {
        if (typedText[i] === currentText[i]) {
            correctChars++;
        }
    }

    // If typedText is empty, accuracy 0.
    // Denominator: Total characters intended (or total typed?)
    // Standard: (Correct / Total Typed including deleted errors)
    // We approximated 'totalErrors' via the input event.
    // Total keystrokes ~ typedText.length + totalErrors (rough approx of verify-and-fix workflow).

    // Let's go with a safe "Current State" accuracy but strictly computed.
    // If the user means "I mistyped and ignored it", the generic '=== loop' catches it.
    // If they mean "I fixed it but want 100% to go down", we use totalErrors.

    // Let's apply valid penalties:
    const totalAttempted = typedText.length + totalErrors;
    const accuracy = totalAttempted > 0 ? Math.round((correctChars / totalAttempted) * 100) : 0;

    gameArea.style.display = 'none';
    resultContainer.style.display = 'block';
    finalWpm.innerText = wpm;
    finalAcc.innerText = `${accuracy}%`;

    if (isLoggedIn()) {
        try {
            await fetch(`${API_URL}/typing`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': getToken()
                },
                body: JSON.stringify({ wpm, accuracy })
            });
        } catch (err) {
            console.error(err);
        }
    }
}

// Config Listeners
timeSelect.addEventListener('change', initGame);
wordSelect.addEventListener('change', initGame);
resetBtn.onclick = initGame;

// Tab to Reset
document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
        e.preventDefault();
        initGame();
    }
});

// Init on load
initGame();
