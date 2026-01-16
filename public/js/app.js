let myoperations=document.querySelector('.operations')
let affichage=document.querySelector('.affichage')
let mydiv=document.querySelectorAll('div')
let  my9isma=document.querySelector('#isma')
let boutons = document.querySelectorAll(".operations div");

let premiertouch=document.querySelector('.premiertouch')


let myresultat=document.querySelector('#resultat')

 let expression= ""  //fen anhtafd bkolchy 





 
boutons.forEach(bouton => {
  bouton.addEventListener("click", () => {
    let valeur = bouton.innerText;
if (valeur === "X") valeur = "*";
 if (valeur === ",") valeur = ".";
    if (valeur === "c") {
     expression=""
      affichage.innerText = "";
      
    }else if (valeur === "=") {
            
                let resultat = eval(expression);
                affichage.innerText = resultat;
            
            
    
        }else {
        expression +=valeur
      affichage.innerText = expression;  //kizid dakchy li klikit eleh ela dakchy li kayn 
    }




   
  });





});



