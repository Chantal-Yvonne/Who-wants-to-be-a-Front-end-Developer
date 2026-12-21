const userInput = document.getElementById("user-input");
const startButton = document.getElementById("start-btn");
const welcomeScreen = document.getElementById("welcome-screen");
const gameScreen = document.getElementById("game-screen");


startButton.addEventListener("click",function(){
    const userName = userInput.value.trim();

    if (userName === ""){
            alert("Please enter your name");
    }else {
            welcomeScreen.classList.add("hidden");
            gameScreen.classList.remove("hidden");

    }
});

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

console.log(questions[1].question);
console.log(questions[0].options[2]);
console.log(questions[1].answer);
