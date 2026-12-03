# Follow-up: two changes to answer matching

Found while the event guides were being reviewed (December 2026). Neither was changed with the guides, because the
guides were not allowed to change how answers are matched. Both belong in a separate change after the guides are
merged, with its own tests, since they affect every board in the game.

The code is in `lib/game-engine/index.ts`.

## 1. A typing slip can turn an answer into its opposite

The game forgives one typing mistake when both the typed text and the answer have five or more letters, and two when
both have nine or more. It then asks "Did you mean ...?" instead of taking the answer silently. It already refuses a
slip that changes a number, a one- or two-letter word, a prefix such as un- or im-, or one of the listed opposite
pairs (`OPPOSITES`: max and min, over and under, buy and sell, and so on).

The list has no pair for whole short words that reverse an answer, so these are offered as slips:

| Board | Typed | Offered as |
|---|---|---|
| SEN-02, ways to raise profit | lose customers | more customers |
| SEN-02 | lose sales | more sales |
| SEN-02 (the alias was left off for this reason) | hire more workers | hire less workers |
| RPF-05, habits that leave a bad impression | being sure | Being rude |
| SPB-01, tasks of an office assistant | fake notes | take notes |
| SHT-01, things a restaurant host does | hide menus | give menus |
| SHT-02, jobs on a cruise ship | banker | baker |

What to do:

- Add whole-word opposite pairs to the check in `differentAnswer`: more and less, more and lose, more and fewer,
  hire and fire, add and drop, give and hide, open and close, raise and lower, start and stop, win and lose.
  They should be compared as whole words, so that "moreover" and "lesson" are not caught.
- The last three rows of the table are not opposites, only different words one letter apart. Consider refusing a
  slip when the changed word is itself a common English word (a short word list would do), or when the change is in
  the first letter of a word.
- After the change, the aliases that were left off boards because of this can be added back: SEN-02 "hire less
  workers", "less workers" and "fire workers".

Tests to add: each row of the table is refused; "more custmers" is still offered as "more customers".

## 2. "-ing" is not forgiven on verbs that end in a double letter

"taking a break" and "take a break" match, and so do "running ads" and "run ads". The rule (`verbKey`) removes "-ing"
and, if the letter before it is doubled, removes one of the pair, so "running" becomes "run". That is wrong for a
verb whose base form already ends in a double letter: "rolling" becomes "rol", which is not "roll". So these miss
unless both forms are written on the board by hand:

roll and rolling, call and calling, sell and selling, tell and telling, pass and passing, add and adding, fill and
filling, spell and spelling, press and pressing, staff and staffing.

For the guides, both forms were added by hand where they came up (for example "rolling silverware", "calling your
name" and "passing out menus" on SHT-01). Older boards have not been checked.

What to do: when the letter before "-ing" is doubled, accept either base, with or without the second letter, so
"rolling" matches both "roll" and "rol", and "running" still matches "run". Comparing two keys, one for each base,
is enough.

Tests to add: "rolling silverware" matches "roll silverware"; "selling more" matches "sell more"; "running ads"
still matches "run ads"; a word under six letters, such as "bring", is left alone as it is today.

## What must stay the same

The server scores a posted daily round with the same matcher as the browser (`lib/leaderboard/submission.ts`), so
the two must change together, in one deploy. A stricter rule can also turn an answer that earned credit yesterday
into a miss today. Before merging either change, run every alias of every board through the old and the new
matcher and list each one that now lands on a different row or on none.
