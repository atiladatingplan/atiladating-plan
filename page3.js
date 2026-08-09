const title = document.querySelector("h1");
const itemsButton = document.querySelector(".items-button");
const places = document.querySelector(".place-choices");

setTimeout(function() {
    title.style.position = "absolute";
    title.style.top = "20px";

    itemsButton.style.display = "block";
}, 1000);

itemsButton.addEventListener("click", function() {
    itemsButton.style.display = "none";

    places.style.display = "flex";
    places.style.flexDirection = "row";
    places.style.flexWrap = "wrap";
    places.style.justifyContent = "center";
});

const placeButtons = document.querySelectorAll(".place-choices button");

placeButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        if (button.textContent.includes("پارک")) {

            button.style.backgroundColor = "green";

            setTimeout(function() {
                window.location.href = "page4.html";
            }, 1000);

        } else {

            alert("به دلیل هزینه بالای دیت، این آیتم محدود می‌باشد.");

            button.style.backgroundColor = "red";

            if (!button.textContent.includes("🔒")) {
                button.textContent += " 🔒";
            }
        }

    });

});