// Everything is same as JavaScript
let a = 150;
let b = 200;

console.log("Sum = ", a + b);

// if conditions
if (a === 150) {
    console.log("TRUE - This is If condition");
} else {
    console.log("NO - This is not If condition");
}

function favouriteVeg(veg) {
    console.log(`My favourite Vegetable is ${veg}`);
}

favouriteVeg("LadyFinger");

console.log('************************************');

// Loop
for(var i = 0; i<=10; i++) {
    console.log(i);
}

console.log('************************************');

// Filter with array of object
const users = [
    { id: 1, name: "Rakesh Shah", location: "Pune"},
    { id: 2,name: "Nitish Lamba", location: "Noida"},
    { id: 3, name: "Deepika SD", location: "Kochhi"},
    { id: 4, name: "Pramod Patil", location: "Pune"},
    { id: 5, name: "Dishant Adlakha", location: "Noida"},
    { id: 6, name: "Vijay Adane", location: "Pune"}
]

const PuneCity = users.filter((item) => item.location === "Pune");
console.log('PuneCity =', PuneCity);

console.log('************************************');

// find the object values using filter method
const fruits = {
    keys1: 'apple',
    keys2: 'banana',
    keys3: 'orange',
    keys4: 'kiwi',
}

const input = "I have banana, orange and kiwi";
const values = Object.values(fruits);
console.log('values =', values);

const fruitsResult = Object.values(fruits).filter((item) => input.includes(item));
console.log('fruitsResult =', fruitsResult);

