let btns = document.querySelectorAll("button");

for (btn of btns){
    // btn.onclick = sayHello;
    // btn.onmouseenter = function (){
    //     console.log("you enter a button");
   // };

//    btn.addEventListener("click",sayHello);
   // btn.addEventListener("click",sayName);
    btn.addEventListener("dblclick",function(){
        console.log("you double clicked me");
    });
}
// console.dir(btn);
// // btn.onclick = function (){
// //     alert("button was clicked");
// // }
 function sayHello(){
    alert("Hello!");
}


function sayName(){
    alert("Apna College");
}

