const answer = document.querySelectorAll('.answer-btn');
const next = document.querySelector('#next-btn');
const question = document.querySelector('#question');
const form = document.querySelector('.quiz-container');

let currentQuestionIndex = 0;
let score = 0;

const questionsData = [
  { question: "What does HTML stand for?", answers: ["Hyper Text Markup Language","Home Tool Markup Language","Hyperlinks and Text Markup Language","High Tech Markup Language"], correct: 0 },
  { question: "Which language runs in the browser?", answers: ["Python","C++","JavaScript","Java"], correct: 2 },
  { question: "What year was JavaScript created?", answers: ["1995","2000","1990","2005"], correct: 0 },
  { question: "Which CSS property changes text color?", answers: ["font-style","text-color","color","background-color"], correct: 2 },
  { question: "What is the correct way to declare a JavaScript variable?", answers: ["variable x = 5;","v x = 5;","let x = 5;","int x = 5;"], correct: 2 },
  { question: "Which HTML element is used for the largest heading?", answers: ["<head>","<heading>","<h1>","<h6>"], correct: 2 },
  { question: "How do you write a comment in CSS?", answers: ["// comment","/* comment */","<!-- comment -->","# comment"], correct: 1 },
  { question: "Which symbol is used for strict equality in JavaScript?", answers: ["==","===","=","!=="], correct: 1 },
  { question: "What does CSS stand for?", answers: ["Computer Style Sheets","Cascading Style Sheets","Creative Style System","Colorful Style Sheets"], correct: 1 },
  { question: "Which method adds an element at the end of an array in JavaScript?", answers: ["push()","pop()","shift()","unshift()"], correct: 0 }
];

// Load question
function loadQuestion() {
    const current = questionsData[currentQuestionIndex];
    question.textContent = current.question;

    answer.forEach((btn, index) => {
        btn.textContent = current.answers[index];
        btn.disabled = false;
        btn.classList.remove("correct", "wrong");

        btn.onclick = () => {
            if (index === current.correct) {
                btn.classList.add('correct');
                score++;
            } else {
                btn.classList.add('wrong');
                answer[current.correct].classList.add('correct');
            }
            answer.forEach(b => b.disabled = true);
        };
    });
}

// Next button
next.addEventListener('click', () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < questionsData.length) {
        loadQuestion();
    } else {
        showResult();
    }
});

// Show result
function showResult() {
    // Hide quiz and Next button
    question.parentElement.style.display = 'none';
    next.style.display = 'none';

    // Create result div
    const resultEl = document.createElement('div');
    resultEl.classList.add('result');
    resultEl.textContent = `You scored ${score} out of ${questionsData.length}`;
    form.appendChild(resultEl);

    // Restart button
    const restartBtn = document.createElement('button');
    restartBtn.textContent = 'Restart Quiz';
    restartBtn.classList.add('next-btn');
    form.appendChild(restartBtn);

    restartBtn.addEventListener('click', () => {
        currentQuestionIndex = 0;
        score = 0;
        resultEl.remove();
        restartBtn.remove();
        question.parentElement.style.display = 'block';
        next.style.display = 'inline-block';
        loadQuestion();
    });
}

// Start the quiz
loadQuestion();
