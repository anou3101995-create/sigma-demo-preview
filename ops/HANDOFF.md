# Handoff - Sigma Pharma demo team

Any AI agent: read `ops/board.json` first (machine) and this file (how to continue).
Last desk update: 2026-12-17 18:51 - round 19 (round 19 TNLD exact-original documents; Sigma demo v1.1.8 unchanged since 13.12).

## Read order
1. `ops/board.json` - one JSON object: fields
   `schema, updated, round, repo, rules, credits_total, lanes[], tasks[], next[]`.
2. `ops/packets/<task>.md` - the exact brief for a task (English, for lane models).
3. `ops/worklog.md` - append-only history, newest line last.
4. `ops/status.html` - the same data as a screen card.

## Continue the round
- [ ] **3-2** ປ້າຍປຸ່ມລາວສັ້ນໆ ສຳລັບ 360px + ຂະໜາດກົດ 44px _(lane L4)_ -> brief: `ops/packets/3-2.md`
- [ ] **3-3** ລະບົບກາດ v2: ຫົວກາດ + ຫົວຕາຕະລາງ ເປັນເທົາໝົດ _(lane L2)_ -> brief: `ops/packets/3-3.md`
- [ ] **3-4** ກວດ mobile 360/390 ຫາຈຸດເສຍໃໝ່ _(lane L3)_ -> brief: `ops/packets/3-4.md`
- [ ] **3-5** ກວດ A4 print + contrast _(lane L5)_ -> brief: `ops/packets/3-5.md`
- [ ] **3-6** ກວດຂໍ້ຄວາມລາວ (ຄຳປົນ, ຄຳຊ້ຳ, ຄຳຜິດ) _(lane L1)_ -> brief: `ops/packets/3-6.md`
- [ ] **3-7** ລົບໂລໂກອອກໝົດທຸກບ່ອນໃນເວັບ (header, invoice, icons) _(lane L2)_ -> brief: `ops/packets/3-7.md`
- [ ] **3-9** ກວດການໃຊ້ງານທຸກຈຸດໃນເດໂມ live (ລອງກົດຈິງ, ລາຍງານຈຸດເສຍ) _(lane L6)_ -> brief: `ops/packets/3-9.md`
- [ ] **3-10** ແກ້ຈຸດເສຍທີ່ກວດພົບ (menu/scroll, ຂໍ້ມູນຂ້າມ role) ໃນ branch ດຽວ -> brief: no brief yet - ask the lead for one
- [ ] **19-FIX** L5 fix all Round 19 mismatches on r19/exact-docs _(lane L5)_ -> brief: no brief yet - ask the lead for one
- [ ] **19-2** ກວດສອບ TNLD ປະຈຸບັນ ແລະ Legacy ທຽບກັບ originals (navigation, forms, calculations, print, storage, TNLD Transit) _(lane L4)_ -> brief: no brief yet - ask the lead for one

For a task you take:
1. Branch from `main`: `feature/task-<task-id>`. Never work on `main`.
2. Do only that task's files; do not edit files another task owns.
3. Open **one** PR into `main`. Never merge, never deploy; the Owner merges.
4. Return: branch name, files changed, diff or findings, screenshots 1440 / 390 / 360.

## Where the code stands
- `main` = the live demo https://anou3101995-create.github.io/sigma-demo-preview/2026/ - it changes only after a PR is merged.
- Open PRs: https://github.com/anou3101995-create/sigma-demo-preview/pulls?q=is%3Apr+is%3Aopen
- One PR per round; do not merge and do not deploy, the Owner merges.

## Write back
Only the data files on branch `ops/secretary-log` change:
- set the task `status` (`todo` -> `doing` -> `done`) and `result`, `branch`, `pr` in `ops/board.json`;
- append one line to `ops/worklog.md`: `- YYYY-MM-DD HH:MM | <lane> <task> <result>`.

On the desk machine use the script instead of editing by hand:
`node chain/secretary.mjs assign <lane> <task>` -> `done <lane> "<result>"` -> `sync`.

## Credit rule
a lane under 50 credits is exhausted; the next account continues the same task. Total now: NaN credits across 6 lanes.

## Hard rules
- one branch and one PR per round; never push to main
- lanes never merge and never deploy
- a lane under 50 credits is exhausted; the next account continues the same task
- no purple or magenta UI; neutral gray 1px borders, teal accent
- check the live demo after a merge before calling it done
- never touch production, Cloudflare/D1, payments or customer data.
- secrets never go into these files.
