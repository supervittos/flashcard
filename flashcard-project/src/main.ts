import './style.css';
type Flashcard = {
    question: string,
    answer: string
}

let cards: Flashcard[] = [
    { question: "Quando una relazione R è riflessiva?", answer: "Quando per ogni a in A vale (a,a) ∈ R." },
    { question: "Quando una relazione R è simmetrica?", answer: "Quando, se (a,b) ∈ R, allora anche (b,a) ∈ R." }
];
let indexCurrentCard: number = 0;
let isFlipped: boolean = false;

const questionInput = document.getElementById("question") as HTMLInputElement;
const answerInput = document.getElementById("answer") as HTMLInputElement;

const counter = document.getElementById("counter") as HTMLParagraphElement;
const cardtext = document.getElementById("card-text") as HTMLParagraphElement;

const prev = document.getElementById("prev") as HTMLButtonElement;
const next = document.getElementById("next") as HTMLButtonElement;
const flip = document.getElementById("flip") as HTMLButtonElement;
const add = document.getElementById("add") as HTMLButtonElement;


function showCard() {
    //recupera la carta corrente della lista. usando l'indice
    let actualCard: Flashcard = cards[indexCurrentCard];
    counter.textContent = `card ${indexCurrentCard + 1} of ${cards.length}`;
    let textToShow: string = "";
    if (!isFlipped) {
        textToShow = actualCard.question;
        cardtext.textContent = `${textToShow} `;
    }
    else {
        textToShow = actualCard.answer;
        cardtext.textContent = `${textToShow}`;
    }

}
next.addEventListener("click", () => {
    if (indexCurrentCard === cards.length - 1) {
        indexCurrentCard = 0;
        isFlipped = false;
        showCard();
    } else {
        indexCurrentCard++;
        isFlipped = false;
        showCard();
    }


})
prev.addEventListener("click", () => {
    if (indexCurrentCard > 0) {
        indexCurrentCard--;
        isFlipped = false;
        showCard();

    }

})

flip.addEventListener("click", () => {
    isFlipped = !isFlipped;
    showCard();
})
add.addEventListener("click", () => {
    let q: string = questionInput.value.trim();
    let a: string = answerInput.value.trim();
    if (q === "" || a === "") {
        return;
    }
    let newCard: Flashcard = { question: q, answer: a };
    cards.push(newCard);
    questionInput.value = "";
    answerInput.value = "";
    showCard();
    saveCards();

})

function saveCards() {
    localStorage.setItem("flashcards", JSON.stringify(cards));
}
function loadCards(): Flashcard[] {
    const saved = localStorage.getItem("flashcards");
    if (saved === null) {
        return [];
    }
    try {
        return JSON.parse(saved) as Flashcard[];
    } catch {
        return [];
    }
}

const moreCards: Flashcard[] = loadCards();
showCard();