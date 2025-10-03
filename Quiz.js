const startScreen = document.getElementById("startScreen");
const quizScreen = document.getElementById("jsquizScreen");
const resultScreen = document.getElementById("resultScreen");
const startButton = document.getElementById("start");
const questionText = document.getElementById("questionPart");
const attemptingQtnSpan = document.getElementById("attemptingQtn");
const totalQtnSpan = document.getElementById("totalQtn");
const currentScoreSpan = document.getElementById("currentScore")
const answersContainer = document.getElementById("jsAnswers");
const progressBar = document.getElementById("progressBar");
const finalScoreSpan = document.getElementById("resultScore");
const maxScoreSpan = document.getElementById("totalScore");
const resultMsg = document.getElementById("msgBasedOnScore");
const restartBtn = document.getElementById("jsRestart");

const questionsList = [
    {
        question: "Which planet in our solar system is known as the 'Red Planet'?",
        answers : [
            {text: "Venus", correct:false},
            {text: "Earth", correct:false},
            {text: "Mars", correct:true},
            {text: "Jupiter", correct:false}
        ]
    },
    {
        question: "What is the longest river in the world?",
        answers : [
            {text: "Amazon", correct:false},
            {text: "Mississippi", correct:false},
            {text: "Nile", correct:true},
            {text: "Yangtze", correct:false}
        ]
    },
    {
        question: "What gas is used to extinguish fires?",
        answers : [
            {text: "Oxygen", correct:false},
            {text: "Nitogen", correct:true},
            {text: "Carbondioxide", correct:false},
            {text: "Hydrogen", correct:false}
        ]
    },
    {
        question: "In which year did the Great October Socialist Revolution take place?",
        answers : [
            {text: "1923", correct:false},
            {text: "1914", correct:false},
            {text: "1920", correct:false},
            {text: "1917", correct:true}
        ]
    },
    {
        question: "What is the national symbol of Australia?",
        answers : [
            {text: "Kangaroo", correct:true},
            {text: "Koala", correct:false},
            {text: "Emu", correct:false},
            {text: "Crocodile", correct:false}
        ]
    },
    {
        question: "Which of the following planets is not a gas giant?",
        answers : [
            {text: "Jupiter", correct:false},
            {text: "Mars", correct:true},
            {text: "Saturn", correct:false},
            {text: "Uranus", correct:false}
        ]
    },
    {
        question: "Who wrote the novel 'War and Peace'?",
        answers : [
            {text: "Anton_Chekhov", correct:false},
            {text: "Fyodor_Dostoevsky", correct:false},
            {text: "Leo_Tolsto", correct:true},
            {text: "Ivan_Turgenev", correct:false}
        ]
    }
];
totalQtnSpan.textContent = questionsList.length;
maxScoreSpan.textContent = questionsList.length;

let currentQuestionIndex =0;
let currentScore = 0;
let answerDisabled = false;
const totalQuestions = questionsList.length;
startButton.addEventListener("click", startQuiz);
function startQuiz(){
    startScreen.classList.remove("active");
    quizScreen.classList.add("active");

    currentQuestionIndex=0;
    currentScore=0;
    currentScoreSpan.textContent=0;
    showQuestion()
}
function showQuestion(){
    answerDisabled = false;

    const currentQuestion = questionsList[currentQuestionIndex];
    questionText.textContent = currentQuestion.question;

    attemptingQtnSpan.textContent = currentQuestionIndex +1;

    const progressPercent = (currentQuestionIndex / questionsList.length) *100;
    progressBar.style.width = progressPercent + "%";

    answersContainer.innerHTML="";
    currentQuestion.answers.forEach((answer) => {
        const indiButton = document.createElement("button");
        indiButton.textContent = answer.text;
        indiButton.classList.add("answerBtn");
        answersContainer.appendChild(indiButton);   
        indiButton.dataset.correct=answer.correct;
        indiButton.addEventListener("click", selectAnswer)
    });
};
function selectAnswer(event){
    if(answerDisabled) return
    answerDisabled = true;
    const selectedButton = event.target;
    const isCorrect = selectedButton.dataset.correct === "true";
    if(isCorrect){
        selectedButton.classList.add("correct");
    }else{
        selectedButton.classList.add("incorrect");
        const correctBtn = Array.from(answersContainer.children).find(child => child.dataset.correct==="true");
        if(correctBtn){
            correctBtn.classList.add("correct");
        };
    }
    if(isCorrect){
        currentScore++;
        currentScoreSpan.textContent = currentScore;
    };
    setTimeout(() => {
        currentQuestionIndex++;
        if(currentQuestionIndex<questionsList.length){
            showQuestion();
        }else{
            showResultScreen();
        }
    },1000)
};
function showResultScreen(){
    quizScreen.classList.remove("active");
    resultScreen.classList.add("active");
    finalScreen();
}
function finalScreen(){
    maxScoreSpan.textContent = questionsList.length;
    finalScoreSpan.textContent = currentScore;
    if(currentScore>0 && currentScore<3){
        resultMsg.textContent = "Keep studying! you'll get better.";
    }else if(currentScore>=3 && currentScore<5){
        resultMsg.textContent = "Nice Try! Hope you'll do better next time.";
    }else if(currentScore>=5 && currentScore<7){
        resultMsg.textContent = "Good job! Almost there.";
    }else{
        resultMsg.textContent = "Perfect! You made it.";
    }
}
restartBtn.addEventListener("click", () =>{
    resultScreen.classList.remove("active");
    startQuiz();
});