/*console.log(5+5);
document.write("Shahid");
alert("Hello World");
let name="Shahid";
name="A";
document.write(name);
console.log(name);
function x() {
    a=10;
    b=11;
    console.log(a+b);
}
//console.log(a+b);//
{
let age=25;
console.log(age);
}
const a=10;
AgeOfStudent=10;
console.log(AgeOfStudent);
alert("%");
*/
/*let a=10;
b=11;
console.log(a==b);
console.log(++a);
let age=25;
let status=(age>10) ? "I can vote" : "I cannot vote";
console.log(status);
*/
// let a=(true|| false||true);
// console.log(a);
// console.log(~(5));
// console.log(5<<1);
// console.log(10>>1);
// age=25;
// if (age==18){
//     console.log("vote");
// }
// else if(age==25){
//     console.log("A");
// }
// else{
//     console.log("no");
// }

// let num=3;
// switch(num) {
//     case 1:console.log("A");
//     break;
//     case 2:console.log("B");
//     break;
//     case 3:console.log("C");
//     break;
//     case 4:console.log("D");
//     break;
// }
// console.log("Shahid");

// for(let a=1;a<=15;a=a+1){
//     console.log("Shahid");
// }

// for (let b=1;b<=6;b++){
//     if(b==4)
//         continue;
//     else
//     console.log(b);
// }

// let i=1;
// while (i<5)
//     if(i==3){
//         continue;
//     }
//     else
//     console.log("Hii");
// }

// let i=1;
// do{
//     console.log("A");
//     i++;
// }while(i<=10);

// let op="Shahid";
// let op1="Ansari";
// let ac=`${op} ${op1}`;
// console.log(op[3]);
// console.log();


// function x(){
//     console.log("Hii");
// }
// function y(){
//     console.log("HEllo");
// }
// // y()
// // x()

// function coun(num){
//     console.log(num);
// }
// // coun(100);

// function getsum(a,b,c){
//     let sum=a+b+c;
//     return sum;
// }

// let a=getsum(2,5,6);
// console.log(a);

// console.log("A");


// function gete(x,y) {
//     let a=x**y;
//     return a;
// }
// console.log(gete(2,5));


// let obj={
//     name:"Shahid",
//     age:18,
//     wieght:59,
//     greet:function(){
//         console.log("Hello jii");
//     }
// };

// console.log(obj);
// obj.greet();

// let arr=[1,2,3,4];
// // arr.unshift("Shahid");
// arr.push(20);
// // arr.slice(2,4);
// // arr.splice(1,2,"S");
// // arr.map(number) => {

// // }
// // filter
// // map
// console.log(arr);


// REDUCE

// let arr=[10,20,30,50];
// let a= arr.reduce((arr,curr)=>{
//     return arr+curr;
// }, 0);
// console.log(a);

// sort


// let arr=[1,5,4,8,9,6,7];
// console.log(arr.sort());
// arr.forEach((value,index) =>{
//     console.log("Number",value,"Index",index);
// });
// saymyname("Shahid");

// function saymyname(fn){
//     console.log(fn);
// }

// let age=25;

// console.log(age);

// function greetme(greet,fullname){
//     console.log("hello",fullname);
//     greet();
// }
// function greet(){
//     console.log("Greeting of the day");
// }


// greetme(greet,"shahid");

// Temporal deadzone
// console.log(a);
// var a=100;
// console.log(a);


// classes
// class human{
//     age=13; 
//     // public
//     #wt=80;
//     //  private
//     ht=180;

//     constructor(newage,newheight){
//         this.age=newage;
//         this.#wt=newheight;
//     }
//     get fetchwt(){
//         return this.#wt;
//     }
//     walking() {
//         console.log("A");
//     }

//     running(){
//         console.log("B");
//     }
// }
// let obj=new human(5000,190);
// console.log(obj.fetchwt);
// obj.walking();






// function sayname(name="Shahid"){
//     console.log("my name is",name);
// }

// sayname("abcd");

