const fs = require('fs');

const data = fs.readFileSync('input.txt').toString().trim();

const forest = data.split('\n').map(x => x.split(''));

// Check for a square, given that in i,j we have a three
const checkSquare = (i, j, size) =>  {
  return size<forest.length-i
    && forest[i+size][j] === '#'
    && forest[i+size][j+size] === '#';
}

let squares = 0;

for(let i=0; i<forest[0].length-1; i++) {
  for(let j=0; j<forest.length-1; j++) {
    if(forest[i][j] !== '#') { continue;  }

    let cursor = j+1;
    while(cursor<forest[0].length) {
      if(forest[i][cursor] === '#') {
        const size = cursor - j;
        if(checkSquare(i,j,size)) {
          squares = squares + 1;
        }
      }
      cursor++;
    }
  }
}

console.log('Part 1:', squares);


// Check for a square, given that in i,j we have a three
const checkSquareRotated = (x1, y1, x2, y2) =>  {
  let stepX = x2 - x1;
  let stepY = y2 - y1;
  let x3 = x2+stepY;
  let y3 = y2-stepX;
  let x4 = x3-stepX
  let y4 = y3-stepY;


  return forest[x3]
    &&  forest[x3][y3] === '#'
    && forest[x4]
    && forest[x4][y4] === '#';

}

rotatedSquares = 0;

for(let i=0; i<forest[0].length-1; i++) {
  for(let j=0; j<forest.length-1; j++) {
    if(forest[i][j] !== '#') { continue;  }

      for(let k=i; k<forest[0].length; k++) {
        for(let l=j; l<forest.length; l++) {
          if(k!==i && l!==j && forest[k][l] === '#') {
            if(checkSquareRotated(i,j,k,l)) {
              rotatedSquares = rotatedSquares + 1;
            }
          }
        }
      }
    }
  }


console.log('Part 2:', squares + rotatedSquares);
