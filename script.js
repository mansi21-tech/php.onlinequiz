const loginContainer = document.getElementById('login-container');
const quizContainer = document.getElementById('quiz-container');
const resultContainer = document.getElementById('result-container');
const usernameInput = document.getElementById('username');
const startBtn = document.getElementById('start-btn');
const submitBtn = document.getElementById('submit');

const questionEl = document.getElementById('question');
const a_text = document.getElementById('a_text');
const b_text = document.getElementById('b_text');
const c_text = document.getElementById('c_text');
const d_text = document.getElementById('d_text');
const resultMessage = document.getElementById('result-message');
const scoreText = document.getElementById('score-text');

const answersEls = document.getElementsByName('answer');

let currentQuiz = 0;
let score = 0;
let user = "";

// Sample 10 Questions
const quizData = [
  {
    question: "1. What does PHP stand for?",
    a: "Personal Home Page",
    b: "Private Home Page",
    c: "Hypertext Preprocessor",
    d: "Programming Home Page",
    correct: "c"
  },
  {
    question: "2. Which symbol is used to declare a variable in PHP?",
    a: "#",
    b: "$",
    c: "@",
    d: "&",
    correct: "b"
  },
  {
    question: "3. What is the correct way to end a PHP statement?",
    a: ".",
    b: "%",
    c: ";",
    d: "?",
    correct: "c"
  },
  {
    question: "4. Which of the following is the correct way to start a PHP block of code?",
    a: "<php>",
    b: "<?php",
    c: "<script>",
    d: "<?>",
    correct: "b"
  },
  {
    question: "5. Which function is used to output text in PHP?",
    a: "print()",
    b: "write()",
    c: "echo()",
    d: "both a and c",
    correct: "d"
  },
  {
    question: "6. How do you write a single-line comment in PHP?",
    a: "<!-- Comment -->",
    b: "/* Comment */",
    c: "# Comment",
    d: "\\ Comment",
    correct: "c"
  },
  {
    question: "7. Which superglobal variable is used to collect form data sent with the POST method?",
    a: "$_GET",
    b: "$_REQUEST",
    c: "$POST",
    d: "$_POST",
    correct: "d"
  },
  {
    question: "8. How can you connect to a MySQL database in PHP?",
    a: "mysql_connect()",
    b: "connect()",
    c: "mysqli_connect()",
    d: "db_connect()",
    correct: "c"
  },
  {
    question: "9. Which of these is a correct way to create an array in PHP?",
    a: 'array = ("a", "b", "c")',
    b: '$array[] = array("a", "b", "c")',
    c: '$array = array("a", "b", "c")',
    d: '$array = array("a"=>"b"=>"c")',
    correct: "c"
  },
  {
    question: "10. Which of the following is used to include the content of one PHP file into another?",
    a: "#include",
    b: "require",
    c: "import()",
    d: "load()",
    correct: "b"
  }
];

// Start Quiz
startBtn.addEventListener('click', () => {
  const name = usernameInput.value.trim();
  if (name === "") {
    alert("Please enter your name to start the quiz.");
    return;
  }
  user = name;
  loginContainer.style.display = "none";
  quizContainer.style.display = "block";
  loadQuiz();
});

function loadQuiz() {
  deselectAnswers();
  const currentData = quizData[currentQuiz];
  questionEl.innerText = currentData.question;
  a_text.innerText = currentData.a;
  b_text.innerText = currentData.b;
  c_text.innerText = currentData.c;
  d_text.innerText = currentData.d;
}

function getSelected() {
  let answer;
  answersEls.forEach(ans => {
    if (ans.checked) {
      answer = ans.value;
    }
  });
  return answer;
}

function deselectAnswers() {
  answersEls.forEach(ans => ans.checked = false);
}

// On Submit
submitBtn.addEventListener('click', () => {
  const answer = getSelected();
  if (!answer) {
    alert("Please select an answer!");
    return;
  }

  if (answer === quizData[currentQuiz].correct) {
    score++;
  }

  currentQuiz++;

  if (currentQuiz < quizData.length) {
    loadQuiz();
  } else {
    quizContainer.style.display = "none";
    resultContainer.style.display = "block";
    resultMessage.innerText = `Well done, ${user}!`;
    scoreText.innerText = `You scored ${score} out of ${quizData.length}.`;
  }
});
