import fs from "fs/promises";
import fsn from "fs";
import path from "path";

const basepath = "e://Web_Dev//ExpressJS//ques15";

let files = await fs.readdir(basepath);

for (const item of files) {
    let ext = item.split(".").pop(); // Get the file extension
    let extDir = path.join(basepath, ext); // Directory for the extension

    if (fsn.existsSync(extDir)) {
        // Directory exists, move the file into it
        await fs.rename(path.join(basepath, item), path.join(extDir, item));
    } else {
        // Directory doesn't exist, create it
        await fs.mkdir(extDir);
        // Then move the file into the new directory
        await fs.rename(path.join(basepath, item), path.join(extDir, item));
    }
}
