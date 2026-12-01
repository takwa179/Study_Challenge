var subject = document.getElementById("subject");
var generate = document.getElementById("generate");
var challenge = document.getElementById("challenge");
var completed = document.getElementById("completed");
var message = document.getElementById("message");
//Generate challenge
generate.addEventListener("click",function () {//nestana utilisateur bech ya3ml click on the button genetate
    var choice=subject.value;
    message.innerHTML="";//nesta3mlou bech nbadel continue fi html 
    if(choice=="HTML"){
        challenge.innerHTML="create a simple HTML page with a form.";
    }
    else if(choice=="CSS"){
        challenge.innerHTML="create a beautiful button using CSS.";
    }
    else if(choice=="JavaScript"){
        challenge.innerHTML="create a function that calculates two number.";
    }
    else if(choice=="Math"){
        challenge.innerHTML="solve thre  simple mathemathices exercices.";
    }
    else{
        challenge.innerHTML="please choose a subject first !";
    }
    
});
//complete challenge 
completed.addEventListener("click",function(){
    if(subject.value==""){
        message.innerHTML="choose a subject first !";
    }
    else {
        message.innerHTML="congratulation! challenge completed !";
    }
});
