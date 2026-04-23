const quizData = [
  {
    question: "What is the capital of France?",
    options: ["Berlin", "Paris", "London", "Madrid"],
    answer: "Paris"
  },
  {
    question: "2 + 2 = ?",
    options: ["3", "4", "5", "6"],
    answer: "4"
  },
  {
    question: "Which language runs in a browser?",
    options: ["Python", "Java", "C++", "JavaScript"],
    answer: "JavaScript"
  },
  {
    question: "What is the capital city of Rwanda?",
    options: ["Kigali", "Kinshassa", "London", "Algiers"],
    answer: "Kigali"
  },
  {
question: "What is my name?",
    options: ["Honette", "Gaella", "Bianca", "Carine"],
    answer: "Gaella"
  },
  {
 question: "What is GA in full?",
    options: ["Go App", "Gabon Army", "Glory Academy", "Guess App"],
    answer: "Glory Academy"

  }
];

let currentQuestion = 0;
let score = 0;
let selected = null;

const questionEl = document.getElementById("question");
const optionBtns = document.querySelectorAll(".btn");
const scoreEl = document.getElementById("score");

function loadQuestion() {
  selected = null;

  const q = quizData[currentQuestion];
  questionEl.textContent = q.question;

  optionBtns.forEach((btn, index) => {
    btn.textContent = q.options[index];
    btn.style.background = "white";
    btn.style.color = "black";
  });

  scoreEl.textContent = "";
}

function selectAnswer(btn) {
  selected = btn.textContent;

  optionBtns.forEach(b => b.style.background = "white");
  btn.style.background = "#90ee90";
}

function nextQuestion() {
  if (!selected) {
    alert("Please select an answer!");
    return;
  }

  if (selected === quizData[currentQuestion].answer) {
    score++;
  }

  currentQuestion++;

  if (currentQuestion < quizData.length) {
    loadQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  document.getElementById("quiz-box").innerHTML = `
    <h2>🎉 Quiz Finished!</h2>
    <p>Your score: ${score} / ${quizData.length}</p>
    <button onclick="location.reload()">Restart</button>
  `;
}

loadQuestion();