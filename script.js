document.addEventListener("DOMContentLoaded", () => {

const startBtn = document.getElementById("start");
const nextBtn = document.getElementById("next");
const quitBtn = document.getElementById("quit");
const playAgainBtn = document.getElementById("play-again");
const quizSection = document.getElementById("quiz");
const resultSection = document.getElementById("result");
const qNo = document.getElementById("qno");
const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const feedback = document.getElementById("feedback");
const scoreSoFar = document.getElementById("score");
const finalScore = document.getElementById("final-score");
const bestScore = document.getElementById("best-score");

const deck = [
  { q: "Which language runs in a web browser?", options: ["Java", "C", "Python", "JavaScript"], answer: "JavaScript" },
  { q: "What does CSS stand for?", options: ["Central Style Sheets","Cascading Style Sheets","Cascading Simple Sheets","Cars SUVs Sailboats"], answer: "Cascading Style Sheets" },
  { q: "What does HTML stand for?", options: ["Hypertext Markup Language","Hypertext Markdown Language","Hyperloop Machine Language","Helicopters Terminals Motorboats Lamborginis"], answer: "Hypertext Markup Language" },
  { q: "What year was JavaScript launched?", options: ["1996","1995","1994","none of the above"], answer: "1995" },
  { q: "How can we write comment in CSS?",options:["/* */","//","#","///"],answer:"/* */"},
  { q: "Which HTML tag used to declare internal CSS?",options:["<style>","<link>","<script>","none of the above"],answer:"<style>"},
  { q: "In how many can CSS be written?",options:["1","2","3","4"],answer:3},
  { q:  "Which data type in javaScript is used to represent logical values(true/false)?",options:["String","Boolean","Number","Undefined"],answer:"Boolean"},
  { q:  "Which operator is used to check both values and type of varible in javaScript?",options:["==","===","=","!="],answer:"==="},
  { q:  "javaSricpt is a....?",options:["Case sensitive language","coding sensitive","regular sensitive language","non-case sensitive language"],answer:"Case sensitive language"}
];

let current = 0, score = 0, selected = null;

function showQuestion() {
  const q = deck[current];
  qNo.textContent = `Question ${current + 1} of ${deck.length}`;
  questionEl.textContent = q.q;
  optionsEl.innerHTML = "";
  feedback.textContent = "";
  q.options.forEach(opt => {
    const btn = document.createElement("button");
    btn.textContent = opt;
    btn.onclick = () => {
      selected = opt;
      checkAnswer(q);
    };
    optionsEl.appendChild(btn);
  });
  scoreSoFar.textContent = `Score: ${score}`;
}

function checkAnswer(q) {
  if (selected === q.answer) {
    score++;
    feedback.textContent = "Correct!";
    feedback.style.color = "green";
  } else {
    feedback.textContent =` Correct answer: ${q.answer}`;
    feedback.style.color = "red";
  }
  Array.from(optionsEl.children).forEach(btn => btn.disabled = true);
  scoreSoFar.textContent =` Score: ${score}`;
}

function startQuiz() {
  startBtn.style.display = "none";
  quizSection.style.display = "block";
  resultSection.style.display = "none";
  current = 0;
  score = 0;
  selected = null;
  showQuestion();
}

function next() {
  if (selected === null) {
    alert("Please select an answer first!");
    return;
  }
  selected = null;
  current++;
  if (current < deck.length) {
    showQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  quizSection.style.display = "none";
  resultSection.style.display = "block";
  const percent = ((score / deck.length) * 100).toFixed(0);
  finalScore.textContent =` 🎉 Your Score: ${score} / ${deck.length} (${percent}%)`;

  let best = localStorage.getItem("bestScore") || 0;
  if (score > best) {
    localStorage.setItem("bestScore", score);
    best = score;
  }
  bestScore.textContent = `Best score on this device: ${best}`;
}

function quit() {
  window.close();
}

function restart() {
  startQuiz();
}

startBtn.addEventListener("click", startQuiz);
nextBtn.addEventListener("click", next);
quitBtn.addEventListener("click", quit);
playAgainBtn.addEventListener("click", restart);

});
