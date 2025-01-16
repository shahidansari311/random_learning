// const callback = (a) => {
//     console.log(a);
// }


// const loadscript = (src, callback) => {
//     let sc=document.createElement("script")
//     sc.src = src;
//     sc.onload = callback("shahid");
//     document.head.append(sc)
// }

// loadscript("https://cdnjs.cloudflare.com/ajax/libs/prism/9000.0.1/prism.min.js",callback)

console.log('This is promises');
let prom1 = new Promise((resolve, reject) => {
    let b = Math.random()
    if (b < 0.5) {
        reject("No value");
    }
    else {
        setTimeout(() => {
            console.log('yes');
            resolve("shahid");
        }, 3000);
    }
})


prom1.then((a) => {
    console.log(a);
})