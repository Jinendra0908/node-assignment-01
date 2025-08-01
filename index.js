const { checkEvenOdd } = require('./checkEvenOdd');
const { generateSquare, generateCube } = require('./genSquareCube');

// Generate a random integer between 1 and 100
const crypto = require('crypto');
const randomBuffer = crypto.randomBytes(1);
const randomNumber = (randomBuffer[0] % 100) + 1;

console.log(`Generated Number: ${randomNumber}`);

const result = checkEvenOdd(randomNumber);
if (result === 'even') {
    const cube = generateCube(randomNumber);
    console.log(`The number is even, so its cube is: ${cube}`);
} else {
    const square = generateSquare(randomNumber);
    console.log(`The number is odd, so its square is: ${square}`);
}
