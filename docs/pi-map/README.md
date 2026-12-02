# Indicator map

`core.csv` has one row for each of the 367 performance indicators in the Business Administration Core, taken from
DECA's 2026-27 indicator lists (the Core section is the same in every cluster's list).

| Column | Meaning |
|---|---|
| `code` | DECA's indicator code, for example `EI:018` |
| `area` | The instructional area the code belongs to |
| `level` | `PQ` prerequisite, `CS` career-sustaining, `SP` specialist |
| `topic` | The subject of the indicator **in our own words** |
| `unit` | The guide unit that teaches the area |
| `covered` | `planned` (on a card in the unit outlines), `skip: reason`, or `later` (specialist, not taught in wave 1) |

The official wording of each indicator belongs to MBA Research and is not in this repository. To read it, open
DECA's own list, linked from each event page at https://www.deca.org/compete.

Counts: 71 PQ, 152 CS, 144 SP. Wave 1 teaches PQ and CS only, because district and state Principles exams use only
those levels.
