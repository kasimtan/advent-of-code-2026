const fs = require('fs')
const data = fs.readFileSync(`./input.txt`, 'utf-8')
const input = data.split('\n')
console.log(part1(input))
console.log(part2(input))

function minLength(code) {
  let n = code.length
  for (let k = 1; k <= n; k++) {
    if (foundRepeated(code, k)) return k
  }
  return n
}

function foundRepeated(code, k) {
  for (let r = 0; r < k; r++) {
    let known = ''
    for (let i = r; i < code.length; i += k) {
      const c = code[i]
      if (c === '?') continue
      if (known === '') known = c
      else if (known !== c) return false
    }
  }
  return true
}

function part1(input) {
  let sum = 0
  for (const code of input) {
    sum += minLength(code)
  }
  return sum
}

function part2(input) {
  return minLength(input.join(''))
}