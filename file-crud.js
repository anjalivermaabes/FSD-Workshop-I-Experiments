const fs = require("fs").promises;

async function fileOperations() {
    try {
        await fs.writeFile("notes.txt", "FSD Workshop-I");
        console.log("File created.");

        let data = await fs.readFile("notes.txt", "utf8");
        console.log("Original content:", data);

        await fs.appendFile("notes.txt", "\nLearning Node.js");

        data = await fs.readFile("notes.txt", "utf8");
        console.log("Updated content:", data);

        await fs.unlink("notes.txt");
        console.log("File deleted.");

    } catch (err) {
        console.log(err.message);
    }
}

fileOperations();