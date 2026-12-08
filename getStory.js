const fs = require('node:fs');
const path = require('node:path');

function getStory(filePath = './adventure.json') {
    
    const fullPath = path.resolve(__dirname, filePath);

    try {

        const rawData = fs.readFileSync(fullPath, 'utf-8');
        const story = JSON.parse(rawData);

        return story;
        
    } catch (error) {
       //à faire ajouter les v"rifications du json
    }
}

module.exports = getStory;