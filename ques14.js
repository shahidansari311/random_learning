// let a = document.querySelector(".container");
// async function writing() {
//     setTimeout(() => {
//         console.log("Initializing Hacking...").toggle(".");
//     }, 1000);
// }
// writing()

let a = document.querySelector(".container");

async function writing(lines) {
    for (const line of lines) {
        await typeLine(line);
        a.innerHTML += "<br>";
    }
}

function typeLine(line) {
    return new Promise((resolve) => {
        let index = 0;
        const interval = setInterval(() => {
            a.innerHTML += line[index];
            index++;
            if (index === line.length) {
                clearInterval(interval);
                resolve();
            }
        }, 200);
    });
}

const lines = [
    "Initializing hacking......",
    "Reading your files.......",
    "Password files detected......",
    "Sending all passwords and personal files to server.....",
    "Cleaning up...."
];

writing(lines);

