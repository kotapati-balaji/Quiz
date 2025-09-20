const questions = [
    {
        question: "Which of the following is a correct way to create a Python list?",
        answers: [
            { text: "mylist = {1, 2, 3}", correct: false},
            { text: "mylist = [1, 2, 3]", correct: true},
            { text: "mylist = <1, 2, 3>", correct: false},
            { text: "mylist = (1, 2, 3)", correct: false},
        ]
    },
    {
        question: "In JavaScript, which keyword is used to declare a block-scoped variable?",
        answers: [
            { text: "let", correct: true},
            { text: "var", correct: false},
            { text: "const", correct: false},
            { text: "static", correct: false},
        ]
    },
    {
        question: "Which JavaScript function is used to print messages to the console?",
        answers: [
            { text: "print()", correct: false},
            { text: "console.print()", correct: false},
            { text: "log.console()", correct: false},
            { text: "console.log()", correct: true},
        ]
    },
    {
        question: "In CSS, which property sets the font size?",
        answers: [
            { text:"font-style", correct: false},
            { text: "text-size", correct: false},
            { text: "font-size", correct: true},
            { text: "font-weight", correct: false},
        ]
    }, 
    {
        question:  "Which CSS property is used to add space inside an element?",
        answers: [
            { text: "margin", correct: false},
            { text: "border", correct: false},
            { text: "spacing", correct: false},
            { text: "padding", correct: true},
        ]
    }
];

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz(){
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = "Next";
    showQuestion();
}

function showQuestion(){
    resetState();
    let currentQuestion = questions[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;
    questionElement.innerHTML = questionNo + ". " + currentQuestion.question;

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.classList.add("btn");
        answerButtons.appendChild(button);
        if(answer.correct){
            button.dataset.correct = answer.correct;
        }
        button.addEventListener("click", selectAnswer);
    });
}


function resetState(){
    nextButton.style.display = "none";
    while(answerButtons.firstChild){
        answerButtons.removeChild(answerButtons.firstChild);
    }
}

function selectAnswer(e){
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true";
    if(isCorrect){
        selectedBtn.classList.add("correct");
        score++;
    }else{
        selectedBtn.classList.add("incorrect");
    }
    Array.from(answerButtons.children).forEach(button => {
        if(button.dataset.correct === "true"){
            button.classList.add("correct");
        }
        button.disabled = true;
    });
    nextButton.style.display = "block";
}

function showScore(){
    resetState();
    questionElement.innerHTML = `You scored ${score} out of ${questions.length}!`;
    nextButton.innerHTML = "Play Again";
    nextButton.style.display = "block";
}

function handleNextButton(){
    currentQuestionIndex++;
    if(currentQuestionIndex < questions.length){
        showQuestion();
    }else{
        showScore();
    }
}


nextButton.addEventListener("click", ()=>{
    if(currentQuestionIndex < questions.length){
        handleNextButton();
    }else{
        startQuiz();
    }
});


const startButton = document.getElementById("start-btn");

function startQuiz(){
    startButton.style.display = "none";  
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = "Next";
    showQuestion();
}

startButton.addEventListener("click", startQuiz);
