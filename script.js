const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");
const revealItems = document.querySelectorAll(".reveal");
const conceptTabs = document.querySelectorAll(".concept-tab");
const conceptKicker = document.querySelector("#concept-kicker");
const conceptTitle = document.querySelector("#concept-title");
const conceptDescription = document.querySelector("#concept-description");
const conceptExample = document.querySelector("#concept-example strong");
const conceptVisual = document.querySelector("#concept-visual");
const revisionSceneTag = document.querySelector("#revision-scene-tag");
const revisionTitle = document.querySelector("#revision-title");
const revisionCopy = document.querySelector("#revision-copy");
const revisionVisual = document.querySelector("#revision-visual");
const revisionProgressBar = document.querySelector("#revision-progress-bar");
const playRevisionButton = document.querySelector("#play-revision");
const pauseRevisionButton = document.querySelector("#pause-revision");
const resetRevisionButton = document.querySelector("#reset-revision");
const quizForm = document.querySelector("#quiz-form");
const quizResult = document.querySelector("#quiz-result");
const quizBreakdown = document.querySelector("#quiz-breakdown");
const resetQuizButton = document.querySelector("#reset-quiz");

const concepts = {
  language: {
    kicker: "Bridge between humans and machines",
    title: "Programming language",
    description:
      "A programming language helps us write ordered instructions for a computer in a form humans can understand more easily than raw machine code.",
    example: "Idea -> Python code -> computer action",
    visual: ["Human thought", "Meaning", "Machine action"],
  },
  interpreter: {
    kicker: "How Python gets understood",
    title: "Interpreter",
    description:
      "Python uses an interpreter to process instructions so they can be executed by the computer. That is why Python code can feel close to natural logic while still becoming machine-level action.",
    example: "Interpreter = a translator between your code and the machine",
    visual: ["Python line", "Interpreter", "Execution"],
  },
  tokens: {
    kicker: "Small parts, big meaning",
    title: "Tokens",
    description:
      "Tokens are the smallest meaningful units in a program. Identifiers, keywords, literals, and operators combine to build complete instructions.",
    example: "total = marks + bonus is made from several tokens",
    visual: ["Identifier", "Operator", "Literal"],
  },
  expressions: {
    kicker: "Values taking shape",
    title: "Expressions and statements",
    description:
      "An expression produces a value. A statement performs an action. In Python, expressions often appear inside statements to make the program do useful work.",
    example: "5 + 3 is an expression, total = 5 + 3 is a statement",
    visual: ["Value", "Combine", "Action"],
  },
  io: {
    kicker: "The program talks back",
    title: "Input and output",
    description:
      "Programs often need data from the user and then show results back. input() receives information, while print() displays information.",
    example: "input() collects, print() shows",
    visual: ["User", "Program", "Screen"],
  },
  debugging: {
    kicker: "Where learning gets sharper",
    title: "Debugging",
    description:
      "Debugging is the process of finding and fixing errors. It trains you to inspect logic, spelling, syntax, and data types carefully.",
    example: "Read the error, inspect the line, test the fix",
    visual: ["Bug", "Inspect", "Fix"],
  },
};

const answers = {
  q1: "b",
  q2: "c",
  q3: "a",
  q4: "a",
  q5: "b",
  q6: "b",
  q7: "b",
  q8: "b",
  q9: "a",
  q10: "b",
  q11: "a",
  q12: "b",
  q13: "a",
  q14: "b",
  q15: "a",
  q16: "b",
  q17: "b",
  q18: "a",
};

