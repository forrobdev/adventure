const readline = require('node:readline/promises');
const { stdin: input, stdout: output } = require('node:process');
const { storyTell, askQuestion, throwDice, showMenu, showSaves } = require('./ui');
const getStory = require('./getStory');
const { getInventory, addItem }= require('./inventory');
const getSaves = require('./save');


async function main() {
    const rl = readline.createInterface({ input, output });

    const story = getStory('./adventure.json');

    const objects = story.objects

    const saves = getSaves('./saves')

    let currentSceneId = story.starting_scene;

    let step = "menu"

    while (true) {
        const inventory = getInventory('./inventory.yaml');
        
        if (step === "menu") {

            showMenu(story)

            const answer = await askQuestion(rl, 3, true);

            if (answer === 2) {
                console.clear()
                console.log('À bientôt !');
                break;
            } else if (answer === 1) {
                step = "saves"
            } else if (answer === 0) {
                step = "game"
            }

        } else if (step === "saves") {
            showSaves(story,saves)

            const answer = await askQuestion(rl, saves.length + 1, true);

            if (answer === saves.length) {
                step = "menu"
            } else {

            }

        } else if (step === "wannaSave") {
            showSaves(story,saves, true)

            const answer = await askQuestion(rl, saves.length + 1, true);

            if (answer === saves.length) {
                step = "menu"
            } else {

            }

        } else {
            const currentScene = story.scenes[currentSceneId];

            storyTell(currentScene, inventory, 0, objects);

            const answer = await askQuestion(rl, currentScene.choices.length);

            if (answer === 'quit') {
                console.log('À bientôt !')
                break
            } else if (answer === 'save') {
                step = "wannaSave"
            } else {
                const selectedChoice = currentScene.choices[answer];

                if (selectedChoice.proba) {

                    let proba = selectedChoice.proba

                    if (selectedChoice.bonus) {
                        proba = selectedChoice.bonus.newProba
                    }

                    let random = Math.floor(Math.random() * 6) + 1

                    let win = random <= proba

                    await throwDice(proba, selectedChoice.text, win)

                    currentSceneId = win ? selectedChoice.goTo : selectedChoice.goToFail;

                } else {

                    if (selectedChoice.inventory) {
                        addItem(selectedChoice.inventory, 1)
                    }


                    currentSceneId = selectedChoice.goTo;
                }
            }
            
        }
    
        

    }

    rl.close();
}




main()