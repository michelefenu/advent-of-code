const fs = require('fs');

const data = fs.readFileSync('input.txt').toString().trim().split('\n');

const checkCol = (digits, start, step) => {
 // const column = digits.filter((x, index) =>  index >= start && (index + start) % step  === 0 );
 // const significantDigits = column.filter(x => x !== '?');
 // return significantDigits.length === 0 || significantDigits.every(x => x === significantDigits[0]);
  let i = start;
  let firstChar = null;
  while(i<=digits.length && (firstChar === null || digits[i] === '?' || digits[i] === firstChar)) {
    if(!firstChar && digits[i] !== '?') {
      firstChar = digits[i];
    }
    i=i+step
  }

  return i>=digits.length;
}


// Part 1
let sum = 0;

for(const line of data) {

  const digits = line.split('');

  for(let step=1; step<=digits.length; step++) {
    let found = true;

    for(let pos=0; pos<step && found; pos++) {
      found = found && checkCol(digits, pos, step);
    }

    if(found) {
      console.log(line, step);
      sum = sum + step;
      break;
    }
  }
}

console.log('Part 1:', sum);


// Part 2

sum = 0;
const line = data.join('');

  const digits = line.split('');

  for(let step=1; step<=digits.length; step++) {
    let found = true;

    for(let pos=0; pos<step && found; pos++) {
      found = found && checkCol(digits, pos, step);
    }

    if(found) {
      console.log(line, step);
      sum = sum + step;
      break;
    }
  }

console.log('Part 1:', sum);
