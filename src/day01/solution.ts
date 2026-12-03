// Turn the raw puzzle text into something easier to work with.
function parse(input: string) {
  return input.trim().split("\n");
}

export function part1(input: string): number | string {
  const lines = parse(input);
  const nums = lines.map(Number)
  const unique: number[] = [];
  const lengths: number[] = [];
  


  for (const num of nums) {
    if (!unique.includes(num)){
      unique.push(num)
    }
  }

  for (const u of unique) {
    const sets = nums.filter(n => n === u)
     lengths.push(sets.length)   
  }

  const pairs = unique.map((u,i) => ({u, lengths: lengths[i]}))

let ranked = pairs.toSorted((a, b) => b.lengths - a.lengths)
let common = ranked.slice(0,3)
let score = common[0].u*common[1].u*common[2].u

  return score;
}

export function part2(input: string): number | string {
  const lines = parse(input);
  const nums = lines.map(Number)
  const unique: number[] = [];
  const lengths: number[] = [];
  
  for (const num of nums) {
    if (!unique.includes(num)){
      unique.push(num)
    }
  }

  for (const u of unique) {
    const sets = nums.filter(n => n === u)
     lengths.push(sets.length)   
  }

  const pairs = unique.map((u,i) => ({u, lengths: lengths[i]}))


let ranked = pairs.toSorted((a, b) => a.lengths - b.lengths)
let common = ranked.slice(0,3)
let score = common[0].u*common[1].u*common[2].u

  return score;
}
