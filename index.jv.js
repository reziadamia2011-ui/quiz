function classifyNumber(n) {
    if (n > 0) {
        console.log("Positive");
    } else if (n < 0) {
        console.log("Negative");
    } else {
        console.log("Zero");
        return;
    }

    console.log(n % 2 === 0 ? "Even" : "Odd");
}

function checkAge(age) {
    if (age < 0 || age > 120) {
        console.log("Invalid age");
    } else if (age <= 12) {
        console.log("Child");
    } else if (age <= 17) {
        console.log("Teen");
    } else if (age <= 64) {
        console.log("Adult");
    } else {
        console.log("Senior");
    }
}

function analyzeText(text) {
    let vowelCount = 0;
    const vowels = "aeiou";

    for (let char of text.toLowerCase()) {
        if (vowels.includes(char)) vowelCount++;
    }

    const cleaned = text.toLowerCase().replaceAll(" ", "");
    const isPalindrome = cleaned === cleaned.split("").reverse().join("");

    console.log(text.length);
    console.log(vowelCount);
    console.log(isPalindrome);
}

function isPrime(n) {
    if (n < 2) return false;
    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) return false;
    }
    return true;
}

for (let i = 1; i <= 50; i++) {
    if (i % 15 === 0) {
        console.log("FizzBuzz");
    } else if (i % 3 === 0) {
        console.log("Fizz");
    } else if (i % 5 === 0) {
        console.log("Buzz");
    } else if (isPrime(i)) {
        console.log("Prime");
    } else {
        console.log(i);
    }
}

const user = {
    name: "Nugo",
    scores: [10, 20, 30, 40]
};

let sum = 0;
for (let score of user.scores) sum += score;
user.passed = sum / user.scores.length >= 25;
console.log(user);

const calc = (a, b, type) => ({
    add: a + b,
    sub: a - b,
    mul: a * b,
    div: b !== 0 ? a / b : "Invalid"
}[type] ?? "Invalid");

function validatePassword(password) {
    if (password.length < 8) return false;

    let hasNumber = false;
    let hasUppercase = false;

    for (let char of password) {
        if (char === " ") return false;
        if (char >= "0" && char <= "9") hasNumber = true;
        if (char >= "A" && char <= "Z") hasUppercase = true;
    }

    return hasNumber && hasUppercase;
}
