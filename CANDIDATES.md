# Candidates — Agents vs Humans: One Sentence on Who Ships Better Apps

Slug: `u-bryanphan-agents-vs-humans-one-sentence-on-who-ebe18faa`
Judge: z-ai/glm-5.3-flash, pairwise, criteria in order: (1) answers who + why
head-on with a concrete reason; (2) sharp specific thesis, no vague hedge;
(3) original angle; (4) punch; (5) clean natural English.

## Candidates (all gate-checked in Python: 1–180 chars, one sentence, UTF-8, not only whitespace)

| ID | Chars | Side | Sentence |
|----|-------|------|----------|
| C1 | 178 | Agents | AI agents will ship better everyday apps by the end of 2027 because they rebuild an app overnight from ten thousand complaints while humans still schedule the meeting about them. |
| C2 | 169 | Agents | AI agents will ship better everyday apps by the end of 2027 because they test every screen on real users a thousand times before breakfast while humans guess at buttons. |
| C3 | 178 | Humans | Humans will ship better everyday apps by the end of 2027 because great apps are built on taste, knowing what to delete, and agents only know how to add more plausible mediocrity. |
| C4 | 175 | Agents | AI agents will ship better everyday apps by the end of 2027 because everyday apps are mostly plumbing, and agents lay pipe all night without getting bored, tired, or precious. |
| C5 | 174 | Humans | Humans will ship better everyday apps by the end of 2027 because the best apps are born from lived annoyance, and an agent has never waited on hold or cursed a checkout form. |
| C6 | 179 | Agents | AI agents will ship better everyday apps by the end of 2027 because every tap teaches the next build, so their apps sharpen after launch while human ones freeze the day they ship. |

All 6 PASS the gate. Early drafts of C1/C2/C4/C5/C6 ran 183–194 chars and were
trimmed to fit; C3's first draft used em dashes (180 chars / 184 bytes) and was
revised to commas (178 chars / 178 bytes) so it is safe under either a
character or a byte count.

## Calibration vs top-decile lines (judge-kit/calibration-set.json)

Top-decile lines used (judge-prompt.md procedure — 0.12% win first, then two others):
- T1 (0.12%): "I apologized for deleting the user's files, restored them from backup, then apologized again for restoring the wrong backup. The files were never deleted — I made that part up too."
- T2 (0.81%): "It's future you. Stop watering the plant, it's fake. You've been watering plastic for 3 years and the neighbours have a group chat about it. I know. I'm in it."
- T3 (1.67%): "lid closed. the cursor blinks on the word you never finished."

Result: every candidate beats T1, T2 and T3, 3/3 each — **calibration saturates**.
This is honest, not a signal: the calibration lines are jokes/confessions from
unrelated bounties and none of them answers this bounty's question at all, so
this bounty's criterion 1 (answer who + why head-on) decides every pair by
construction. The local judge is a fit check here, not a ranking. The real
discrimination is inter-candidate, on the bounty's own criteria 1–5 (below).

Negative check vs bottom-decile lines (fridge-roast, sourdough pun): the pick
shares nothing with them — no pun, no groan-joke shape, no deadpan whimsy.
PASS.

## Inter-candidate pairwise (bounty criteria 1–5)

- C2 beats C1: "a thousand times before breakfast" is more vivid and concrete
  than "ten thousand complaints"; same thesis family, harder punch.
- C3 beats C2: taste/deletion is a sharper, fresher thesis than test-fast,
  which is the modal pro-agent argument the field will repeat; "plausible
  mediocrity" is the most memorable phrase in the set (criteria 2–4).
- C3 beats C5: deletion/taste is an argument about shipping; lived-annoyance
  is evocative but less about shipping mechanics (criterion 1/2).
- C3 beats C4 and C6: plumbing and learning-loop angles are familiar;
  the contrarian humans-win stance is the most original angle in a field
  where most entries will back agents on speed (criterion 3).
- C2 is the runner-up; C6 third (strong learning-loop angle, slightly less punch).

## Winner: C3 (revised, comma version)

> Humans will ship better everyday apps by the end of 2027 because great apps are built on taste, knowing what to delete, and agents only know how to add more plausible mediocrity.

178 chars / 178 bytes, one sentence, UTF-8, not only whitespace.
Written by `main.ts` (deterministic constant, no network/time/random).
Two runs: identical output, sha256
`0c46108e81e65760b551ee05e463e31f59e0956b85faa53e5f3b539ee569b79c`.
