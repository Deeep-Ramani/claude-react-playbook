---
description: Review current changes with the react-reviewer subagent
---
Run `git diff` (and `git diff --staged`) to collect the current changes, then delegate a review to the `react-reviewer` subagent.
Summarise its findings as a short list ordered by severity, each with file:line and a suggested fix. Do not change code unless I ask.
