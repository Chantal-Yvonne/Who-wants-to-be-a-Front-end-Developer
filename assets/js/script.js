const startButton = document.getElementById("start-btn");
const welcomeScreen = document.getElementById("welcome-screen");
const gameScreen = document.getElementById("game-screen");
const questionText = document.getElementById("question-text");
const answerOptions = document.getElementById("answer-options");
const answerFeedback = document.getElementById("answer-feedback");
const prizeLevels = document.querySelectorAll(".prize-ladder li");

// Hide Home screen when start button gets clicked. 
startButton.addEventListener("click",function(){
    welcomeScreen.classList.add("hidden");
    gameScreen.classList.remove("hidden");

    displayQuestion();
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
let currentPrizeLevel = 14;


// Highlight the 1st level when the game starts.
prizeLevels[currentPrizeLevel].classList.add("active");


function displayQuestion(){
const currentQuestion = questions[currentQuestionIndex];
questionText.textContent = currentQuestion.question;

answerOptions.innerHTML = "";
answerFeedback.textContent = "";


// Create the buttons
for(let i = 0; i < currentQuestion.options.length; i++){
let answerBtn = document.createElement("button");
answerBtn.textContent = currentQuestion.options[i];
answerBtn.classList.add("answer-btn")

answerOptions.appendChild(answerBtn);

// Check the answer of the clicked button
answerBtn.addEventListener("click",function(){
    // Highlight the selected answer
    answerBtn.classList.add("selected");

     // Disable all buttons
    let allButtons = answerOptions.querySelectorAll("button");

    for (let j = 0; j < allButtons.length; j++) {
        allButtons[j].disabled = true;
    }

    if (i === currentQuestion.answer){
        answerFeedback.textContent = "Correct!";
        
        currentQuestionIndex++

    if(currentQuestionIndex < questions.length){
        // Remove the previous highlight
        prizeLevels[currentPrizeLevel].classList.remove("active");

        // Move to the next prize level
        currentPrizeLevel--

        // Highlight the new prize level
        prizeLevels[currentPrizeLevel].classList.add("active");
        displayQuestion();

    }else {
       endGame("Quiz Completed!");
    }
    
    }else {
       endGame("Game Over!");
    }

    

});

}

}

// Game over function
function endGame(message){
    let developerRank = getDeveloperRank();
        let finalPrize = prizeLevels[currentPrizeLevel].textContent;
    answerFeedback.textContent = message + " You reached " + finalPrize + ". Your rank: " + developerRank;
}

// Game Ranking
function getDeveloperRank(){
    let levelReached = 15 - currentPrizeLevel;

    if (levelReached <= 4){
        return "Code Explorer";
    }else if (levelReached <= 9){
        return "Code Beginner";
    }else if (levelReached <= 14){
        return "Junior Developer";
    }else {
        return "Frontend Developer";
    }
}


function restartGame(){

}