function storyTell(story, inventory, stats, objects) {
  console.clear();
  
  if (inventory) {
    showInventory(inventory)
  }

  const lstats = {
    hunger : 78,
    thirst : 26,
    hot : 98,
    life : 100
  }

  showPlayerStats(lstats)

  console.log("----------------------------------------");
  console.log(story.text);
  console.log("");

  if (story.choices) {

    let choices = story.choices

    for (let i = 0 ; i < choices.length ; i ++) {

      let addInventory = ""

      if (choices[i].inventory) {
        addInventory = `\x1b[96m\x1b[1m + 1x ${objects[choices[i].inventory]}\x1b[0m`

      }

      if (choices[i].bonus) {

        const bonusItem = inventory.find((element) => element.id === choices[i].bonus.object);

        if (bonusItem) {
          console.log(i+1 + ". " + choices[i].text + " \x1b[36m· \x1b[9m" + choices[i].proba + "/6\x1b[29m " + choices[i].bonus.newProba + "/6 de réussir grâce à votre \x1b[1m" + bonusItem.name + "\x1b[0m" + addInventory)
        } else {
          console.log(i+1 + ". " + choices[i].text + " \x1b[36m· " + choices[i].proba + "/6 de réussir\x1b[0m" + addInventory)

        }

      } else if (choices[i].proba > 0) {
        console.log(i+1 + ". " + choices[i].text + " \x1b[36m· " + choices[i].proba + "/6 de réussir\x1b[0m" + addInventory)
      } else {
        console.log(i+1 + ". " + choices[i].text + addInventory)
      }
        
    }
  }
}

function showInventory(inventory) {
  // console.log("-----")
  console.log("Inventaire")
  inventory.forEach(element => {
    console.log(element.quantity + "x " + element.name)
  });
}

function showPlayerStats(stats) {
  console.log("---")
  console.log("Statistiques")
  console.log("🍔 " + colorText(stats.hunger + "%") + "  " + "💧 " + colorText(stats.thirst + "%") + "  " + "🥵 " + colorText(stats.hot + "%") + "   " + "❤️ " + colorText(stats.life + "%"))
  // console.log("💧  " + colorText(stats.thirst + "%"))
  // console.log("🥵  " + colorText(stats.hot + "%"))
  // console.log("❤️  " + colorText(stats.life + "%"))
}

function colorText (text) {

  const parsedText = parseInt(text)

  if (parsedText >= 80) {
    return "\x1b[92m" + text + "\x1b[0m"
  } else if (parsedText >= 25) {
    return "\x1b[93m" + text + "\x1b[0m"
  } else if (parsedText >= 0) {
    return "\x1b[91m" + text + "\x1b[0m"
  } else {
    return text
  }
}


async function askQuestion(rl, nbMax, menu = false) {
  while (true) {
    let question = '\nQue choisissez-vous ? (numéro, "save" ou "quit") : '

    if (menu) {
      question = '\nQue souhaitez-vous faire ? '
    }

    const answer = await rl.question(question)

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


function showMenu(story) {
  console.clear();
  console.log(story.title)
  console.log(story.description)
  console.log("Écrit par " + story.author)
  console.log("\n")
  console.log("1. Commencer une nouvelle partie")
  console.log("2. Charger une sauvegarde")
  console.log("3. Quitter")
}

function showSaves(story, saves, wannaSave = false) {
  console.clear();
  console.log(story.title)
  console.log("\n")

  if (wannaSave) {
    console.log("Où souhaitez-vous sauvegarder ?")
  } else {
    console.log("Charger une sauvegarde")
  }
  


  console.log("--------\n")
  // console.log(saves)
  
  if (saves) {

    for (let i = 0 ; i < saves.length ; i ++) {
      console.log(i + 1 + ". " + saves[i].name)
    }

    console.log(saves.length+1 + ". Revenir en arrière")

  } else {

    console.log("Aucune sauvegarde pour le moment. Sauvegardez votre partie à tout moment en tapant \x1b[96m\x1b[1msave\x1b[0m.")
    console.log("1. Revenir en arrière")

  }
  
  if (wannaSave) {
    if (saves) {
      console.log(saves.length+2 + ". Créer une nouvelle sauvegarde")
    } else {
      console.log("2. + Créer une nouvelle sauvegarde")
    }
  }
  
}

module.exports = {
    storyTell,
    askQuestion,
    throwDice,
    showMenu,
    showSaves
};