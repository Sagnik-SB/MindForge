const questions = [
    {
        question: "What does HTML stand for?",
        options: ["Hyper Text Markup Language", "High Tech Modern Language", "Hyper Transfer Markup Language", "Home Tool Markup Language"],
        answer: 0
    },
    {
        question: "Which CSS property controls the text size?",
        options: ["font-style", "text-size", "font-size", "text-style"],
        answer: 2
    },
    {
        question: "In the Stranger Things universe, what is the alternate dimension called?",
        options: ["The Dark Side", "The Upside Down", "The Parallel Place", "The Shadow Realm"],
        answer: 1
    },
    {
        question: "Which JavaScript keyword declares a variable that can be reassigned?",
        options: ["const", "var", "let", "fixed"],
        answer: 2
    },
    {
        question: "What is the primary function of Node.js?",
        options: ["Styling web pages", "Running JavaScript on the server", "Managing databases", "Creating 3D graphics"],
        answer: 1
    }
];

let currentQuestion = 0;
let score = 0;
let timer = 0;
let timerInterval;

const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const questionCount = document.getElementById('question-count');
const timerDisplay = document.getElementById('timer');
const nextBtn = document.getElementById('next-btn');
const quizContainer = document.getElementById('quiz-container');
const resultContainer = document.getElementById('result-container');
const finalScore = document.getElementById('final-score');
const finalTime = document.getElementById('final-time');

function startQuiz() {
    timerInterval = setInterval(() => {
        timer++;
        timerDisplay.innerText = `Time: ${timer}s`;
    }, 1000);
    loadQuestion();
}

function loadQuestion() {
    const q = questions[currentQuestion];
    questionText.innerText = q.question;
    questionCount.innerText = `Question ${currentQuestion + 1}/${questions.length}`;

    optionsContainer.innerHTML = '';

    q.options.forEach((opt, index) => {
        const btn = document.createElement('button');
        btn.innerText = opt;
        btn.classList.add('option-btn');
        btn.onclick = () => selectOption(index, btn);
        optionsContainer.appendChild(btn);
    });

    nextBtn.style.display = 'none';
}

function selectOption(index, btn) {
    const q = questions[currentQuestion];
    const buttons = optionsContainer.querySelectorAll('.option-btn');

    buttons.forEach(b => b.disabled = true);

    if (index === q.answer) {
        score++;
        btn.classList.add('correct');
    } else {
        btn.classList.add('wrong');
        buttons[q.answer].classList.add('correct');
    }

    nextBtn.style.display = 'inline-block';
}

nextBtn.onclick = () => {
    currentQuestion++;
    if (currentQuestion < questions.length) {
        loadQuestion();
    } else {
        endQuiz();
    }
};

async function endQuiz() {
    clearInterval(timerInterval);
    quizContainer.style.display = 'none';
    resultContainer.style.display = 'block';
    finalScore.innerText = `${score} / ${questions.length}`;
    finalTime.innerText = timer;

    if (isLoggedIn()) {
        try {
            await fetch(`${API_URL}/quiz`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': getToken()
                },
                body: JSON.stringify({
                    score: score,
                    total: questions.length,
                    timeTaken: timer
                })
            });
        } catch (err) {
            console.error(err);
        }
    }
}

startQuiz();
