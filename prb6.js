const arr = [1, 3, 5, 3, 7, 1];

const seen = new Set();
const duplicates = new Set();

for (const num of arr) {
  if (seen.has(num)) {
    duplicates.add(num);
  } else {
    seen.add(num);
  }
}

console.log([...duplicates]);
