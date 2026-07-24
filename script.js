const password = document.getElementById("password");
const length = document.getElementById("length");
const uppercase = document.getElementById("uppercase");
const lowercase = document.getElementById("lowercase");
const numbers = document.getElementById("numbers");
const symbols = document.getElementById("symbols");
const generate = document.getElementById("generate");
const copy = document.getElementById("copy");

const upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lower = "abcdefghijklmnopqrstuvwxyz";
const number = "0123456789";
const symbol = "!@#$%^&*()_+{}[]<>?/";

generate.addEventListener("click", () => {

    let chars = "";

    if (uppercase.checked) chars += upper;
    if (lowercase.checked) chars += lower;
    if (numbers.checked) chars += number;
    if (symbols.checked) chars += symbol;

    if (chars === "") {
        alert("Select at least one option");
        return;
    }

    let result = "";

    for (let i = 0; i < Number(length.value); i++) {
        const randomIndex = Math.floor(Math.random() * chars.length);
        result += chars[randomIndex];
    }

    password.value = result;
});

copy.addEventListener("click", () => {

    if(password.value===""){
        alert("Generate password first");
        return;
    }

    navigator.clipboard.writeText(password.value);

    alert("Password Copied!");
});