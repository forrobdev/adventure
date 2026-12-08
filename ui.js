function storyTell(story) {
    console.log("\n----------------------------------------");
    console.log(story.text);
    console.log("");

    if (story.choices) {

        let choices = story.choices

        for (let i = 0 ; i < choices.length ; i ++) {

            if (choices[i].proba > 0) {
                console.log(i+1 + ". " + choices[i].text + " \x1b[3m· " + choices[i].proba + "/6 de réussir\x1b[0m")
            } else {
                console.log(i+1 + ". " + choices[i].text)
            }
            
        }
    }
}

async function askQuestion(rl, nbMax) {
  while (true) {
    const answer = await rl.question('\nQue choisissez-vous ? (numéro, "save" ou "quit") : ');
    const clean = answer.trim().toLowerCase();

    if (clean === 'save' || clean === 'quit') {
      return clean;
    }


    const number = Number.parseInt(clean, 10);
    if (!Number.isNaN(number) && number >= 1 && number <= nbMax) {
      return number - 1;
    }

    console.log(`Choix invalide. Entrez un nombre entre 1 et ${nbMax}.`);
  }
}

module.exports = {
    storyTell,
    askQuestion
};