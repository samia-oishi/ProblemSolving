const arr = [10, 50, 30, 80, 70];

let largest = -Infinity;
let secondLargest = -Infinity;

for (const num of arr) {
  if (num > largest) {
    secondLargest = largest;
    largest = num;
  } else if (num > secondLargest && num !== largest) {
    secondLargest = num;
  }
}

console.log(secondLargest);
