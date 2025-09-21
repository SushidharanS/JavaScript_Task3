const values = [1, 2, 3, 4, 5, 6, 7];
const oddSquares = values
  .filter(num => num % 2 !== 0)
  .map(num => num * num);
console.log(oddSquares);