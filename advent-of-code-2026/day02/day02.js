const fs = require('fs');

const moves = fs.readFileSync('input.txt')
  .toString()
  .trim()
  .split('');

const pattern = ['r', 'o', 'y', 'g', 'b', 'v'];

const distance = (fromPos, toPos) => Math.abs(((fromPos - pattern.length) % pattern.length - toPos) % pattern.length) || pattern.length;


// Part 1
let totalDistance = 0;
let fromPos = 0;

for(const move of moves) {
  let toPos = pattern.indexOf(move);
  totalDistance = totalDistance + distance(fromPos, toPos);
  fromPos = toPos;
}

console.log('Part 1:', totalDistance);

// Part 2

const arrangedWayPoints = ['r', 'v', 'b', 'g', 'y', 'o'];
let arrangedMoves = [];
for(const wp of arrangedWayPoints) {
  arrangedMoves.push(moves.filter(x => x === wp));
}

arrangedMoves = arrangedMoves.flat();

totalDistance = 0;
fromPos = 0;

for(const move of arrangedMoves) {
  let toPos = pattern.indexOf(move);
  totalDistance = totalDistance + distance(fromPos, toPos);
  fromPos = toPos;
}


console.log('Part 2:', totalDistance);
