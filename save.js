const fs = require('node:fs');
const path = require('node:path');
const { XMLParser } = require('fast-xml-parser');

function getSaves(savesDir = './saves') {
    const fullDirPath = path.resolve(__dirname, savesDir);
    const parser = new XMLParser();
    const saves = [];

    const files = fs.readdirSync(fullDirPath);

    for (const file of files) {
        if (!file.endsWith('.xml')) {
            continue;
        }

        const filePath = path.join(fullDirPath, file);
        const saveName = path.basename(file, '.xml');

        try {
            const rawXml = fs.readFileSync(filePath, 'utf-8');
            const parsedData = parser.parse(rawXml);
            const saveData = parsedData.save || parsedData;

            saves.push({
                name: saveName,
                ...saveData
            });
        } catch (error) {
            console.error("Erreur getSaves", error.message);
        }
    }

    return saves;
}

module.exports = getSaves;