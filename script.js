let flashcards = [
    { question: "What is HTML?", answer: "HTML stands for HyperText Markup Language" },
    { question: "What is CSS?", answer: "CSS stands for Cascading Style Sheets" }
];

let currentIndex = 0;

const questionEl = document.getElementById("question");
const answerEl = document.getElementById("answer");

function showCard() {
    questionEl.textContent = flashcards[currentIndex].question;
    answerEl.textContent = flashcards[currentIndex].answer;
    answerEl.classList.add("hidden");
}

function toggleAnswer() {
    answerEl.classList.toggle("hidden");
}

function nextCard() {
    currentIndex = (currentIndex + 1) % flashcards.length;
    showCard();
}

function prevCard() {
    currentIndex =
        (currentIndex - 1 + flashcards.length) % flashcards.length;
    showCard();
}

function addCard() {
    const q = document.getElementById("newQuestion").value;
    const a = document.getElementById("newAnswer").value;

    if (q && a) {
        flashcards.push({ question: q, answer: a });
        document.getElementById("newQuestion").value = "";
        document.getElementById("newAnswer").value = "";
        currentIndex = flashcards.length - 1;
        showCard();
    }
}

function editCard() {
    const q = prompt("Edit Question", flashcards[currentIndex].question);
    const a = prompt("Edit Answer", flashcards[currentIndex].answer);

    if (q && a) {
        flashcards[currentIndex] = { question: q, answer: a };
        showCard();
    }
}

function deleteCard() {
    if (flashcards.length > 1) {
        flashcards.splice(currentIndex, 1);
        currentIndex = 0;
        showCard();
    }
}

showCard();