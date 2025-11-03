let head=document.getElementById("head");
let btn =document.getElementById("jo");
let url =  "https://v2.jokeapi.dev/joke/Any?blacklistFlags=religious,sexist";
btn.addEventListener("click",async()=>{
    console.log("welcome");
    let fect= await fetch(url);
let ge= await fect.json();
console.log(ge);
let pp=await ge.joke;
console.log(pp);
head.innerHTML=pp;

});