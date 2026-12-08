const readline = require('node:readline/promises');
const { stdin: input, stdout: output } = require('node:process');
const { storyTell, askQuestion, throwDice } = require('./ui');
const getStory = require('./getStory');
const getInventory = require('./inventory');

async function main() {
    const rl = readline.createInterface({ input, output });


    const inventory = getInventory('./inventory.yaml');

    const story = getStory('./adventure.json');



    let currentSceneId = story.starting_scene;

    while (true) {
        
    
        const currentScene = story.scenes[currentSceneId];

        storyTell(currentScene);

        const answer = await askQuestion(rl, currentScene.choices.length);

        if (answer === 'quit') {
            console.log('Partie quittée.');
            break;
        }

        // console.log(answer)

        const selectedChoice = currentScene.choices[answer];

        if (selectedChoice.proba) {
            let proba = selectedChoice.proba

            let random = Math.floor(Math.random() * 6) +1
            if (random <= proba) {
                await throwDice(proba, selectedChoice.text, true)
            } else {
                await throwDice(proba, selectedChoice.text, false)
            }

            currentSceneId = win ? selectedChoice.goTo : selectedChoice.goToFail;

        } else {
            currentSceneId = selectedChoice.goTo;
        }

    }

    rl.close();
}




main()