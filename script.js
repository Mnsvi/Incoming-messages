
//DIFFERENCE BETWEEEN SETTIMEOUT AND SETINTERVAL WHEN LOGGED
// setTimeout(()=>{
//     console.log(10)
// },2000)
// let count = 0 ;
// const hi = setInterval(()=>{
//     count = count + 1;
//     console.log(100);
//     if(count == 3){
//         clearInterval(hi);
//         console.log("hi");        
//     }
// }, 2000)

// -----------------------------------------------------------

let but = document.querySelector(".box button");
let hero = document.querySelector(".hero");
let message1 = document.querySelector(".mes1");
let message2 = document.querySelector(".mes2");
let message3 = document.querySelector(".mes3");
let message4 = document.querySelector(".mes4");
let arr = [message1, message2, message3, message4];
let color = ["red", "blue", "green", "yellow"];
let count = 0 ;
let degree = 45;
but.addEventListener("click", ()=>{
    setInterval(()=>{
        if(count<arr.length){
            hero.style.background = `linear-gradient(${degree+=45}deg, ${color[count]}, orange, purple)`;
            arr[count].style.visibility="visible";
            count++;
        }
}, 1000)     
})