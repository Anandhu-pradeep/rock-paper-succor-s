let user="";
function rock(){
    user=document.getElementById("rock").textContent;
    document.getElementById("choose").value=user;
}
function paper(){
    user=document.getElementById("paper").textContent;
    document.getElementById("choose").value=user;
}
function sissor(){
    user=document.getElementById("sissor").textContent;
    document.getElementById("choose").value=user;
}

function main(){
     if(user===""){
        alert("select any one of them");
        return;
     }
     

     const choice=["✊","🖐️","✌️"];

     const computer=choice[Math.floor(Math.random()*3)];
     document.getElementById("computer").value=computer;
     let result="";

     if(user===computer){
        result="IT'S TIE";
     }
     else if(
        (user==="✊"&&computer==="✌️")||
        (user==="🖐️"&&computer==="✊")||
        (user==="✌️"&&computer==="🖐️")){
        result="YOU WON";
     }
     else{
        result="YOU LOSE";
     }
     document.getElementById("res").value=result;
}