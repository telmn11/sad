
// AI-generated JavaScript for the AI-enhanced version.

// Back to top button
const backToTop = document.createElement("button");

backToTop.textContent = "↑";
backToTop.className = "back-to-top";
backToTop.setAttribute("aria-label", "Back to top");

document.body.appendChild(backToTop);

window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
        backToTop.classList.add("visible");
    } else {
        backToTop.classList.remove("visible");
    }
});

backToTop.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});


// Chess survey
const chessForm = document.getElementById("chess-form");

if (chessForm) {
    chessForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const message = document.getElementById("form-message");

        if (name === "") {
            message.textContent = "Please enter your name.";
            return;
        }

        message.textContent =
            "Thank you, " + name + "! Your survey was completed successfully.";

        chessForm.reset();
    });
}


// Strategy quiz
const quizOptions = document.querySelectorAll(".quiz-option");
const quizFeedback = document.getElementById("quiz-feedback");

if (quizOptions.length > 0 && quizFeedback) {

    quizOptions.forEach(function (option) {

        option.addEventListener("click", function () {

            const isCorrect = option.dataset.correct === "true";

            if (isCorrect) {
                quizFeedback.textContent =
                    "Correct! Controlling the center gives pieces more space and movement.";
            } else {
                quizFeedback.textContent =
                    "Not quite. Try again!";
            }

        });

    });

}


// Add current year to footer if needed
const currentYear = new Date().getFullYear();
document.querySelectorAll(".site-footer p").forEach(function (footerText) {
    footerText.setAttribute("title", "Website updated " + currentYear);
});