const quizFeedback = {
  q1: "High-level languages are useful because humans can read and write them much more easily than machine language.",
  q2: "An identifier is a programmer-chosen name, such as student_marks.",
  q3: "print() is used to display output.",
  q4: "int(\"7\") converts the text value \"7\" into the integer 7.",
  q5: "Debugging means identifying and fixing errors in a program.",
  q6: "a + b is the expression, while the whole line is an assignment statement.",
  q7: "Machine language is the low-level language of 0s and 1s directly understood by the computer.",
  q8: "The interpreter translates Python instructions into a form the computer can execute.",
  q9: "while is a reserved keyword; the others are ordinary names.",
  q10: "\"Python\" is a literal because it is a fixed value written directly in the code.",
  q11: "= is treated here as an operator used in assignment.",
  q12: "print(\"Welcome\") is an output statement because it displays text.",
  q13: "input() typically gives you text, so conversion is needed when you want numeric data.",
  q14: "Explicit conversion happens when you deliberately call a conversion function like float(5).",
  q15: "A comment begins with # and is meant for humans, not execution.",
  q16: "Debugging is the process of searching for and fixing problems.",
  q17: "Statements perform actions such as assignment, whereas expressions evaluate to values.",
  q18: "Missing quotes are syntax issues, so checking symbols and punctuation is the right debugging move.",
};

const revisionScenes = [
  {
    tag: "Scene 1",
    title: "Programming languages help humans instruct computers.",
    copy: "Humans think in ideas and steps. Computers understand machine-level instructions, so Python acts as the readable bridge.",
    visual: ["Idea", "Python", "Action"],
  },
  {
    tag: "Scene 2",
    title: "Python is high-level, machine language is low-level.",
    copy: "That matters because humans prefer readable logic, while computers ultimately need machine-readable form.",
    visual: ["Readable code", "Translator", "0s and 1s"],
  },
  {
    tag: "Scene 3",
    title: "The interpreter helps Python code run.",
    copy: "The chapter contrasts interpreters with compilers. Python uses an interpreter to process instructions for execution.",
    visual: ["Python line", "Interpreter", "Execution"],
  },
  {
    tag: "Scene 4",
    title: "Tokens are the building blocks of code.",
    copy: "Identifiers, keywords, literals, and operators combine to create useful instructions.",
    visual: ["Identifier", "Keyword", "Literal", "Operator"],
  },
  {
    tag: "Scene 5",
    title: "Expressions create values, statements perform actions.",
    copy: "For example, 5 + 3 is an expression, while total = 5 + 3 is a statement that stores the value.",
    visual: ["Expression", "Value", "Statement"],
  },
  {
    tag: "Scene 6",
    title: "Programs take input, produce output, and often convert types.",
    copy: "input() gathers data, print() shows results, and int() or float() help turn text into numbers when needed.",
    visual: ["input()", "int()", "print()"],
  },
  {
    tag: "Scene 7",
    title: "Comments explain. Debugging repairs.",
    copy: "Comments clarify code for humans, while debugging helps you detect and fix syntax, logic, or data-type mistakes.",
    visual: ["# comment", "check error", "fix bug"],
  },
];

let revisionIndex = 0;
let revisionIntervalId = null;

if (menuToggle && siteNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      siteNav.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.18 }
);

revealItems.forEach((item) => observer.observe(item));

function renderConcept(key) {
  const concept = concepts[key];

  if (!concept || !conceptKicker || !conceptTitle || !conceptDescription || !conceptExample || !conceptVisual) {
    return;
  }

  conceptKicker.textContent = concept.kicker;
  conceptTitle.textContent = concept.title;
  conceptDescription.textContent = concept.description;
  conceptExample.textContent = concept.example;

  conceptVisual.innerHTML = "";

  concept.visual.forEach((label, index) => {
    const pill = document.createElement("div");
    pill.className = "visual-pill";
    pill.textContent = label;
    conceptVisual.appendChild(pill);

    if (index < concept.visual.length - 1) {
      const pulse = document.createElement("div");
      pulse.className = "visual-pulse";
      conceptVisual.appendChild(pulse);
    }
  });
}

conceptTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    conceptTabs.forEach((button) => {
      button.classList.remove("is-active");
      button.setAttribute("aria-selected", "false");
    });

    tab.classList.add("is-active");
    tab.setAttribute("aria-selected", "true");
    renderConcept(tab.dataset.concept);
  });
});

renderConcept("language");

