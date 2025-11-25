const nav = document.getElementById("nav")
const bars = document.getElementById("bars")
bars.onclick = ()=>{
    nav.classList.toggle("active")
    if (bars.classList.contains("fa-bars")) {
        
        bars.classList.remove("fa-bars")
        bars.classList.add("fa-xmark")
    }
    else{
        bars.classList.add("fa-bars")
        bars.classList.remove("fa-xmark")
        
    }
}
const links  = document.querySelectorAll("header .nav li a");
links.forEach(function (e,i) {
    setTimeout(()=>e.style.opacity="1",i*300)
})
setTimeout(()=>{
    document.getElementById("loading").classList.add("active")
},5000)
links.forEach((e)=>{
    e.onclick=()=>{
        nav.classList.remove("active");
        bars.classList.add("fa-bars")
        bars.classList.remove("fa-xmark")
    }
})
const boxs = document.querySelectorAll("#opinions .container .row .box");
const prev = document.getElementById("prev")
const next = document.getElementById("next")
let counter = 0;
function activeity (i){
    boxs.forEach((e)=>{
        e.classList.remove("active");
    })
    boxs[i].classList.add("active");
}
function nexts() {
    counter++;
    if (counter===boxs.length) {
        counter=0
    }
    activeity(counter);
}
function prevs(){
    if (counter<=0) {
        counter=boxs.length
    }
    counter--
    activeity(counter)
}
next.addEventListener("click",nexts);
prev.addEventListener("click",prevs);
setInterval(nexts,10000);
const cardsItem = document.querySelectorAll(".cards-item");
let mon = document.getElementById("mon")
let year = document.getElementById("year")
mon.onclick = ()=>{
    cardsItem[0].classList.remove("active")
    cardsItem[1].classList.add("active")
}
year.onclick = ()=>{
    
    cardsItem[0].classList.add("active")
    cardsItem[1].classList.remove("active")

}
let inputs = document.querySelectorAll("form input");
inputs[0].style.textTransforem="captlaize";
inputs.forEach((e,i)=>{
    e.addEventListener("focus",()=>{
        e.value="";
        e.style.border = "none";
    })
    e.addEventListener("blur",()=>{
        if (e.value.length>=10) {
            e.style.border = "1px solid green";
            e.value = e.value;
            inputs[i+1].focus();
        }
    })
})
const close = document.getElementById("close");
const joinPage = document.getElementById("joinpage"); 
const joinnow = document.getElementById("joinnow"); 
close.onclick = ()=>{
    joinPage.style.right="-100%";
}
joinnow.onclick = ()=>{
    joinPage.style.right="0";
}

let numbers = document.querySelectorAll(".number");
let section1 = document.getElementById('small');
let section2 = document.getElementById("Join")
let sec2number = document.querySelectorAll("#Join .container .row .col-8 h3 span")
// console.log(sec2number);
function increase(arr,i){
   let goal = arr[i].dataset.num;
   let counter = setInterval(() => {
    arr[i].textContent++;
    if (arr[i].textContent === goal) {
        clearInterval(counter);
    }
   },2000/goal);

}
function scrolling (section,arr){ 
    let started1 = false 
window.addEventListener("scroll", ()=>{
    if (window.scrollY+window.innerHeight>=section.offsetTop) {
            if (!started1) {
            arr.forEach((e,i)=>increase(arr,i));
            started1= true
            }

    }
})}
scrolling(section1,numbers);
scrolling(section2,sec2number);
let background = ["./img/Home.svg","./img/4.jpg","./img/5.jpg","./img/6.jpg","./img/7.jpg"]
let home = document.getElementById("home")
let yes = document.getElementById("yes")
let no = document.getElementById("no")
let choose = true;
let setint ;
function randomimgs(){
    if (choose) {
setint =  setInterval(()=>{
    let randomnumber = Math.floor(Math.random()*background.length);
    home.style.backgroundImage = `url(${background[randomnumber]})`;
    
    
},7000)
}
}
// randomimgs();
let opacity = (ele,opa)=> ele.style.opacity=opa;


if (localStorage.getItem("choose")==="true") {
    randomimgs();
    
    
    
    opacity(yes,"1")
    opacity(no,".7")
}else{
    clearInterval(setint);
            opacity(yes,".7")
            opacity(no,"1")
        }

        
    

localStorage.setItem("choose",`${choose}`);
yes.onclick = ()=>{
    opacity(no,".7")
    opacity(yes,"1")
    choose = true;
    localStorage.setItem("choose",`${choose}`);
    randomimgs();
}
no.onclick = ()=>{
    opacity(yes,".7")
    opacity(no,"1")
    choose = false 
    clearInterval(setint);
    randomimgs();
    localStorage.setItem("choose",`${choose}`);
    
}
let settingsCard = document.getElementById("settingscard");
let gear = document.getElementById("gear")
gear.onclick = ()=>{
    settingsCard.classList.toggle("active");
    gear.classList.toggle("active");
}
let h1 = document.querySelector("h1");
let h1content = "Live Your Best Life";
setTimeout(()=>{

    for (let i = 0; i < h1content.length; i++) {
        setTimeout(() => {
            h1.innerHTML += h1content[i];
        }, i*200);
        
    }

},1000)