const student = {
    name: " karan",
    age: 14,
    class: 9,
    subjects: ["hindi", "english", "math", "science"],
    username: "karan@1223",
    password: "abcd",

};
let { username: user, password: secret, city = "mumbai" } = student;