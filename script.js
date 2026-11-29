"use strict";

const questions = [
  {
    prompt: "Which function is the usual starting point of a C program?",
    choices: ["start()", "main()", "begin()", "run()"],
    answer: 1
  },
  {
    prompt: "Which format specifier is commonly used to print an int?",
    choices: ["%c", "%d", "%f", "%s"],
    answer: 1
  },
  {
    prompt: "Which loop checks its condition before each iteration?",
    choices: ["while", "do-while", "switch", "case"],
    answer: 0
  },
  {
    prompt: "Which symbol ends a C statement?",
    choices: [":", ".", ";", ","],
    answer: 2
  },
  {
    prompt: "Which standard function reads formatted input?",
    choices: ["printf", "scanf", "puts", "return"],
    answer: 1
  }
];

const student = {
  name: "",
  uid: "",
  answers: Array(questions.length).fill(null),
  score: 0,
  percentage: 0,
  grade: "F"
};

let currentQuestion = 0;

const welcomeScreen = document.getElementById("welcome-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const studentForm = document.getElementById("student-form");
const questionCounter = document.getElementById("question-counter");
const studentLabel = document.getElementById("student-label");
const progressBar = document.getElementById("progress-bar");
const questionText = document.getElementById("question-text");
const answerList = document.getElementById("answer-list");
const quizMessage = document.getElementById("quiz-message");
const previousButton = document.getElementById("previous-button");
const nextButton = document.getElementById("next-button");

studentForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const formData = new FormData(studentForm);
  student.name = String(formData.get("student-name")).trim();
  student.uid = String(formData.get("student-uid")).trim();

  if (!student.name || !student.uid) {
    return;
  }

  studentLabel.textContent = student.name;
  welcomeScreen.classList.add("hidden");
  quizScreen.classList.remove("hidden");
  renderQuestion();
});

previousButton.addEventListener("click", function () {
  if (currentQuestion > 0) {
    currentQuestion--;
    renderQuestion();
  }
});

nextButton.addEventListener("click", function () {
  const selected = answerList.querySelector('input[name="answer"]:checked');

  if (!selected) {
    quizMessage.textContent = "Choose an answer before continuing.";
    return;
  }

  student.answers[currentQuestion] = Number(selected.value);

  if (currentQuestion < questions.length - 1) {
    currentQuestion++;
    renderQuestion();
  } else {
    calculateResult();
    showResult();
  }
});

document.getElementById("restart-button").addEventListener("click", function () {
  student.answers = Array(questions.length).fill(null);
  student.score = 0;
  student.percentage = 0;
  student.grade = "F";
  currentQuestion = 0;

  resultScreen.classList.add("hidden");
  welcomeScreen.classList.remove("hidden");
  studentForm.reset();
});

function renderQuestion() {
  const question = questions[currentQuestion];

  questionCounter.textContent =
    "Question " + (currentQuestion + 1) + " of " + questions.length;
  progressBar.style.width =
    ((currentQuestion + 1) / questions.length) * 100 + "%";
  questionText.textContent = question.prompt;
  quizMessage.textContent = "";
  answerList.replaceChildren();

  question.choices.forEach(function (choice, index) {
    const label = document.createElement("label");
    label.className = "answer-option";

    const input = document.createElement("input");
    input.type = "radio";
    input.name = "answer";
    input.value = String(index);
    input.checked = student.answers[currentQuestion] === index;

    const text = document.createElement("span");
    text.textContent = String.fromCharCode(65 + index) + ". " + choice;

    label.append(input, text);
    answerList.append(label);
  });

  previousButton.disabled = currentQuestion === 0;
  nextButton.textContent =
    currentQuestion === questions.length - 1 ? "Finish exam" : "Next question";
}

function calculateResult() {
  student.score = 0;

  for (let index = 0; index < questions.length; index++) {
    if (student.answers[index] === questions[index].answer) {
      student.score++;
    }
  }

  student.percentage = (student.score / questions.length) * 100;

  if (student.percentage >= 90) {
    student.grade = "A";
  } else if (student.percentage >= 80) {
    student.grade = "B";
  } else if (student.percentage >= 70) {
    student.grade = "C";
  } else if (student.percentage >= 60) {
    student.grade = "D";
  } else {
    student.grade = "F";
  }
}

function showResult() {
  quizScreen.classList.add("hidden");
  resultScreen.classList.remove("hidden");

  document.getElementById("result-grade").textContent = student.grade;
  document.getElementById("result-summary").textContent =
    "You answered " + student.score + " out of " + questions.length +
    " questions correctly.";
  document.getElementById("result-name").textContent = student.name;
  document.getElementById("result-uid").textContent = student.uid;
  document.getElementById("result-score").textContent =
    student.score + " / " + questions.length;
  document.getElementById("result-percentage").textContent =
    student.percentage.toFixed(2) + "%";

  const reviewList = document.getElementById("review-list");
  reviewList.replaceChildren();

  questions.forEach(function (question, index) {
    const item = document.createElement("li");
    const correctAnswer = question.choices[question.answer];
    const selectedAnswer = student.answers[index];
    const isCorrect = selectedAnswer === question.answer;

    item.className = isCorrect ? "review-correct" : "review-incorrect";
    item.textContent =
      "Question " + (index + 1) + ": " +
      (isCorrect
        ? "Correct"
        : "Your answer: " +
          question.choices[selectedAnswer] +
          ". Correct answer: " +
          correctAnswer);

    reviewList.append(item);
  });
}