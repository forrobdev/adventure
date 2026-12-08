const readline = require('node:readline/promises');
const { stdin: input, stdout: output } = require('node:process');
const { storyTell, askQuestion } = require('./ui');

async function main() {
    const rl = readline.createInterface({ input, output });

    const scene = {
        text: "Vous êtes sur une île deserte sans eau ni nourriture. Vous semblez affamé.",
        choices: [
            {
                text: "Entrer courageusement dans la grotte",
                proba: 3,
                goTo: "attaque_troll"
            },
            {
                text: "Faire demi-tour et retourner coder votre projet",
                goTo: "fin_abandon"
            }
        ]
    };

    storyTell(scene);
    const answer = await askQuestion(rl, scene.choices.length);
    console.log("Résultat renvoyé par askQuestion :", answer);

    rl.close();
}




main()