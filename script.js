// Button Click Alert

const buttons = document.querySelectorAll("button");

buttons.forEach(function(button){

    button.addEventListener("click", function(){

        alert("Thanks for visiting 1-Space!");

    });

});