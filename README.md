# Closing the Loop: A Survey of Robot-Use Agents

Project homepage for the survey, served at https://robot-use-agents.github.io/.

`index.html` is a single self-contained page. The data block between the `GENERATED DATA` markers comes from the survey's source repository (`website/sync_data.py`); the rest of the page is edited here.

## Weekly update

- `updates.json`: papers found since the survey's cut-off, with their coding, and the date checked through.
- `build_weekly.mjs`: run `node build_weekly.mjs` to rebuild `weekly.md` and `papers.json` from the paper list in `index.html` and `updates.json`.
- `weekly.md`: the page that AI assistants read to make a weekly digest.
- `papers.json`: the full coded list.
- `rua-survey.pdf`: the current version of the paper.
