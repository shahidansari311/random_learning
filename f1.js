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

// console.log('This is promises');
// let prom1 = new Promise((resolve, reject) => {
//     let b = Math.random()
//     if (b < 0.5) {
//         reject("No value");
//     }
//     else {
//         setTimeout(() => {
//             console.log('yes');
//             resolve("shahid");
//         }, 3000);
//     }
// })

// let prom2 = new Promise((resolve, reject) => {
//     let b = Math.random()
//     if (b < 0.5) {
//         reject("No value 2");
//     }
//     else {
//         setTimeout(() => {
//             console.log('yes 2');
//             resolve("shahid 2");
//         }, 1000);
//     }
// })

// let p3 = Promise.allSettled([prom1, prom2]);
// p3.then((c)=>{
//     console.log(c);0
// }).catch(console.error("eroor"));

async function getdata() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve(455)
        }, 3500);
    })
}

async function getdata() {
    let x= await fetch('https://jsonplaceholder.typicode.com/posts' ,{
        method:"POST",
        body:JSON.stringify({
            title:"foo",
            body:"bar",
            userId:1,
        }),
        headers : {
            "Content-type":"application/json; charset=UTF-8",
        },
    })
    let data= await x.json()
    console.log(data);
}


async function main() {
    console.log('loading modules');

    console.log("Do something");

    console.log('load data');

    let data = await getdata()
    console.log(data);

    console.log('process data');



}

main()