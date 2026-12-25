function changewater(){
    document.getElementById("aquarium").style.backgroundColor = "purple";
    document.getElementById("message").textContent = "The water has changed color!";    
}
function changesize(){
    document.getElementById("fish").style.transform = "scale(1.5)";
    document.getElementById("message").textContent = "The fish is growing bigger!";
}
function rotate(){
    document.getElementById("fish").style.transform = "rotate(50deg)";
    document.getElementById("message").textContent = "The fish is turning!";
}