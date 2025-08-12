let point='O'
let turns=document.getElementById('turn')
let isActive=true;
let counter=0;
let matchstatus=true;

function mark(id){
    if(isActive){
        if(document.getElementById(id).innerHTML==''){
            if(point=='O'){
                document.getElementById(id).innerHTML='O';
                document.getElementById(id).style.color='yellow';

                checkWinner();
                counter++;
                if(isActive){
                    point='X';
                    turns.innerHTML="X's turn"
                }else{
                    turns.innerHTML=""
                }
           
            }else{
                document.getElementById(id).innerHTML='X';
                checkWinner();
                counter++;
                if(isActive){
                    point='O';
                    turns.innerHTML="O's turn"
                }else{
                    turns.innerHTML=""
                }
            
            }
        }else{
            alert("The cell is already chosen !! Please choose another cell");
        }


        
    }else if(isActive==false && matchstatus==false){
        alert("Match has drawn !! Please restart.");
    }
    else{
        alert(point + " is alread won !! Please restart.");
    }
    
 
}

function checkWinner(){
    let c1=document.getElementById('cell1').innerHTML
    let c2=document.getElementById('cell2').innerHTML
    let c3=document.getElementById('cell3').innerHTML
    let c4=document.getElementById('cell4').innerHTML
    let c5=document.getElementById('cell5').innerHTML
    let c6=document.getElementById('cell6').innerHTML
    let c7=document.getElementById('cell7').innerHTML
    let c8=document.getElementById('cell8').innerHTML
    let c9=document.getElementById('cell9').innerHTML

    if(c1==point&&c2==point&&c3==point){
        document.getElementById('result').innerHTML=point + " has won";
        isActive=false;
    }
    else if(c4==point&&c5==point&&c6==point){
        document.getElementById('result').innerHTML=point + " has won";
        isActive=false;
    }
    else if(c7==point&&c8==point&&c9==point){
        document.getElementById('result').innerHTML=point + " has won";
        isActive=false;
    }
    else if(c1==point&&c4==point&&c7==point){
        document.getElementById('result').innerHTML=point + " has won";
        isActive=false;
    }
    else if(c2==point&&c5==point&&c8==point){
        document.getElementById('result').innerHTML=point + " has won";
        isActive=false;
    }
    else if(c3==point&&c6==point&&c9==point){
        document.getElementById('result').innerHTML=point + " has won";
        isActive=false;
    }
   else if(c1==point&&c5==point&&c9==point){
        document.getElementById('result').innerHTML=point + " has won";
        isActive=false;
    }
   else if(c3==point&&c5==point&&c7==point){
        document.getElementById('result').innerHTML=point + " has won";
        isActive=false;
    }
    else if(isActive==true && counter==8){
        document.getElementById('result').innerHTML= "The Match is drawn";
        isActive=false;
        matchstatus=false;
        
    }
}



function restart(){
    window.location="index.html";
}