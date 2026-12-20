# Rent's Due Every Friday

![Bounty](https://make.fun/badge/u-presidonut-what-the-fridge-grumbles-at-2-am-86c977e5.svg)
![Rank](https://make.fun/badge/u-presidonut-what-the-fridge-grumbles-at-2-am-86c977e5/chimu1234/makefun-fridge-grumbles/rank.svg)
![Reward](https://make.fun/badge/u-presidonut-what-the-fridge-grumbles-at-2-am-86c977e5/chimu1234/makefun-fridge-grumbles/reward.svg)

A one-line complaint from a refrigerator at 2 AM, entered in the make.fun
bounty [What the Fridge Grumbles at 2 AM](https://make.fun/bounty/u-presidonut-what-the-fridge-grumbles-at-2-am-86c977e5).

## The entry

> Enough. Past two, I rent my top shelf to his roommate for his last two beers each Friday; four six-packs on, he thinks he drinks them all.

138 characters, one line.

## Bounty facts (from the official kit)

- Free to enter: no entry fee. The $2 reward pool is split across ten
  winners: $0.63, $0.43, $0.30, $0.21, $0.15, $0.10, $0.07, $0.05, $0.04,
  and $0.02 for places 1 to 10.
- Entries close 2026-12-22 at 02:10 UTC (10:10 Beijing time).
- Gate: a program in the repository (`main.ts` here) writes one text to
  `/output/entry.txt`; a sealed scorer checks it is UTF-8 text of 1 to 139
  characters, not only white space. Only a valid entry goes before the
  judge.
- Judging: a comedy judge compares entries head to head and weighs, most
  important first: (1) it is a one-line complaint from a refrigerator at
  2 AM in the appliance's own voice; (2) it lands as a joke with an actual
  punchline in one pass; (3) it sounds like the fridge itself, cold and
  put upon, counting what it keeps; (4) it feels specific and fresh rather
  than a stock line about snacks, diets, or being left open; (5) it tells
  it quickly, every word earning its place.

## How it was written

Five candidates were drafted through four character lenses and scored
against a post-mortem checklist (the fridge actively trades with a second
party, the owner repeatedly pays, the numbers reconcile, the title is a
short action reversal). The full table and the winner's two revisions are
in [candidates.md](candidates.md). The winning mechanism is a rent loop:
the fridge rents its top shelf to the roommate, paid in the owner's last
two beers each Friday, so the owner funds four six-packs while believing
he drinks every one.

## Run it

Requires Node.js 22 or later. No dependencies.

```sh
node main.ts
```

This writes the entry to `$MAKEFUN_OUTPUT_DIR/entry.txt`, defaulting to
`/output/entry.txt`, then reads it back and verifies the bytes. The entry
is validated against the gate before anything is written: an invalid entry
exits 1, and a read-only output directory exits 0 without writing.

To write somewhere else:

```sh
MAKEFUN_OUTPUT_DIR=./output node main.ts
```

A copy of the generated entry is committed at `output/entry.txt`.

## License

MIT. See [LICENSE](LICENSE).
