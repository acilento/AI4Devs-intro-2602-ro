const input = document.getElementById("textInput");
const button = document.getElementById("reverseBtn");
const result = document.getElementById("result");

input.addEventListener("input", function () {
    const value = input.value;

    // Enable button only if 3 or more characters
    button.disabled = value.length < 3;

    // Show reversed string in real time
    result.textContent = value.split("").reverse().join("");
});

function reverseString() {
    const value = input.value;
    const reversed = value.split("").reverse().join("");
    result.textContent = reversed;
}