# Domain docs

This repository is single-context: one glossary and one set of decisions, both at the root.

## Before you explore the code

- Read `GLOSSARY.md`.
- Read the decisions in `docs/adr/` that touch the area you will change.

## Use the glossary

Use the terms from `GLOSSARY.md` in issue titles, scenarios, code, and documents. Each entry lists the words to avoid.

If a concept has no term, first check whether an existing term fits. If none fits, report the gap and add the term with `/domain-modeling`.

## Conflicts with a decision

If your proposal contradicts an ADR, say so and give the reason to reopen it:

> _Contradicts ADR-0001 (Cucumber.js as the BDD runner), but worth reopening because…_
