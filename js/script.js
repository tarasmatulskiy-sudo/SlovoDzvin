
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
        `mailto:teacher@example.com?subject=${subject}&body=${body}`;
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

/* =====================================
   МОБІЛЬНЕ МЕНЮ SlovoDzvin
===================================== */

const menuButton = document.getElementById("menu-button");
const mainNav = document.getElementById("main-nav");
const menuOverlay = document.getElementById("menu-overlay");

if (menuButton && mainNav && menuOverlay) {

  function openMenu() {
    mainNav.classList.add("open");
    menuOverlay.classList.add("open");
    menuButton.classList.add("active");

    menuButton.setAttribute("aria-expanded", "true");
    menuButton.setAttribute("aria-label", "Закрити меню");

    document.body.style.overflow = "hidden";
  }

  function closeMenu() {
    mainNav.classList.remove("open");
    menuOverlay.classList.remove("open");
    menuButton.classList.remove("active");

    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Відкрити меню");

    document.body.style.overflow = "";
  }

  menuButton.addEventListener("click", () => {
    if (mainNav.classList.contains("open")) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  menuOverlay.addEventListener("click", closeMenu);

  mainNav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      closeMenu();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 700) {
      closeMenu();
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector(".header");
  const menuButton = document.getElementById("menu-button");
  const nav = document.getElementById("main-nav");

  if (!header) return;

  let lastScroll = window.scrollY;

  window.addEventListener("scroll", () => {
    // Не ховаємо шапку, якщо мобільне меню відкрите
    if (nav?.classList.contains("open")) return;

    const currentScroll = window.scrollY;

    if (currentScroll < 80) {
      header.classList.remove("header-hidden");
    } else if (currentScroll > lastScroll + 5) {
      header.classList.add("header-hidden");
    } else if (currentScroll < lastScroll - 5) {
      header.classList.remove("header-hidden");
    }

    lastScroll = currentScroll;
  }, { passive: true });
});

document.addEventListener("DOMContentLoaded", () => {
  const scrollTopButton = document.getElementById("scrollTop");

  if (!scrollTopButton) return;

  window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
      scrollTopButton.classList.add("visible");
    } else {
      scrollTopButton.classList.remove("visible");
    }
  }, { passive: true });

  scrollTopButton.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
});


document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector(".header");
  const nav = document.getElementById("main-nav");

  if (!header) return;

  function updateHeader() {
    // Не ховаємо шапку, якщо меню відкрите
    if (nav?.classList.contains("open")) return;

    if (window.scrollY <= 5) {
      header.classList.remove("header-hidden");
    } else {
      header.classList.add("header-hidden");
    }
  }

  window.addEventListener("scroll", updateHeader, {
    passive: true
  });

  updateHeader();
});