// console.log(Math.PI);


// let date=new  Date("October 03 2006");

// console.log(date);
// console.log(Date());
// console.log();


// object cloning
// let src = {
//     age:10,
//     wt:60,
//     ht:160
// };

// obj.color="white";

// console.log(obj);

// let dat={...src};
// src.age=90;
// console.log(src);
// console.log(dat);

// let dat=Object.assign({},src);
// src.age=90;
// console.log(dat);

// let dast={};

// for(let key in src){
//     let newkey=key;
//     let newvalue=src[key];

//     dast[newkey]=   newvalue;
// }

// console.log(dast);

// Error Handling
// compile time error

// console.log(x);
// try{
//     console.log("try block starts");
//     console.log(x);
//     console.log("try block ends");
// }

// catch(e){
//     console.log("catch block");
//     console.log("Error in",e);
    
// }
// finally{
//     console.log("always run");
// }


// lets create a custom error
// try{
//     console.log(x);
// }
// catch(e){
//     throw new Error("Declare karo");
// }

/*
JS DOM manipulation
window main
.open()
.close()
document.getElementById("para");
document.getelementbyclass("");
shahid ansari 
document.getelementbytagname();
document.queryselector(#para);

*/


// let mydiv = document.querySelector("#heading");

// let newElement = document.createElement("span");
// newElement.textContent= "Shahid";

// mydiv.insertAdjacentElement('beforebegin', newElement);

// let parent=document.querySelector();
// let child=document.querySelector();
// parent.removeChild(child);



// function changeText(){
//     let fpara=document.getElementById("para");
//     fpara.textContent="Hello shahid"
// }

// let fpara=document.getElementById("para");
// fpara.addEventListener("click",changeText)

// let a=document.getElementById("abc");

// a.addEventListener("click",function(event){
//     event.preventDefault();
//     a.textContent="click done"
// });

// let paras=document.querySelectorAll("p");

// function alerttt(event) {
//     alert("you have clicked on para : " + event.target.textContent );
// }

// for(let i=0; i<paras.length;i++){
//     let para=paras[i];
//     para.addEventListener('click' ,alerttt);
// }


//cod1
// const t1=performance.now()

// for(let i=1;i<=100;i++){
//     let para=document.createElement("p");
//     para.textContent="this is para "+i;
//     document.body.appendChild(para);
// }

// const t2=performance.now()

// console.log(t2-t1);

// //code2


// const t3=performance.now();

// let mydiv=document.createElement("div");
// for(let i=1;i<=100;i++){
//     let para=document.createElement("p");
//     para.textContent="This is para "+ i;
//     mydiv.appendChild(para);
// }
// document.body.appendChild(mydiv);

// const t4=performance.now();

// console.log(t4-t3);


//best code
// const t1=performance.now();
// let fragment=document.createDocumentFragment();

// for(let i=1;i<=100;i++){
//     let para=document.createElement("p");
//     para.textContent="This is para "+ i;
//     fragment.appendChild(para);
// }
// document.body.appendChild(fragment);


// const t2=performance.now();
// console.log(t2-t1);


// function saymyname(){
//     console.log("Hii");
//     document.write("hello");
// }
// setTimeout(saymyname,5000);
// console.log("Shahid");

// let firstPromise=new Promise((resolve,reject) =>{
//     console.log("Shahid");
//     reject(new Error("new error") );

// });

// let firstPromise=new Promise((resolve,reject)=>{

//     setTimeout(function saymayname(){
//         console.log("Shahid");
//     },10000);
//         return 1;
// });
// console.log("abcdefghijklmnopqrstuvwxyz");

// async function ab() {
//     setTimeout(function() {
//         console.log("Ancdd");
//     },3000);
// }
// ab();

// async function geta() {
//     let re= await fetch("https://jsonplaceholder.typicode.com/posts");
//     console.log(re);
// }
// geta();

// function inn(){
//     let name="Shahid";
//     function dis(){
//         document.write(name);
//     }
//     dis();
// }
// inn();

