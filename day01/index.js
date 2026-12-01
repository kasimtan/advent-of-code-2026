const fs = require('fs')
const data = fs.readFileSync(`./input.txt`, 'utf-8')
const input = groupingList(data.split('\n'))
console.log(part1(input))
console.log(part2(input))

function groupingList(input) {
  const countMap = {}
  for (const line of input) {
    countMap[line] = (countMap[line] || 0) + 1
  }
  const countList = []
  for (const val of Object.keys(countMap)) {
    countList.push([val, countMap[val]])
  }
  return countList
}

function part1(input) {
  input.sort((a, b) => b[1] - a[1])
  return +input[0][0] * +input[1][0] * +input[2][0]
}

function part2(input) {
  input.sort((a, b) => a[1] - b[1])
  return +input[0][0] * +input[1][0] * +input[2][0]
}