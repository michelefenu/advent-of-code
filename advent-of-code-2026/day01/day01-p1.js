const fs = require('fs');

const data = fs.readFileSync('./input.txt')
  .toString()
  .split('\n')
  .filter(x => !!x);

// Part 1

let ids = [];

data.map(x => +x)
  .map(x => ids[x] ? ids[x]++ : ids[x] = 1);

ids = ids.map((x, index) => ({num: index, count: x}))
  .sort((a,b) => b.count - a.count);

result = ids[0].num * ids[1].num * ids[2].num;

console.log('Part 1', result);

// Part 2

ids = ids.sort((a,b) => a.count - b.count);

result = ids[0].num * ids[1].num * ids[2].num;

console.log('Part 2', result);
