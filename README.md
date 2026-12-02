# Advent of Code 2026

My solutions, written in TypeScript as a way to learn TypeScript, git and Claude Code.

## Daily routine

```bash
git switch main && git pull          # start from the latest main
git switch -c day-01                 # a new branch for today
npm run new -- 1                     # scaffold src/day01/
# paste the puzzle input into src/day01/input.txt and the example into the test
npm test                             # run the tests (they re-run each time you save)
npm run solve -- 1                   # run against the real input
git add -A && git commit             # commit your progress
git switch main && git merge day-01 && git push
```
