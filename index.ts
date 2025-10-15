function singleNumber(nums: number[]): number {
  let result = 0;

  for (const num of nums) {
    result ^= num; 
  }

  return result;
}

function numIslands(grid: string[][]): number {
  if (grid.length === 0) return 0;

  const rows = grid.length;
  const cols = grid[0].length;
  let count = 0;

  const directions = [
    [1, 0],  // вниз
    [-1, 0], // вверх
    [0, 1],  // вправо
    [0, -1]  // влево
  ];

  function bfs(startRow: number, startCol: number): void {
    const queue: [number, number][] = [];
    queue.push([startRow, startCol]);
    grid[startRow][startCol] = '0';

    while (queue.length > 0) {
      const [r, c] = queue.shift()!;
      for (const [dr, dc] of directions) {
        const newRow = r + dr;
        const newCol = c + dc;
        if (
          newRow >= 0 && newRow < rows &&
          newCol >= 0 && newCol < cols &&
          grid[newRow][newCol] === '1'
        ) {
          grid[newRow][newCol] = '0';
          queue.push([newRow, newCol]);
        }
      }
    }
  }

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] === '1') {
        count++;
        bfs(r, c);
      }
    }
  }

  return count;
}

const grid = [
  ['1','1','0','0','0'],
  ['1','1','0','0','0'],
  ['0','0','1','0','0'],
  ['0','0','0','1','1']
];

console.log(numIslands(grid)); 

const nums = [4, 1, 2, 1, 2];
console.log(singleNumber(nums)); // 👉 4