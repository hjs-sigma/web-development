function showclue(clue) {
    document.getElementById("message").textContent = "Something is shining inside!";
}
function hideclue() {
    document.getElementById("message").textContent = "";
}  
let coins=0;
function openChest() {
    let chest = document.getElementById("treasureChest");
    if(chest.src.includes("closedchest.png")) {
        chest.src = "openchest.png";
        coins=coins+reward;
        document.getElementById("coinCount").textContent = "You found a coin!";
        document.getElementById("coinCount").style.display = "block";
    }
}   
