let arr = [1, 2, 3, 4, 5];

// 1. Sum using reduce
let sum = arr.reduce((a, b) => a + b);
console.log(sum);

// 2. Find a value
let found = arr.find(x => x === 5);
console.log(found);

// 3. Check using includes
let check = arr.includes(4);
console.log(check);
