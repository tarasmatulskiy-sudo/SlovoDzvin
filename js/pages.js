
document.addEventListener("DOMContentLoaded", () => {
  // Активний пункт меню
  const currentPage = location.pathname.split("/").pop() || "index.html";

  document.querySelectorAll("nav a").forEach(link => {
    if (link.getAttribute("href") === currentPage) {
      link.style.color = "#f1cc72";
      link.setAttribute("aria-current", "page");
    }
  });

  // Форма контактів
  const form = document.getElementById("contactForm");

  if (form) {
    form.addEventListener("submit", event => {
      event.preventDefault();

      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const message = document.getElementById("message").value.trim();

      const subject = encodeURIComponent("Повідомлення з SlovoDzvin");
      const body = encodeURIComponent(
        `Ім'я: ${name}\nEmail: ${email}\n\n${message}`
      );

      document.getElementById("contactResult").textContent =
        "Відкриваємо поштову програму для надсилання листа.";

      // Замініть адресу на свою
      location.href =
        `mailto:taras.matulskiy@gmail.com?subject=${subject}&body=${body}`;
    });
  }
});

// Інтерактивний тест
const questions = [
  {
    question: "Як правильно написати слово?",
    answers: ["будьласка", "будь ласка", "будь-ласка"],
    correct: 1
  },
  {
    question: "У якому слові пишемо апостроф?",
    answers: ["свято", "буряк", "п'ять"],
    correct: 2
  },
  {
    question: "Який іменник є власною назвою?",
    answers: ["місто", "Київ", "річка"],
    correct: 1
  },
  {
    question: "Яка частина мови відповідає на питання «що робити?»",
    answers: ["іменник", "прикметник", "дієслово"],
    correct: 2
  },
  {
    question: "Як правильно написати?",
    answers: ["на жаль", "нажаль", "на-жаль"],
    correct: 0
  }
];

let currentQuestion = 0;
let score = 0;
let answered = false;

function showQuestion() {
  const q = questions[currentQuestion];

  document.getElementById("question").textContent = q.question;
  document.getElementById("result").textContent = "";
  document.getElementById("progress").textContent =
    `Запитання ${currentQuestion + 1} із ${questions.length}`;

  document.getElementById("next").hidden = true;
  document.getElementById("restart").hidden = true;

  const container = document.getElementById("answers");
  container.innerHTML = "";
  answered = false;

  q.answers.forEach((answer, index) => {
    const button = document.createElement("button");
    button.textContent = answer;
    button.type = "button";
    button.addEventListener("click", () => selectAnswer(index));
    container.appendChild(button);
  });
}

function selectAnswer(index) {
  if (answered) return;

  answered = true;
  const q = questions[currentQuestion];
  const correct = index === q.correct;

  if (correct) score++;

  document.getElementById("result").textContent = correct
    ? "🎉 Правильно! Молодець!"
    : `❌ Правильна відповідь: ${q.answers[q.correct]}`;

  document.getElementById("result").style.color =
    correct ? "green" : "crimson";

  document.querySelectorAll("#answers button").forEach(button => {
    button.disabled = true;
  });

  document.getElementById("next").hidden = false;
}

function nextQuestion() {
  currentQuestion++;

  if (currentQuestion < questions.length) {
    showQuestion();
  } else {
    document.getElementById("question").textContent =
      "Тест завершено! 🎓";

    document.getElementById("answers").innerHTML = "";

    document.getElementById("result").textContent =
      `Твій результат: ${score} із ${questions.length} правильних відповідей!`;

    document.getElementById("progress").textContent =
      "Дякуємо за участь!";

    document.getElementById("next").hidden = true;
    document.getElementById("restart").hidden = false;
  }
}

function restartQuiz() {
  currentQuestion = 0;
  score = 0;
  showQuestion();
}

if (document.getElementById("question")) {
  showQuestion();
}
