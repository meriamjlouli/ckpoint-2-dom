const questionBlocks = document.querySelectorAll(".question-block");
const questionNumber = document.querySelector(".question-number");
const scoreElement = document.getElementById("score");
const nextButton = document.getElementById("next");
const quizContent = document.querySelector(".quiz-content");

let currentIndex = 0;
let score = 0;
let selectedButton = null;

questionBlocks.forEach((block) => {
    const buttons = block.querySelectorAll(".answer");
    buttons.forEach((button) => {
    button.addEventListener("click", () => {
        buttons.forEach((btn) => btn.classList.remove("selected"));
        button.classList.add("selected");
        selectedButton = button;
    });
});
});

nextButton.addEventListener("click", () => {
    if (currentIndex >= questionBlocks.length) {
    currentIndex = 0;
    score = 0;
    scoreElement.textContent = "Score: 0";
    questionNumber.textContent = "Question 1";
    nextButton.textContent = "Next";
    const resultMessage = document.getElementById("result-message");
    if (resultMessage) resultMessage.remove();
    questionBlocks.forEach((block, index) => {
        block.style.display = index === 0 ? "block" : "none";
        block.querySelectorAll(".answer").forEach((btn) => {
        btn.classList.remove("selected");
    });
    });
    return;
}

if (!selectedButton) {
    alert("Veuillez sélectionner une réponse avant de continuer.");
    return;
}
if (selectedButton.dataset.correct === "true") {
    score++;
    scoreElement.textContent = `Score: ${score}`;
}
questionBlocks[currentIndex].style.display = "none";
selectedButton = null;
currentIndex++;
if (currentIndex < questionBlocks.length) {
    questionBlocks[currentIndex].style.display = "block";
    questionNumber.textContent = `Question ${currentIndex + 1}`;
    if (currentIndex === questionBlocks.length - 1) {
        nextButton.textContent = "Finish";
    }
} else {
    questionNumber.textContent = "Completed";
    nextButton.textContent = "Restart";
    const resultMessage = document.createElement("h1");
    resultMessage.id = "result-message";
    resultMessage.classList.add("question");
    resultMessage.textContent = `Quiz terminé ! Votre score : ${score} / ${questionBlocks.length}`;
    quizContent.prepend(resultMessage);
}
});
