alert("این سایت توسط آتیلا درست شده است هرگونه کلاهبرداری پیگرد قانونی دارد!");
const noButton = document.querySelector(".no-button");
const yesButton = document.querySelector(".yes-button");
let yesSize = 22;
let noSize = 22;
noButton.addEventListener("click", function() {
    yesSize += 30;
    noSize -= 3;

    yesButton.style.fontSize = yesSize + "px";
    noButton.style.fontSize = noSize + "px";
});yesButton.addEventListener("click", function() {
    window.location.href = "page2.html";
});