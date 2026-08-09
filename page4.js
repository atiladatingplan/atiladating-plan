const title = document.querySelector("h1");

const dateButton = document.querySelector(".date-button");

const dateSelection = document.querySelector(".date-selection");

const dayButtons = document.querySelectorAll(".days button");

const timeButtons = document.querySelectorAll(".times button");

const confirmButton = document.querySelector(".confirm-button");

const confirmationMessage = document.querySelector(".confirmation-message");

let selectedDay = null;
let selectedTime = null;

// بعد از یک ثانیه
setTimeout(function () {

    title.style.position = "absolute";
    title.style.top = "20px";

    dateButton.style.display = "block";

}, 1000);

// باز کردن انتخاب روز و ساعت
dateButton.addEventListener("click", function () {

    dateButton.style.display = "none";

    dateSelection.style.display = "block";

});

// بررسی انتخاب روز و ساعت
function checkSelection() {

    if (selectedDay !== null && selectedTime !== null) {

        confirmButton.style.display = "block";

    } else {

        confirmButton.style.display = "none";

    }

}

// انتخاب روز
dayButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        dayButtons.forEach(function (item) {
            item.classList.remove("selected");
        });

        button.classList.add("selected");

        selectedDay = button.textContent.trim();

        checkSelection();

    });

});

// انتخاب ساعت
timeButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        timeButtons.forEach(function (item) {
            item.classList.remove("selected");
        });

        button.classList.add("selected");

        selectedTime = button.textContent.trim();

        checkSelection();

    });

});

// تأیید انتخاب
confirmButton.addEventListener("click", function () {

    if (selectedDay === null || selectedTime === null) {
        return;
    }

    confirmationMessage.textContent =
        "❤️ دیت شما برای " +
        selectedDay +
        " ساعت " +
        selectedTime +
        " تنظیم شد!";

    confirmButton.style.display = "none";

});const shareButton =
    document.getElementById("shareButton");

shareButton.addEventListener("click", async function () {

    const shareData = {
        title: "قرارمون ❤️",
        text: "یه سایت برات دارم 😄❤️",
        url: window.location.href
    };

    try {

        if (navigator.share) {

            await navigator.share(shareData);

        } else {

            await navigator.clipboard.writeText(
                window.location.href
            );

            alert(
                "📋 لینک سایت کپی شد! حالا می‌تونی برای هر کسی که خواستی بفرستی ❤️"
            );

        }

    } catch (error) {

        console.log("اشتراک‌گذاری لغو شد.");

    }

});


