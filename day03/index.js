const fs = require('fs')
const data = fs.readFileSync(`./input.txt`, 'utf-8')
const input = data.split('\n').map(str => str.split(''))
const TREE = '#'
const trees = new Set()
const points = []
for (let row = 0; row < input.length; row++) {
  for (let col = 0; col < input[row].length; col++) {
    if (input[row][col] === TREE) {
      trees.add(`${col},${row}`)
      points.push([col, row])
    }
  }
}
console.log(part1(points, trees))
console.log(part2(points, trees))

function isAxisAligned(dx, dy) {
  return (dx === 0) !== (dy === 0)
}

function countSquares(points, trees, axisAlignedOnly) {
  const has = (x, y) => trees.has(`${x},${y}`)
  let count = 0
  for (let a = 0; a < points.length; a++) {
    for (let b = a + 1; b < points.length; b++) {
      const [x1, y1] = points[a]
      const [x2, y2] = points[b]
      const dx = x2 - x1
      const dy = y2 - y1
      if (axisAlignedOnly && !isAxisAligned(dx, dy)) continue
      const x3 = x2 - dy
      const y3 = y2 + dx
      const x4 = x3 - dx
      const y4 = y3 - dy
      if (has(x3, y3) && has(x4, y4)) count++
    }
  }
  return count / 2
}

function part1(points, trees) {
  return countSquares(points, trees, true)
}

function part2(points, trees) {
  return countSquares(points, trees, false)
}