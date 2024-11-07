alert("new message");  ///this is for a demo
/*
Anything here will be removed
*/
console.log("reacged there");
var a=0;
var d=0;
myfunction();

console.log(addme(7,8));

function myfunction(b){
    a++;
    console.log("Hello world", +a);
}

function addme(a,b){
    d++;
    var c = a * b + d;
    console.log('d=' + d +' c=' + c);
    return c;
 }