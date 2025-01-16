function createcrad(titile,veiws,cname,m,thumbnail,duration){
    let veiws2
    if(veiws<1000000){
        veiws2=veiws/1000 + "K";

    }
    else if(veiws>=1000000){
         veiws2=veiws/100000 + "M";
    }
    else{
        veiws2=veiws;
    }
    let html=` <div class="card">
            <div class="img">
                <img src=${thumbnail}>
                <div class="capsule">${duration}</div>
            </div>
            <div class="text">
                <h1>${titile}</h1>
                <p>${cname} . ${veiws2} veiws . ${m} months ago</p>
            </div>
        </div>`

        document.querySelector(".container").innerHTML=  document.querySelector(".container").innerHTML + html;
}
createcrad("hiii my name is shahid",5000000,"Shahid",5,"https://letsenhance.io/static/8f5e523ee6b2479e26ecc91b9c25261e/1015f/MainAfter.jpg" ,"31:52");
