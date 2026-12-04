//declaratio des variables                                
var subject = document.getElementById("subject");
var generate = document.getElementById("generate");
var challenge = document.getElementById("challenge");
var completed = document.getElementById("completed");
var message = document.getElementById("message");
//fonction pour générer un challenge
generate.addEventListener("click",function () {
    //récupération le sujet choisi pr l'utilisateur
    var choice=subject.value;
    //vider le message précédent
    message.innerHTML="";
    //vérifier le sujet choisi
    if(choice=="HTML"){
        //afficher un challenge html
        challenge.innerHTML="create a simple HTML page with a form.";
    }
    else if(choice=="CSS"){
        //afficher un challenge css
        challenge.innerHTML="create a beautiful button using CSS.";
    }
    else if(choice=="JavaScript"){
        //afficher un challenge js
        challenge.innerHTML="create a function that calculates two number.";
    }
    else if(choice=="Math"){
        //afficher un challenge math
        challenge.innerHTML="solve thre  simple mathemathices exercices.";
    }
    else{
        //afficher un message si aucun sujet n'est choisi
        challenge.innerHTML="please choose a subject first !";
    }
    
});
//fonction pour terminer le challenge
completed.addEventListener("click",function(){
    //verifier si l'utilisateur a choisi un sujet
    if(subject.value==""){
        //demander de choisir un sujet
        message.innerHTML="choose a subject first !";
    }
    else {
        //afficher un message de félicitations
        message.innerHTML="congratulation! challenge completed !";
    }
});
