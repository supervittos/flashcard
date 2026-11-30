import './style.css';
type Flashcard = {
    question: string,
    answer: string
}

let cards: Flashcard[] = [
    { question: "Cosa sono le liste?", answer: "Le liste sono degli oggetti" },
    { question: "Chi è Madonna?", answer: "La regina del pop" }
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
    let actualCard: Flashcard;
    for (let index in cards) {
        actualCard = cards[index];
    }
    indexCurrentCard++;

}
console.log(showCard());