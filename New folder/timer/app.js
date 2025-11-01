const minutes=document.getElementById("minutes")
const seconds=document.getElementById("seconds")
const miliseconds=document.getElementById("miliseconds")

const start=document.getElementById("start-btn")
const stopp=document.getElementById("stop-btn")
const pause=document.getElementById("pause-btn")
const reset=document.getElementById("reset-btn")

const laplist=document.getElementById("laplist")

//Stopwatch variables
let min=0;
let sec=0;
let milisec=0;
let interval;

start.addEventListener('click',starttimer);
stopp.addEventListener('click',stoptimer);
pause.addEventListener('click',pausetimer);
reset.addEventListener('click',resettimer);

function starttimer(){
    interval=setInterval(updatetimer,10)
    start.disabled=true;
}

function stoptimer(){
    clearInterval(interval);
    addlap();
    start.disabled=false;
    resetimerdata();
}

function pausetimer(){
    start.disabled=false;
    clearInterval(interval);
}

function resettimer(){
    clearInterval(interval);
    resetimerdata();
    start.disabled=false;
}

//function to update timer
function updatetimer(){
    milisec++;
    if(milisec === 100){
        milisec=0;
        sec++;
        if(sec === 60){
            sec=0;
            min++;
        }
    }

    displaytimer();
}

function displaytimer(){
    miliseconds.textContent=padtime(milisec);
    seconds.textContent=padtime(sec);
    minutes.textContent=padtime(min);
}

//To make the time in two digit not single
function padtime(time){
    return time.toString().padStart(2,'0');
}

function resetimerdata(){
    min=0;
    sec=0;
    milisec=0;
    displaytimer();
}

function addlap(){
    const lapTime=`${padtime(min)}:${padtime(sec)}:${padtime(milisec)}`;
    const listItem=document.createElement('li');
    listItem.innerHTML=`<span>Lap ${laplist.childElementCount+1}:</span>${lapTime}`;
    laplist.appendChild(listItem);
}