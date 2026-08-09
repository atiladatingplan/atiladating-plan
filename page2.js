const choices = document.querySelector(".choices");
const whatButton = document.querySelector(".what-button");

choices.style.display = "none";

whatButton.addEventListener("click", function() {
    whatButton.style.display = "none";
    choices.style.display = "flex";
});

const carChoice = document.querySelector(".car-choice");

carChoice.addEventListener("click", function() {
    alert("این گزینه هنوز برای شما امکان پذیر نمیباشد.");
    carChoice.style.backgroundColor = "red";
    carChoice.textContent = "🚗 با ماشین بریم 🔒";
});

const motorChoice = document.querySelector(".motor-choice");

motorChoice.addEventListener("click", function() {
    alert("این گزینه هنوز برای شما امکان پذیر نمیباشد.");
    motorChoice.style.backgroundColor = "red";
    motorChoice.textContent = "🏍️ با موتور بریم 🔒";
});

const walkChoice = document.querySelector(".walk-choice");

walkChoice.addEventListener("click", function() {
    walkChoice.style.backgroundColor = "green";

    setTimeout(function() {
        window.location.href = "page3.html";
    }, 1000);
});