const fs = require('node:fs');
const path = require('node:path');
const YAML = require('yaml');

function getInventory(filePath = './inventory.yaml') {
    const fullPath = path.resolve(__dirname, filePath);

    try {
        const rawData = fs.readFileSync(fullPath, 'utf-8');
        const data = YAML.parse(rawData);
        return data.inventory || [];
        
    } catch (error) {
        console.error(`Erreur lors du chargement de "${filePath}" :`, error.message);
    }
}

module.exports = getInventory;