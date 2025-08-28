import readline from "node:readline";
import type { Interface } from "node:readline";

type Question = {
  text: string;
  answer: string;
};

const rl: Interface = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function ask(rl: Interface, prompt: string): Promise<string> {
  return new Promise((resolve) => rl.question(prompt + " ", resolve));
}

// funktion för att kolla svaren
function checkAnswer(q: Question, userAnswer: string): boolean {
  return userAnswer.trim().toLowerCase() === q.answer.trim().toLowerCase();
}

async function main() {
  const questions: Question[] = [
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
    } else {
      console.log("Fel!");
    }
  }

  console.log(`Du fick ${score} av ${questions.length} rätt!`);
  rl.close();
}

main();
