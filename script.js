let quizzes = [];
let currentQuiz = null;

function showSection(id) {
  document.querySelectorAll("section").forEach(sec => sec.classList.remove("active"));
  document.getElementById(id).classList.add("active");
  if (id === "list") loadQuizList();
}

function addQuestion() {
  const container = document.getElementById("questionsContainer");
  const index = container.children.length;
  const div = document.createElement("div");
  div.innerHTML = `
    <h3>Question ${index + 1}</h3>
    <input type="text" placeholder="Question text" class="question" />
    ${["A", "B", "C", "D"].map((opt, i) =>
      `<input type="text" placeholder="Option ${opt}" class="option${i}" />`
    ).join("")}
    <select class="correct">
      <option value="0">A</option>
      <option value="1">B</option>
      <option value="2">C</option>
      <option value="3">D</option>
    </select>
    <hr/>
  `;
  container.appendChild(div);
}

function saveQuiz() {
  const title = document.getElementById("quizTitle").value;
  const questions = [];
  document.querySelectorAll("#questionsContainer > div").forEach(div => {
    const q = div.querySelector(".question").value;
    const options = [0,1,2,3].map(i => div.querySelector(`.option${i}`).value);
    const correct = parseInt(div.querySelector(".correct").value);
    questions.push({ q, options, correct });
  });
  quizzes.push({ title, questions });
  alert("Quiz saved!");
  document.getElementById("quizTitle").value = "";
  document.getElementById("questionsContainer").innerHTML = "";
}

function loadQuizList() {
  const list = document.getElementById("quizList");
  list.innerHTML = "";
  quizzes.forEach((quiz, i) => {
    const li = document.createElement("li");
    li.innerHTML = `${quiz.title} <button onclick="startQuiz(${i})">Take</button>`;
    list.appendChild(li);
  });
}

function startQuiz(index) {
  currentQuiz = quizzes[index];
  document.getElementById("currentQuizTitle").innerText = currentQuiz.title;
  const container = document.getElementById("quizContainer");
  container.innerHTML = "";
  currentQuiz.questions.forEach((q, i) => {
    const div = document.createElement("div");
    div.innerHTML = `
      <p>${q.q}</p>
      ${q.options.map((opt, j) =>
        `<label><input type="radio" name="q${i}" value="${j}" /> ${opt}</label><br/>`
      ).join("")}
    `;
    container.appendChild(div);
  });
  showSection("takeQuiz");
}

function submitQuiz() {
  let score = 0;
  const review = document.getElementById("answerReview");
  review.innerHTML = "";
  currentQuiz.questions.forEach((q, i) => {
    const selected = document.querySelector(`input[name="q${i}"]:checked`);
    const answer = selected ? parseInt(selected.value) : -1;
    if (answer === q.correct) score++;
    const li = document.createElement("li");
    li.innerText = `Q${i + 1}: Correct answer is ${q.options[q.correct]}`;
    if (answer !== q.correct) li.style.color = "red";
    review.appendChild(li);
  });
  document.getElementById("scoreDisplay").innerText = `You scored ${score} out of ${currentQuiz.questions.length}`;
  showSection("results");
}