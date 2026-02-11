const quizData = [
    {
        question: "What is the main purpose of a General Arrangement (GA) drawing?",
        options: [
            "Control logic design",
            "Physical layout of components",
            "Relay setting calculation",
            "Protection coordination"
        ],
        correct: 1
    },
    {
        question: "Which view is NOT typically included in a GA drawing?",
        options: [
            "Front view",
            "Rear view",
            "Single line diagram",
            "Side view"
        ],
        correct: 2
    },
    {
        question: "Why are gland plates shown in GA drawings?",
        options: [
            "Cooling purpose",
            "Cable entry details",
            "Relay mounting",
            "Busbar insulation"
        ],
        correct: 1
    },
    {
        question: "What is the function of lifting hooks in a CRP panel?",
        options: [
            "Cable routing",
            "Panel earthing",
            "Safe panel handling",
            "Heat dissipation"
        ],
        correct: 2
    },
    {
        question: "Bus wiring slots are provided mainly for?",
        options: [
            "Mechanical strength",
            "Ease of internal wiring",
            "Aesthetic appearance",
            "Arc quenching"
        ],
        correct: 1
    }
];

let currentQuestion = 0;
let score = 0;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementsByClassName("option");
const progressEl = document.getElementById("progress");
const scoreEl = document.getElementById("score");
const resultBox = document.getElementById("result-box");
const quizBox = document.getElementById("quiz-box");
const finalScoreEl = document.getElementById("final-score");

function loadQuestion() {
    let q = quizData[currentQuestion];
    questionEl.textContent = q.question;

    for (let i = 0; i < optionsEl.length; i++) {
        optionsEl[i].textContent = q.options[i];
        optionsEl[i].disabled = false;
    }

    progressEl.textContent = `Question ${currentQuestion + 1} of ${quizData.length}`;
    scoreEl.textContent = `Score: ${score}`;
}

function checkAnswer(selected) {
    let correct = quizData[currentQuestion].correct;

    if (selected === correct) {
        score++;
        optionsEl[selected].style.background = "#00ff88";
    } else {
        optionsEl[selected].style.background = "#ff4c4c";
        optionsEl[correct].style.background = "#00ff88";
    }

    for (let btn of optionsEl) {
        btn.disabled = true;
    }

    scoreEl.textContent = `Score: ${score}`;
}

function nextQuestion() {
    for (let btn of optionsEl) {
        btn.style.background = "#222";
    }

    currentQuestion++;

    if (currentQuestion < quizData.length) {
        loadQuestion();
    } else {
        quizBox.classList.add("hidden");
        resultBox.classList.remove("hidden");
        finalScoreEl.textContent = `You scored ${score} out of ${quizData.length}`;
    }
}

function restartQuiz() {
    currentQuestion = 0;
    score = 0;
    quizBox.classList.remove("hidden");
    resultBox.classList.add("hidden");
    loadQuestion();
}

loadQuestion();