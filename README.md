# Advent of Code 2026

My solutions, written in TypeScript as a way to learn TypeScript, git and Claude Code.

---

## Daily routine (copy top to bottom)

Replace `1` / `01` with today's day number.

```bash
# 1. Start from the latest main
git switch main
git pull

# 2. Make today's branch
git switch -c day-01

# 3. Create today's files
npm run new -- 1

# 4. Fill in the 3 files (see "What to fill in" below), then start the tests.
#    Leave this running; it re-checks every time you save.
npm test

# 5. Run it: checks the example first, then runs your real input if the example passed
npm run solve -- 1

# 6. Save your progress (do this after part 1 AND after part 2)
git add -A
git commit -m "Solve day 1 part 1"

# 7. When both parts are done: merge into main and upload
git switch main
git merge day-01
git push
```

---

## What to fill in each day

`npm run new -- 1` creates `src/day01/` with these files:

| File | What to put in it | When |
|---|---|---|
| `example.txt` | The example from the puzzle text (the small block of data) | When you read part 1 |
| `expected.ts` | The example answer the puzzle gives, e.g. `part1: 142` | Part 1 now, `part2` when you unlock it |
| `input.txt` | Your real puzzle input ("get your puzzle input" link) | Before running for real |
| `solution.ts` | **Your code** in `part1()` and `part2()` | The fun bit |
| `example2.txt` | *Optional:* only if part 2 gives a *different* example | Part 2, if needed |

You don't need to edit `solution.test.ts`. It reads `example.txt` and `expected.ts` by itself, and skips each part until you've filled in its expected answer.

> `example*.txt` and `input.txt` are gitignored. AoC asks that puzzle content
> isn't shared, so they never reach GitHub.

---

## All the commands

### Project scripts
| Command | What it does |
|---|---|
| `npm run new -- 1` | Creates `src/day01/` from the template |
| `npm test` | Runs the example tests, re-running each time you save (press `q` to quit) |
| `npm run solve -- 1` | For each part: runs the example (✓ true / ✗ false), then your real `input.txt` if the example passed |
| `npm run solve -- 1 --example` | Example only, skips the real input |
| `npx tsc` | Type-checks everything (no output means no errors) |

### Git
| Command | What it does |
|---|---|
| `git status` | What's changed and what's staged. Run it often |
| `git switch -c day-01` | Creates a new branch and moves onto it |
| `git switch main` | Moves back to an existing branch |
| `git branch` | Lists branches (`*` marks the current one) |
| `git add -A` | Stages all changes for the next commit |
| `git commit -m "message"` | Saves the staged changes with a message |
| `git log --oneline` | Lists commits, one per line |
| `git diff` | Shows unstaged changes line by line |
| `git merge day-01` | Brings `day-01`'s commits into the current branch |
| `git push` | Uploads commits to GitHub |
| `git pull` | Downloads commits from GitHub |

### VS Code (with one of the day's files open)
| Shortcut | What it does |
|---|---|
| **⇧⌘B** | Runs that day: example first (✓/✗), then real input |
| **Terminal → Run Task… → AoC: example only** | Just the example |
| **⌃`** | Opens and closes the built-in terminal |
| **Testing sidebar** (flask icon) | ▶ buttons for each test (needs the Vitest extension) |

---

## Asking Claude for help

Claude is set up as a tutor (see `CLAUDE.md`): hints, not answers.

- "Here's what I think day 1 is asking: … Is that right?"
- "Give me a hint." (then "another hint" to go one level deeper)
- "Look at my day 1 solution. What's wrong?"
- "Walk me through my code line by line."
- "I've solved it. Show me another approach."
- "Show me the solution." (only if you're truly stuck)

---

## Troubleshooting

| You see | It means |
|---|---|
| `zsh: command not found: it` | oh-my-zsh's update prompt ate the `g`. Wait for `➜`, or run `omz update` once |
| `src refspec main does not match any` | Nothing is committed yet. Commit first, then push |
| `… is empty. Paste … in.` | Exactly what it says |
| `✗ false: expected 142` | Your code gives a different answer on the example |
| `real: skipped (fix the example first)` | The example failed, so the real answer would almost certainly be wrong too |
| `(no expected answer in expected.ts yet)` | Fill in `expected.ts` for that part |
| `⚠ example not checked` | A real answer was printed, but the example wasn't verified, so submit with care |
