// Envelope click to open page
function openLetter(){
    document.getElementById("envelope-screen").style.display="none";
    document.getElementById("main-content").style.display="block";
}

// Floating hearts background
function createHeart(){
    const heart=document.createElement("div");
    heart.classList.add("heart");
    heart.innerHTML="💖";
    heart.style.left=Math.random()*100+"vw";
    heart.style.fontSize=(Math.random()*20+15)+"px";
    document.body.appendChild(heart);
    setTimeout(()=>{ heart.remove(); },6000);
}
setInterval(createHeart,400);

// Kiss explosion button
function kissExplosion(){
    for(let i=0;i<120;i++){
        const kiss=document.createElement("div");
        kiss.classList.add("kiss");
        kiss.innerHTML="💋";
        kiss.style.left=Math.random()*100+"vw";
        kiss.style.top=Math.random()*100+"vh";
        kiss.style.fontSize=(Math.random()*30+20)+"px";
        document.body.appendChild(kiss);
        setTimeout(()=>{ kiss.remove(); },4000);
    }
}