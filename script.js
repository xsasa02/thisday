/* stars background */

for(let i=0;i<120;i++){

let star=document.createElement("div")

star.className="star"

star.style.left=Math.random()*100+"vw"

star.style.top=Math.random()*100+"vh"

document.body.appendChild(star)

}

/* start page */

function start(){

let name=document.getElementById("nameInput").value

if(name===""){

alert("Masukkan nama dulu 😊")

return

}

document.getElementById("namePage").style.display="none"

document.getElementById("main").style.display="block"

document.getElementById("title").innerText="Happy Birthday "+name+" 🎉"

document.getElementById("music").play()

startSlideshow()

confetti()

}

/* slideshow */

function startSlideshow(){

let slides=document.querySelectorAll(".gallery img")

let index=0

slides[0].style.display="block"

setInterval(()=>{

slides[index].style.display="none"

index=(index+1)%slides.length

slides[index].style.display="block"

},3000)

}

/* gift box */

function openGift(){

alert("Jika ada doamu yang belum terkabul, mungkin waktunya belum tiba. Bisa jadi hari ini adalah jawaban dari doa yang dulu. Termasuk doaku 7 tahun lalu yang pengen ketemu mas wkwk, panjang umur dan sehat terus mas biar semua lancar eakk🎉")

}

/* confetti */

function confetti(){

for(let i=0;i<100;i++){

let c=document.createElement("div")

c.className="confetti"

c.style.left=Math.random()*100+"vw"

c.style.background=

"rgb("+Math.random()*255+","+Math.random()*255+","+Math.random()*255+")"

c.style.animationDuration=(Math.random()*3+2)+"s"

document.body.appendChild(c)

}

}
document.getElementById("musik").addEventListener("click", function(){

document.getElementById("music").play();

});