function renderRevisionScene(index) {
  const scene = revisionScenes[index];

  if (!scene || !revisionSceneTag || !revisionTitle || !revisionCopy || !revisionVisual || !revisionProgressBar) {
    return;
  }

  revisionSceneTag.textContent = scene.tag;
  revisionTitle.textContent = scene.title;
  revisionCopy.textContent = scene.copy;
  revisionVisual.innerHTML = "";

  scene.visual.forEach((label) => {
    const chip = document.createElement("span");
    chip.textContent = label;
    revisionVisual.appendChild(chip);
  });

  revisionProgressBar.style.width = `${((index + 1) / revisionScenes.length) * 100}%`;
}

function playRevision() {
  if (revisionIntervalId !== null) {
    return;
  }

  revisionIntervalId = window.setInterval(() => {
    revisionIndex = (revisionIndex + 1) % revisionScenes.length;
    renderRevisionScene(revisionIndex);
  }, 2600);
}

function pauseRevision() {
  if (revisionIntervalId !== null) {
    window.clearInterval(revisionIntervalId);
    revisionIntervalId = null;
  }
}

function resetRevision() {
  pauseRevision();
  revisionIndex = 0;
  renderRevisionScene(revisionIndex);
}

renderRevisionScene(revisionIndex);

if (playRevisionButton) {
  playRevisionButton.addEventListener("click", playRevision);
}

if (pauseRevisionButton) {
  pauseRevisionButton.addEventListener("click", pauseRevision);
}

if (resetRevisionButton) {
  resetRevisionButton.addEventListener("click", resetRevision);
}

if (quizForm && quizResult && quizBreakdown) {
  quizForm.addEventListener("submit", (event) => {
    event.preventDefault();

    let score = 0;
    let answered = 0;
    const breakdownItems = [];

    Object.entries(answers).forEach(([name, value]) => {
      const selected = quizForm.querySelector(`input[name="${name}"]:checked`);
      if (selected) {
        answered += 1;
      }

      if (selected?.value === value) {
        score += 1;
      }

      const questionNumber = name.replace("q", "");
      const isCorrect = selected?.value === value;
      const selectedLabel = selected
        ? selected.parentElement?.textContent?.trim() ?? "Selected option"
        : "No answer selected";

      breakdownItems.push(`
        <div class="quiz-breakdown-item ${isCorrect ? "is-correct" : "is-wrong"}">
          <strong>Question ${questionNumber}</strong><br>
          Your answer: ${selectedLabel}<br>
          ${quizFeedback[name]}
        </div>
      `);
    });

    quizResult.className = "quiz-result";
    quizBreakdown.innerHTML = "";

    if (answered < Object.keys(answers).length) {
      quizResult.classList.add("is-error");
      quizResult.innerHTML = `You answered <strong>${answered}</strong> out of <strong>${Object.keys(answers).length}</strong> questions. Complete the rest to see your full score.`;
      return;
    }

    const percentage = Math.round((score / Object.keys(answers).length) * 100);
    let message = "";

    if (score >= 5) {
      quizResult.classList.add("is-success");
      message = "Strong work. You have a clear grasp of the chapter's foundational ideas.";
    } else if (score >= 3) {
      quizResult.classList.add("is-warning");
      message = "Nice progress. Review tokens, expressions, and type conversion once more to lock them in.";
    } else {
      quizResult.classList.add("is-error");
      message = "Good start. Revisit the concept cards and try again after one more pass through the chapter flow.";
    }

    quizResult.innerHTML = `Score: <strong>${score}/${Object.keys(answers).length}</strong> (${percentage}%). ${message}`;
    quizBreakdown.innerHTML = breakdownItems.join("");
  });
}

if (resetQuizButton && quizForm && quizResult && quizBreakdown) {
  resetQuizButton.addEventListener("click", () => {
    quizForm.reset();
    quizResult.className = "quiz-result";
    quizResult.textContent = "";
    quizBreakdown.innerHTML = "";
  });
}
