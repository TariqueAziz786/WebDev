let form = document.querySelector("form");

form.addEventListener("submit", function (event) {
    event.priventDefault();
});
//     let  user = document.querySelector("#user");
//     let  pass = document.querySelector("#pass");
//     console.log(user.value);
//     console.log(pass.value);
// });
let user = document.querySelector("#user");

user.addEventListener("change", function (){
    console.log("input change");
    console.log("final value = ", this.value);
});