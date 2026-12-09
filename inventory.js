const fs = require('node:fs');
const path = require('node:path');
const YAML = require('yaml');
const getStory = require('./getStory');

function getInventory(filePath = './inventory.yaml') {
    const fullPath = path.resolve(__dirname, filePath);

    try {
        const rawData = fs.readFileSync(fullPath, 'utf-8');
        const data = YAML.parse(rawData);
        return data.inventory || [];
        
    } catch (error) {
        console.error("Erreur getInventoru", error.message);
    }
}

function addItem(itemId, quantity = 1 , filePath = './inventory.yaml') {
    const fullPath = path.resolve(__dirname, filePath);
    const story = getStory('./adventure.json');

    const itemName = story.objects[itemId];

    const inventory = getInventory(filePath);
    const existingItem = inventory.find((el) => el.id === itemId);

    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        inventory.push({
            id: itemId,
            name: itemName,
            quantity: quantity
        });
    }

    const yamlContent = YAML.stringify({ inventory });
    fs.writeFileSync(fullPath, yamlContent, 'utf-8');

    return inventory;
}

module.exports = { getInventory, addItem }