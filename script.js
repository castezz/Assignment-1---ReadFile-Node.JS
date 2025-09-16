const fs = require('fs');

fs.readFile('ai.txt', 'utf8', (err, data) => {
    if (err) {
        console.error('Error while reading the file:', err);
        return;
    }

    console.log(data);
});