const fs=require("fs")
// console.log(fs);

// fs.writeFileSync("shahid.text","Hello I am Shahid");
// fs.writeFile("Shahid2.txt","Hello this is second text file wjich was created using node js", ()=>{
//     console.log("done writing and creating")

// })


fs.readFile("Shahid2.txt",(error,data)=>{
    console.log(error,data.toString())
})