let a=prompt("enter a number");
let b=prompt("enter a number");
if(isNaN(a) || isNaN(b)){
    throw SyntaxError("this is not a number");
}
let s=parseInt(a)+ parseInt(b);

console.log('sum is',s);


try {
    console.log('Error ',s*x);
} catch (error) {
    console.log('Error occured');
    
}


