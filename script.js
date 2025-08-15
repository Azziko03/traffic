let number  = document.querySelector(".number1")
let red = document.querySelector(".red")
let yellow = document.querySelector(".yellow")
let green = document.querySelector(".green")
let timer = 15
function getTimer(){
    timer--
    if(timer===0){
        red.style.backgroundColor =  red.style.backgroundColor=="red"?"rgb(255, 62, 62)":"red"
        green.style.backgroundColor =  green.style.backgroundColor=="green"?"rgb(15, 153, 15)":"green"
      timer=15
    }
    number.innerHTML=timer
}

let number1  = document.querySelector(".number1")
let red1 = document.querySelector(".red1")
let yellow1 = document.querySelector(".yellow1")
let green1 = document.querySelector(".green1")
let timer1 = 15
function getTimer(){
    timer1--
    if(timer1===0){
        red1.style.backgroundColor =  red1.style.backgroundColor=="gray"?"red":"gray"
        green1.style.backgroundColor =  green1.style.backgroundColor=="green"?"gray":"green"
      timer1=15
    }
    number.innerHTML=timer1
}
setInterval(getTimer,1000)