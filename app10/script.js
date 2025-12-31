const quizData = [
  {
    question: "Which language runs in a web browser?",
    options: ["Python", "Java", "JavaScript", "C++"],
    correct: 2
  },
  {
    question: "What does HTML stand for?",
    options: ["Hyper Text Markup Language", "High Tech Modern Language", "Hyper Transfer Markup Level", "Home Tool Markup Language"],
    correct: 0
  },
  {
    question: "Which company developed JavaScript?",
    options: ["Google", "Microsoft", "Netscape", "IBM"],
    correct: 2
  },
  {
    question: "CSS is used for?",
    options: ["Database", "Styling", "Hosting", "Security"],
    correct: 1
  },
  {
    question: "What does DOM stand for?",
    options: ["Document Object Method", "Data Object Model", "Document Object Model", "Design Object Module"],
    correct: 2
  }
];

let currentIndex = 0;
let score = 0;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");
const resultEl = document.getElementById("result");

function loadQuestion() {
  const current = quizData[currentIndex];

  questionEl.textContent = current.question;
  optionsEl.innerHTML = "";
  nextBtn.disabled = true;
  resultEl.textContent = "";

  current.options.forEach((opt, index) => {
    const btn = document.createElement("button");
    btn.classList.add("option");
    btn.textContent = opt;
    btn.onclick = () => checkAnswer(btn, index);
    optionsEl.appendChild(btn);
  });
}

function checkAnswer(selectedBtn, selectedIndex) {
  const correctIndex = quizData[currentIndex].correct;
  const optionButtons = document.querySelectorAll(".option");

  optionButtons.forEach(btn => btn.disabled = true);

  if (selectedIndex === correctIndex) {
    selectedBtn.classList.add("correct");
    resultEl.textContent = "Correct!";
    resultEl.style.color = "#2ecc71";
    score++;
  } else {
    selectedBtn.classList.add("wrong");
    resultEl.textContent = "Wrong!";
    resultEl.style.color = "#e74c3c";
  }

  optionButtons[correctIndex].classList.add("correct");

  nextBtn.disabled = false;
}

nextBtn.addEventListener("click", () => {
  currentIndex++;

  if (currentIndex < quizData.length) {
    loadQuestion();
  } else {
    showFinalScore();
  }
});

function showFinalScore() {
  questionEl.textContent = "Quiz Completed!";
  optionsEl.innerHTML = "";
  nextBtn.style.display = "none";

  resultEl.textContent = `Your Score: ${score} / ${quizData.length}`;
  resultEl.style.color = "#3498db";
}

// Load the first question
loadQuestion();
