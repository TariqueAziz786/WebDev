
/*function hello(){
    console.log("hello")

function printName(){
    console.log("apna college");
}
function print1to5(){
    for(let i=1;i<=5;i++){
        console.log(i);
    }
}
function isAdult(){
    let age=17;
    if(age>=18){
        console.log(" adult");
    }else{
        console.log("not adult");
    }
}
let rollDice=Math.floor(Math.random() * 6) +1;
console.log(rollDice);
*/
/*function calAvg(a,b,c){
    let avg=(a+b+c)/3;
    console.log(avg);
}
calAvg(2,4,6);
*/

/*function printTable(n){
    for(let i=n;i<=n*10;i+=n){
        console.log(i);
    }
}
printTable(3);
*/

/*function getSum(n){
    let sum = 0;

    for(let i=1;i<=n;i++){
        sum+=i;

    }   
    return sum;
}
    */

   //Lexical Scope

/*function outerFunc(){
    let x=5;
    let y=6;
    function innerFunc(){
        console.log(x);
        console.log(y);
    }

    innerFunc();
}
    */

//High order Function.

let odd= function(n){

    console.log(!(n%2 == 0));
}

let even = function(n){
    console.log(n%2 == 0);
}

function oddOrEvenFactory(request){
    if(request =="odd"){
        let odd = function(n){
            console.log(!(n%2 == 0));
        }
        return odd;
    }
}
let request = "odd";