// let a = prompt("enter a number");
// let b = prompt("enter a number");
// if (isNaN(a) || isNaN(b)) {
//     throw SyntaxError("this is not a number");
// }
// let s = parseInt(a) + parseInt(b);

// console.log('sum is', s);

// function main() {
//     let x=1;
//     try {
//         console.log('Error ', s * x);
//         return true
//     } catch (error) {
//         console.log('Error occured');
//         return false
//     }
//     finally {
//         console.log('End');
//     }
// }


// let c=main()


// let obj={
//     "a":1,
//     "name":"shahid",    
// }
// console.log(obj);


// class Animal {
//     constructor(name) {
//         this.name=name;
//         console.log("Object is created .....");
//     }
//     eats() {
//         console.log('Abcd');
//     }
//     jumps() {
//         console.log('cdbf');
//     }
// }

// class Lion extends Animal{

// }


// let a = new Animal("Shahid");
// console.log(a);


// let l=new Lion("Abcd");
// console.log(l);




async function sleep() {
    return new Promise((resolve,reject)=>{
        setTimeout(() => {
            resolve(45)
        }, 1000);
    })
}

(async function main(){
    // let a= await sleep();
    // console.log(a)
    let [x,y,...rest]=[1,2,4,5,7,9,2,10];
    console.log(x,y,rest);
    
})()

// let and const cannot be used before but var can be used