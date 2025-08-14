let questions = [];
let currentQuestion = 0;
let score = 0;

function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

function loadQuestion() {
  const questionEl = document.getElementById("question");
  const optionsEl = document.getElementById("options");
  const resultEl = document.getElementById("result");
  const nextBtn = document.getElementById("next-btn");

  resultEl.innerHTML = "";
  nextBtn.style.display = "none";

  if (currentQuestion < questions.length) {
    const q = questions[currentQuestion];
    
    // ✅ Add question number before question text
    questionEl.innerHTML = `Question ${currentQuestion + 1} of ${questions.length}<br><br>${q.question}`;

    const options = [...q.incorrect_answers, q.correct_answer];
    const shuffledOptions = shuffle(options);

    optionsEl.innerHTML = "";
    shuffledOptions.forEach(option => {
      const btn = document.createElement("button");
      btn.innerHTML = option;
      btn.onclick = () => checkAnswer(btn, option, q.correct_answer);
      optionsEl.appendChild(btn);
    });
  } else {
    showResult();
  }
}

function checkAnswer(selectedBtn, selected, correct) {
  const optionButtons = document.querySelectorAll("#options button");
  optionButtons.forEach(btn => {
    btn.disabled = true;
    if (btn.innerHTML === correct) {
      btn.classList.add("correct");
    } else if (btn.innerHTML === selected && selected !== correct) {
      btn.classList.add("wrong");
    }
  });

  if (selected === correct) {
    score++;
  }

  document.getElementById("next-btn").style.display = "block";
}

function showResult() {
  document.getElementById("question").innerHTML = "";
  document.getElementById("options").innerHTML = "";
  document.getElementById("next-btn").style.display = "none";
  document.getElementById("result").innerHTML = `🎉 You scored ${score} out of ${questions.length}!`;
}

document.getElementById("next-btn").addEventListener("click", () => {
  currentQuestion++;
  loadQuestion();
});

// API call
fetch("https://opentdb.com/api.php?amount=15&category=18&difficulty=medium&type=multiple")
  .then(response => response.json())
  .then(data => {
    questions = shuffle(data.results);
    loadQuestion();
  })
  .catch(error => {
    console.error("Error fetching quiz data:", error);
  });
