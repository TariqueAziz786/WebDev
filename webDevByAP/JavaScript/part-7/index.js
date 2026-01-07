const student={
    name: "sradha",
    roll: "33",
    eng : 93,
    math: 95,
    phy : 97,
    getAvg(){
        console.log(this);
        let avg = (this.eng + this.math + this.phy)/3;
        console.log(`${this.name} got avg mark=${avg}`);
    }

}
function getAvg(){
    console.log(this);
}