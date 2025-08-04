// ...existing code...
const questions = [ 
    {
        question: "Which of the following is NOT a type of manual testing?",
        options: ["Unit Testing", "Exploratory Testing", "Ad-hoc Testing", "Regression Testing"],
        answer: 0
    },
    {
        question: "What is the main goal of manual testing?",
        options: ["To automate test cases", "To find defects by executing test cases manually", "To write code for testing", "To deploy software"],
        answer: 1
    },
    {
        question: "Which document describes the steps to execute a test case?",
        options: ["Test Plan", "Test Script", "Test Scenario", "Test Data"],
        answer: 1
    }
    ,
    {
        question: "What does a bug report contain?",
        options: ["Steps to reproduce the bug", "Expected and actual results", "Environment details", "All of the above"],
        answer: 3
    }
    ,
    {
        question: "What does a test case contain?",
        options: ["Test steps", "Expected result", "Test data", "All of the above"],
        answer: 3
    }
    ,
    {
        question: "What is the typical life cycle of a bug?",
        options: [
            "New → Assigned → Fixed → Closed",
            "New → Open → In Progress → Resolved → Closed",
            "New → Verified → Rejected → Closed",
            "New → In Review → Approved → Closed"
        ],
        answer: 1
    }
    ,
    {
        question: "What is black box testing?",
        options: [
            "Testing without knowledge of internal code or structure",
            "Testing with access to source code",
            "Testing performed by developers only",
            "Testing only user interface elements"
        ],
        answer: 0
    }
    ,
    {
        question: "What is a sandbox in software testing?",
        options: [
            "A secure, isolated environment for testing",
            "A tool for automating tests",
            "A type of bug tracking system",
            "A method for writing test cases"
        ],
        answer: 0
    }
    ,
    {
        question: "What is white box testing?",
        options: [
            "Testing with knowledge of internal code and structure",
            "Testing without access to source code",
            "Testing only user interface elements",
            "Testing performed by end users"
        ],
        answer: 0
    }
];

let currentQuestion = 0;
let score = 0;

const quizContainer = document.getElementById('quiz-container');
const nextBtn = document.getElementById('next-btn');
const resultDiv = document.getElementById('result');

function showQuestion() {
    const q = questions[currentQuestion];
    quizContainer.innerHTML = `
        <div class="question">${q.question}</div>
        <div class="options">
            ${q.options.map((opt, i) => `<label><input type="radio" name="option" value="${i}"> ${opt}</label><br>`).join('')}
        </div>
    `;
    nextBtn.disabled = true;
    document.querySelectorAll('input[name="option"]').forEach(input => {
        input.addEventListener('change', () => {
            nextBtn.disabled = false;
        });
    });
}

nextBtn.addEventListener('click', () => {
    const selected = document.querySelector('input[name="option"]:checked');
    if (selected) {
        if (parseInt(selected.value) === questions[currentQuestion].answer) {
            score++;
        }
        currentQuestion++;
        if (currentQuestion < questions.length) {
            showQuestion();
        } else {
            quizContainer.innerHTML = '';
            nextBtn.style.display = 'none';
            resultDiv.textContent = `Quiz finished! Your score: ${score} / ${questions.length}`;
        }
    }
});

showQuestion();
