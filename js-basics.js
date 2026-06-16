//JavaScript Basics

let tried = false;

if(tried) {
    console.log('The Best time is do it is NOW!');
} else {
    console.log('Sometimes later becomes never, So Do it now');
}
    
//2.Function

function neverGiveUp(name) {
    return `I belive in you, ${name}`;

}

console.log(neverGiveUp("Sandy"));

//3. Loop

for(let day = 1; day <= 3; day++ ){
    console.log(` Day ${day}: I'm still trying.`)
}

console.log("Day Startred, I'm consistent.");

//variable and data type

let name ="Sandy";
let dreamCar= "BMW";
let age = 22;

console.log(typeof(name), typeof(dreamCar),typeof( age))

//arithmetic

let a = 10;
let b =3;

console.log(a+b);
console.log(a-b);
console.log(a*b);
console.log(a/b);

//comparison
console.log(10 > 5);
console.log(10 == "10");
console.log(10 === "10");

//condition statment

let isLearning = true;

if(isLearning) {
    console.log("Sandy is becoimng a developer");
} else {
    console.log("Try again tomorrow");
}

