function storyTell(story, inventory) {
  console.clear();
  
  if (inventory.length > 0) {
    showInventory(inventory)
  }

  console.log("----------------------------------------");
  console.log(story.text);
  console.log("");

  if (story.choices) {

    let choices = story.choices

    for (let i = 0 ; i < choices.length ; i ++) {

      if (choices[i].bonus) {

        const bonusItem = inventory.find((element) => element.id === choices[i].bonus.object);

        if (bonusItem) {
          console.log(i+1 + ". " + choices[i].text + " \x1b[36m· \x1b[9m" + choices[i].proba + "/6\x1b[29m " + choices[i].bonus.newProba + "/6 de réussir grâce à votre \x1b[1m" + bonusItem.name + "\x1b[0m")
        } else {
          console.log(i+1 + ". " + choices[i].text + " \x1b[36m· " + choices[i].proba + "/6 de réussir\x1b[0m")

        }

      } else if (choices[i].proba > 0) {
        console.log(i+1 + ". " + choices[i].text + " \x1b[36m· " + choices[i].proba + "/6 de réussir\x1b[0m")
      } else if (choices[i].proba === 0) {
        console.log(i+1 + ". " + choices[i].text + " \x1b[91m· 0/6 de réussir\x1b[0m")
      } else {
        console.log(i+1 + ". " + choices[i].text)
      }
        
    }
  }
}

function showInventory(inventory) {
  console.log("-----")
  console.log("Inventaire\n")
  inventory.forEach(element => {
    console.log(element.quantity + "x " + element.name)
  });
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

async function throwDice(proba, choice, win) {
  return new Promise((resolve) => {
    console.clear();
    console.log("\n----------------------------------------\x1b[1m \x1b[96m");
    console.log(choice + "\x1b[0m")
    if (proba > 1) {
      console.log("Vous avez " + proba + " chances sur 6 de réussir cette action")
    } else {
      console.log("Vous avez " + proba + " chance sur 6 de réussir cette action")
    }
    

    const interval = setInterval(() => {
      process.stdout.write("-");
    },50)

    setTimeout(() => {
      clearInterval(interval)
      if(win) {
        console.log("\x1b[1m \x1b[92m")
        console.log("Super !\x1b[0m")
        console.log("Vous avez réussi !")
      } else {
        console.log("\x1b[1m \x1b[91m")
        console.log("Oups !\x1b[0m")
        console.log("Vous n'avez pas réussi.")
      }

      setTimeout(() => {
        resolve()
      }, 1500)

    }, 2050)
  })

}

module.exports = {
    storyTell,
    askQuestion,
    throwDice
};