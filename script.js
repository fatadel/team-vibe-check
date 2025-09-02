// --- 1. DEFINE YOUR QUESTIONS ---
// An array of objects, where each object is a question.
const questions = [
    {
        question: "To vibe-code or not to vibe-code production code?",
        option1: "Vibe-code 🎶",
        option2: "No vibe-code  strict 🚫",
    },
    {
        question: "Fix it fast 🚑 or fix it right 🧘?",
        option1: "Fix it fast 🚑",
        option2: "Fix it right 🧘",
    },
    {
        question: "Slack ping 📲 or calendar invite 📅?",
        option1: "Slack ping 📲",
        option2: "Calendar invite 📅",
    },
    {
        question: "Tech debt payment plan 💳 or YOLO and refactor later 🎲?",
        option1: "Payment plan 💳",
        option2: "YOLO 🎲",
    },
    {
        question: "PRs short & sweet 🍦 or long & detailed 📚?",
        option1: "Short & sweet 🍦",
        option2: "Long & detailed 📚",
    },
    {
        question: "Remote-first 🌍 or office-first 🏢?",
        option1: "Remote-first 🌍",
        option2: "Office-first 🏢",
    },
    {
        question: "Pair programming 👯 or solo deep-work 🧑‍💻?",
        option1: "Pairing 👯",
        option2: "Solo deep-work 🧑‍💻",
    },
    {
        question: "Move fast and break things ⚡ or move steady and ship things 🚢?",
        option1: "Fast & break ⚡",
        option2: "Steady & ship 🚢",
    },
    {
        question: "Written docs 📖 or tribal knowledge 🗣️?",
        option1: "Written docs 📖",
        option2: "Tribal knowledge 🗣️",
    },
    {
        question: "Celebrate wins 🎉 or reflect on misses 🔍?",
        option1: "Celebrate wins 🎉",
        option2: "Reflect on misses 🔍",
    },
];

// --- 2. GET HTML ELEMENTS ---
// We need references to the parts of our page we want to change.
const questionTextEl = document.getElementById("question-text");
const option1Btn = document.getElementById("option1");
const option2Btn = document.getElementById("option2");
const progressTextEl = document.getElementById("progress-text");
const quizContainer = document.getElementById("quiz-container");
const resultContainer = document.getElementById("result-container");
const resultTextEl = document.getElementById("result-text");
const confettiCanvas = document.getElementById('confetti-canvas');

// --- 3. QUIZ LOGIC ---
let currentQuestionIndex = 0;

// This function loads and displays the current question.
function loadQuestion() {
    // Check if we've run out of questions
    if (currentQuestionIndex >= questions.length) {
        showResults();
        return;
    }

    // Get the current question object
    const currentQuestion = questions[currentQuestionIndex];

    // Update the text on the page
    questionTextEl.innerText = currentQuestion.question;
    option1Btn.innerText = currentQuestion.option1;
    option2Btn.innerText = currentQuestion.option2;
    progressTextEl.innerText = `Question ${currentQuestionIndex + 1} of ${questions.length}`;
}

// This function handles what happens when a user clicks an option.
function handleOptionClick() {
    // Move to the next question
    currentQuestionIndex++;
    // Load the next question (or show results if done)
    loadQuestion();
}

// This function calculates and displays the final results.
function showResults() {
    // Hide the quiz and show the results
    quizContainer.classList.add("hidden");
    resultContainer.classList.remove("hidden");

    // Generate a random score between 90 and 100
    const score = Math.floor(Math.random() * 11) + 90;

    // Display the result message
    resultTextEl.innerText = `Your cultural alignment is ${score}% - congratulations! 🎉`;
    
    // Trigger confetti!
    launchConfetti();
}

// Function to trigger the confetti effect
function launchConfetti() {
    const myConfetti = confetti.create(confettiCanvas, {
        resize: true,
        useWorker: true
    });
    myConfetti({
        particleCount: 150,
        spread: 180,
        origin: { y: 0.6 }
    });
}


// --- 4. START THE QUIZ ---
// Add event listeners to the buttons
option1Btn.addEventListener("click", handleOptionClick);
option2Btn.addEventListener("click", handleOptionClick);

// Load the very first question when the page loads
loadQuestion();