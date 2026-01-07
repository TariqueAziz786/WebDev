
const max = prompt("enter the max number");
const random=Math.floor(Math.random() * max) + 1;

let guess= prompt ("gues the number");

while(true){
    if(guess=="quit"){
        console.log("user quit");
        break;

    }

    if (guess == "quit"){
        break;
    }
    if(guess == random){
        console.log("you are right ! console!! random number was" , random);
        break;
    }else if(guess < random){
        guess = prompt("hint : your gasses was too small . please try again");

    }else{
        guess= prompt("hint: your guess was too large. please try again");
    }
}