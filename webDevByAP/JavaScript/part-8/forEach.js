/*let arr=[1,2,3,4,5];
let print = function(el){
    console.log(el);
};
arr.forEach(print);
*/

let students=[
    {
        name:"aman",
        marks:94.4,
    },
    {
        name:"sradha",
        marks:95,
    },
    {
        name:"tarique",
        marks:92,
    },
];
let gpa = students.map((el)=>{
    return el.marks /10;
});

/*arr.forEach((student)=>{
    console.log(student.marks);*/
