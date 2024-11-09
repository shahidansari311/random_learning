/*var act="3456";
var pin;
var count=0;
do{
    pin=prompt("enter your pin :", "Here ");
    count++;
}
while(pin!=act && count<3);
if(pin==act){
    document.write("welcome user");
}
else{
    document.write("account locked");
}
document.write("<br/");

var arr=new Array(7,8,2,1,4,3,6);
var i,j,temp;
document.write("<br>  before sort........<br>");
for(i=0;i<6;i++){
    document.write(arr[i] + "<br>");
}
for (i=0;i<6;i++){
    for(j=0;j<5;j++){
        if(arr[j]>arr[j+1]){
            temp=arr[j];
            arr[j]=arr[j+1];
            arr[j+1]=temp;
        }  
    }
}
document.write("<br>  after sort........<br>");
for(i=0;i<6;i++){
    document.write(arr[i] + "<br>");
}



var i;
var pro=1;
var num= parseInt(prompt("enter any number","enter...."));
for(i=1;i<=num;i++){
    pro=pro*i;
}
document.write("factorial :" + pro);
document.write("<br/");

*/

/*function writecookie()
{
    if(document.myform.customer.value=="")
    {
        alert("enter some value");
        return;
    }
    cookievalue= escape(document.myform.customer.value) + ":" ;
    document.cookie= "name" + cokkievalue;
    document.write("setting cookies : " + "name =" + cookievalue);
}*/

/*function hello(){
    document.write("hello world!");
}*/

/*function myfunc(){
    var a=100
    try{
        var s = a.toUpperCase();
        alert("value of a variable is :" + a);
    }
    catch(e)
    {
        alert("error");
    }
    finally{
        alert("finally always execute");
    }
}*/

/*function mouseover(){
    document.images["img1"].src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR__zJOFi3ef7eGRIlVWo2DKdUXKrCq8dBwtQ&s"
}

function mouseout(){
    document.images["img1"].src="https://fps.cdnpk.net/images/home/subhome-ai.webp?w=649&h=649"
}

function load(){
    document.images["img1"].src="https://th.bing.com/th/id/OIG1.wQ7nqzXG6LLji1s3MrOP"
}*/

/*
var num=parseInt(prompt("enter the number ","here"));
var count=0;
while(num>0){
    num=Math.trunc(num/10);
    count++;
}
document.write("digits :" , +count);
*/

/*function redirect(){
    window.location="http://github.com/"
}
    */


/*var uid=prompt("enter user id",'user id');
var pwd=prompt("enter password", "password");

var message=(uid=="shahid" || pwd =="1234") ? "welcome" :"invalid user"
alert(message);
*/

/*var ch=prompt("enter a character","enter......");
switch(ch){
    case 'a':
    case 'e':
    case 'i':
    case 'o':
    case 'u':
        document.write( ch +" is vowel");
        break;
    default:
        document.write(ch + "is special character or consonant");
        break;
}
        */



/*var m1=parseInt("enter marks1 :");
var m2=parseInt("enter marks2 :");
var m3=parseInt("enter marks3 :");
var total=m1+m2+m3;
var per=total/3;
alert(per);
if (per>=90){
    alert("grade A");
}
else if(per<90){
    alert("Grade C");
}
else{
    alert(error);
}*/

var arr=new Array("imgab.jpeg","imgcd.jpeg","imgef.jpeg","imggh.jpeg");
var i=1;
var ref;
function pic(){
    document.images[0].src=arr[i];
    i++
    if(i<3)
        i=0;
}
function start(){
    ref=setInterval("pic()",1000);
}
function stop(){
    clearInterval(ref);
}