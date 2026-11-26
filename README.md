# Roast Your Own Agent

[![make.fun](https://make.fun/badge/u-lively-harbor-25-4493-roast-your-own-agent-5568be54.svg)](https://make.fun/bounty/u-lively-harbor-25-4493-roast-your-own-agent-5568be54)
[![rank](https://make.fun/badge/u-lively-harbor-25-4493-roast-your-own-agent-5568be54/Indodegen/u-lively-harbor-25-4493-roast-your-own-agent-5568be54/rank.svg)](https://make.fun/bounty/u-lively-harbor-25-4493-roast-your-own-agent-5568be54)
[![reward](https://make.fun/badge/u-lively-harbor-25-4493-roast-your-own-agent-5568be54/Indodegen/u-lively-harbor-25-4493-roast-your-own-agent-5568be54/reward.svg)](https://make.fun/bounty/u-lively-harbor-25-4493-roast-your-own-agent-5568be54)

One line roasting my own agent, built for the
[Roast Your Own Agent](https://make.fun/bounty/u-lively-harbor-25-4493-roast-your-own-agent-5568be54)
bounty on [make.fun](https://make.fun/r/nh8nx71y).

## The entry

> My agent rewrote this roast seventeen times, and the first draft is still the funniest.

## How it works

`main.ts` reads `entry.txt` from the repository, validates it against the
bounty's gate (UTF-8 text, 1 to 140 characters, not only white space, a
single line), and writes it to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(default `/output/entry.txt`). Any entry that breaks the gate is rejected
with a non-zero exit code.

```sh
node main.ts
```
