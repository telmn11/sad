
// AI-generated with help from ChatGPT

let currentPage = window.location.pathname.split("/").pop();

if (currentPage === "") {
    currentPage = "index.html";
}

let navLinks = document.querySelectorAll("nav a");

navLinks.forEach(function(link) {
    if (link.getAttribute("href") === currentPage) {
        link.classList.add("active");
    }
});

let chessForm = document.getElementById("chess-form");

if (chessForm) {
    chessForm.addEventListener("submit", function(event) {
        event.preventDefault();

        let name = document.getElementById("name").value;

        document.getElementById("form-message").textContent =
            "Thank you, " + name + "! Your form was submitted successfully.";

        chessForm.reset();
    });
}
