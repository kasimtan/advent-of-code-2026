const fs = require('fs')
const input = fs.readFileSync(`./input.txt`, 'utf-8')
const colors = 'roygbv'
console.log(part1(input))
console.log(part2(input))

function stepDistance(fromIndex, toIndex) {
  const delta = toIndex - fromIndex
  return delta <= 0 ? delta + colors.length : delta
}

function part1(input) {
  let distance = 0
  let lastColor = 'r'
  for (const c of input) {
    distance += stepDistance(colors.indexOf(lastColor), colors.indexOf(c))
    lastColor = c
  }
  return distance
}

function part2(input) {
  const countMap = {}
  for (const c of input) {
    countMap[c] = (countMap[c] || 0) + 1
  }
  const visitOrder = colors[0] + colors.slice(1).split('').reverse().join('')
  let cur = 0
  let distance = 0
  for (const c of visitOrder) {
    const n = countMap[c]
    if (!n) continue
    const next = colors.indexOf(c)
    distance += stepDistance(cur, next)
    distance += colors.length * (n - 1)
    cur = next
  }
  return distance
}