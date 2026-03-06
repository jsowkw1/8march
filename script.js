
function updateTimer(){

const target = new Date("March 8, 2026 18:12:00").getTime()
const now = new Date().getTime()

const diff = target - now

if(diff <= 0){
document.getElementById("timer").innerHTML =
"Ауызашар уақыты келді 🌙"
return
}

const hours = Math.floor(diff/(1000*60*60))
const minutes = Math.floor((diff%(1000*60*60))/(1000*60))
const seconds = Math.floor((diff%(1000*60))/1000)

document.getElementById("timer").innerHTML =
hours+" сағ "+minutes+" мин "+seconds+" сек"

}

setInterval(updateTimer,1000)
updateTimer()


const heart = document.getElementById("heart")

function createLove(){

const love = document.createElement("span")

love.innerText = "Сені сүйем ❤️"

love.style.left = Math.random() * window.innerWidth + "px"

love.style.top = window.innerHeight + "px"

heart.appendChild(love)

setTimeout(()=>{
love.remove()
},6000)

}

setInterval(createLove,200)