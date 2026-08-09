const codes = [72, 73, 82, 69, 32, 77, 69, 32, 78, 79, 87];

const word = codes
  .map((n) => String.fromCharCode(n))
  .join("");

console.log(word);