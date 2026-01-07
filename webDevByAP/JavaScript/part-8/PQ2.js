function getMin(nums){
    let min = nums.reduce((min , el) => {
        if (min < el){
            return min;
        }else{
            return el ;
        }
    });
    return min;
}
let nums = [20,30,40,50,5];
console.log(min);