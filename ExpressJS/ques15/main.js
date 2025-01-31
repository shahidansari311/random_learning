import fs from "fs/promises"
import fsn from "fs"
import path from "path"


const basepath="e://Web_Dev//ExpressJS//ques15"
// console.log(fs)
let files=await fs.readdir(basepath);
// console.log(files)

let ext=[]
for (const item of files) {
    let e=item.split(".")[item.split(".").length-1]
    console.log(path.join(basepath,e))
    if(fsn.existsSync(path.join(basepath,e))){
        fs.rename(path.join(basepath,item),path.join(basepath,e,item))
    }
    else{
        fs.mkdir(e)
    }
}