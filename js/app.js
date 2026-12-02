// Multiply a number by itself
function multiplyNumber(number) {
  return number * number;
}

console.log(multiplyNumber(4));


// Average two numbers
function averageNumbers(number1, number2) {
  return (number1 + number2) / 2;
}

console.log(averageNumbers(2, 6));


// Welcome two strings
function welcomePeople(firstName, lastName) {
  return "Welcome " + firstName + " " + lastName + "!";
}

console.log(welcomePeople("Ben", "Ting"));

// Random number between 0 and 2
function randomNumber() {
  return Math.floor(Math.random() * 3);
}

console.log(randomNumber());


// Number to a letter
function numberToLetter(number) {
  if (number === 0) {
    return "A";
  } else if (number === 1) {
    return "B";
  } else if (number === 2) {
    return "C";
  }
}

console.log(numberToLetter(0)); // Output: A
console.log(numberToLetter(1)); // Output: B
console.log(numberToLetter(2)); // Output: C


// Compare two numbers
function compareNumbers(number1, number2) {
  if (number1 === number2) {
    return "Both numbers are equal!";
  } else if (number1 > number2) {
    return "First number is greater!";
  } else {
    return "Second number is greater!";
  }
}

console.log(compareNumbers(5, 5));
console.log(compareNumbers(8, 3));
console.log(compareNumbers(2, 7));
