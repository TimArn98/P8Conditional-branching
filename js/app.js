// Variables
const birthYear = 2000;
const currentYear = 2024;
let favoriteNumber = 21

// Rules
const maxChildAge = 9;
const maxTeenagerAge = 19;

// Logic
const ageOfPerson = currentYear - birthYear;
console.log("Person Age: " + ageOfPerson);
let isGreater = ageOfPerson > favoriteNumber;
let ifOdd = true;


let isChild = ageOfPerson <= maxChildAge && ageOfPerson >= 0;

let isTeenager = ageOfPerson > maxChildAge && ageOfPerson <= maxTeenagerAge;

let isAdult = ageOfPerson > maxTeenagerAge;

console.log("Is A Child: " + isChild);
console.log("Is A Teenager: " + isTeenager);
console.log("Is An Adult: " + isAdult);
if (isGreater) {
  console.log("the greater number is " + ageOfPerson);
} else {
  console.log("the greater number is " + favoriteNumber);
}
if (ifOdd) {
  console.log("Your favorite number is odd")
} else {
  console.log("Your favorite number is even")
}
