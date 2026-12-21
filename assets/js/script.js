const startButton = document.getElementById("start-btn");
const welcomeScreen = document.getElementById("welcome-screen");
const gameScreen = document.getElementById("game-screen");
const questionText = document.getElementById("question-text");
const answerOptions = document.getElementById("answer-options");
const answerFeedback = document.getElementById("answer-feedback")

// Hide Home screen when start button gets clicked. 
startButton.addEventListener("click",function(){
    welcomeScreen.classList.add("hidden");
    gameScreen.classList.remove("hidden");
});

// Quiz questions
const questions = [
        {
                question:"What does HTML stand for?",
                options:[
                        "HyperText Markup Language",
                        "HighTech Modern Language",
                        "HyperTransfer Main Language",
                        "HomeTool Markup Language"
                 ],
                 answer:0
        },
            {
        question: "Which language is used to style web pages?",
        options: [
            "HTML",
            "JavaScript",
            "CSS",
            "Python"
        ],
        answer: 2
    }

]

let currentQuestionIndex = 0;

const currentQuestion = questions[currentQuestionIndex];
questionText.textContent = currentQuestion.question;

// Create the buttons
for(let i = 0; i < currentQuestion.options.length; i++){
let answerBtn = document.createElement("button");
answerBtn.textContent = currentQuestion.options[i];
answerBtn.classList.add("answer-btn")

answerOptions.appendChild(answerBtn);

// Check the answer of the clicked button
answerBtn.addEventListener("click",function(){
    // highlight the selected answer
    answerBtn.classList.add("selected");

    if (i === currentQuestion.answer){
        answerFeedback.textContent = "Correct!";
    }else {
        answerFeedback.textContent = "Incorrect!";
    }

    // Disable all buttons
    let allButtons = answerOptions.querySelectorAll("button");

    for (let j = 0; j < allButtons.length; j++) {
        allButtons[j].disabled = true;
    }

});

}