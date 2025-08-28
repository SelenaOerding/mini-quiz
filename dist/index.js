"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const node_readline_1 = __importDefault(require("node:readline"));
const rl = node_readline_1.default.createInterface({
    input: process.stdin,
    output: process.stdout,
});
function ask(rl, prompt) {
    return new Promise((resolve) => rl.question(prompt + " ", resolve));
}
// funktion för att kolla svaren
function checkAnswer(q, userAnswer) {
    return userAnswer.trim().toLowerCase() === q.answer.trim().toLowerCase();
}
async function main() {
    const questions = [
        { text: "Vad heter Selena i efternamn?", answer: "Oerding" },
        { text: "Vilken stad bor Selena i?", answer: "Stockholm" },
        { text: "När är Selena född?", answer: "2001" },
        { text: "Har Selena dubbla medborgarskap?", answer: "Ja" },
    ];
    let score = 0;
    for (const q of questions) {
        const userAnswer = await ask(rl, q.text);
        if (checkAnswer(q, userAnswer)) {
            console.log("Rätt!");
            score++;
        }
        else {
            console.log("Fel!");
        }
    }
    console.log(`Du fick ${score} av ${questions.length} rätt!`);
    rl.close();
}
main();
