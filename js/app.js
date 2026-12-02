// Variables
let birthYear = 2000;
const currentYear = 2026;
let favoriteNumber = 21

// Rules
const maxChildAge = 9;
const maxTeenagerAge = 18;

// Logic
const ageOfPerson = currentYear - birthYear;
console.log("Person Age: " + ageOfPerson);
let isGreater = ageOfPerson > favoriteNumber;


let isChild = ageOfPerson <= maxChildAge && ageOfPerson >= 0;

let isTeenager = ageOfPerson > maxChildAge && ageOfPerson <= maxTeenagerAge;

let isAdult = ageOfPerson > maxTeenagerAge;

if (isAdult) {
  console.log ("You are an adult")
} else if (isTeenager) {
  console.log ("You are a teenager")
} else if (isChild) {
  console.log ("You are a child")
} else {
  console.log("You are a time traveler")
}
if (isGreater) {
  console.log("the greater number is: " + ageOfPerson);
} else {
  console.log("the greater number is: " + favoriteNumber);
}
if (favoriteNumber % 2 === 0) {
  console.log("Your favorite number is even");
} else {
  console.log("Your favorite number is odd");
}
