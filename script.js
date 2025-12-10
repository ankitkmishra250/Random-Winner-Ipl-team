

let iplTeam = [
    {
        team : "CSK",
        prColor: "yellow"
    },
    {
        team : "MI",
        prColor: "blue"
    },
    {
        team : "RCB",
        prColor: "red"
    },
    {
        team : "SRH",
        prColor: "orange"
    },
    {
        team : "GT",
        prColor: "gray"
    },
    {
        team : "KKR",
        prColor: "purple"
    },
    {
        team : "PBKS",
        prColor: "tomato"
    },
    {
        team : "RR",
        prColor: "pink"
    },
    {
        team : "DC",
        prColor: "lightblue"
    },
    {
        team : "LSG",
        prColor: "aqua"
    }
];



let h1 = document.querySelector("#box h1");
let btn = document.querySelector("button");
let box = document.querySelector("#box");
let span = document.querySelector("span");
console.log(span);

let counter = 2026;



btn.addEventListener("click",()=>{
    
    const randomTeam= Math.floor(Math.random()*iplTeam.length);
    h1.innerHTML = iplTeam[randomTeam].team;
    box.style.backgroundColor = iplTeam[randomTeam].prColor;
    span.style.color= iplTeam[randomTeam].prColor;
    span.innerHTML = counter++;


})

