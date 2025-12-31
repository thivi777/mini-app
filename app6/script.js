// Element References
const hoverBox = document.getElementById("hoverBox");
const textInput = document.getElementById("textInput");
const myForm = document.getElementById("myForm");
const nameField = document.getElementById("nameField");
const formMessage = document.getElementById("formMessage");

// 1. Mouseover Effect
hoverBox.addEventListener("mouseover", () => {
    hoverBox.style.background = "#4c78ff";
    hoverBox.style.color = "#fff";
});

// 2. Mouseout Effect
hoverBox.addEventListener("mouseout", () => {
    hoverBox.style.background = "#f1f5ff";
    hoverBox.style.color = "#333";
});

// 3. Live Input Logging
textInput.addEventListener("input", () => {
    console.log(`Typing: ${textInput.value}`);
});

// 4. Submit With Validation
myForm.addEventListener("submit", (e) => {
    formMessage.textContent = "";
    formMessage.className = "form-msg";

    if (nameField.value.trim() === "") {
        e.preventDefault();
        formMessage.textContent = "Name cannot be empty!";
        formMessage.classList.add("error");
        return;
    }

    formMessage.textContent = "Form submitted successfully!";
    formMessage.classList.add("success");
});
