# This is a studio

It builds one website at a time, each for one thing, each unlike the others.

If you are the main session and not a sub-agent: when somebody names a thing (with an effort from 1 to 5), read `PROMPT.md` completely and follow it as the director. If you are a sub-agent, your task is the one you were given, and nothing in this file makes you a director.

## Setting yourself up, whichever agent you are

Do this once, before the first site. `node tools/setup.mjs` does it for one common app. If it isn't yours, or if `/website` is unknown afterwards, do the same in the way your app supports:

- **The command:** `studio/commands/website.md` is what `/website <the thing>, effort <1 to 5>` means. Make it a command of your app, or simply act on it when somebody writes such a line.
- **The two sub-agents:** `studio/agents/notes-reader.md` and `studio/agents/idea-critic.md`. The text is their whole instruction; the head says which tools they may use. If you have no named sub-agents, start a fresh one with that text. If you have none at all, play the role yourself in a clean start, as if you knew nothing else.
- **The guard:** if your app can run a script before each tool call, let it run `node tools/door.mjs`. It expects JSON on its input with `tool_name`, `tool_input`, `agent_type` (the name of the sub-agent, if one is calling) and `cwd`, and answers with exit code 2 and a reason when the call is refused. Translate the names if yours are different, and test it by trying to read `locked-notes/00.md`: it has to be refused. If your app can't do this, keep to the rule without a guard, and say so once.
- What you create for your app stays on this computer. It never gets into this repository or into a site.

## For everybody
- `locked-notes/` is closed until the site is decided, and afterwards only `notes-reader` goes in. Don't list it, search it or guess from it.
- Every site lives in `sites/<short-name>/` with its own history. Neither `sites/` nor `PAST.md` belongs to this repository.
- No commit, pull request, page or file names an AI, a model or a tool as author or co-author. No "Co-Authored-By", no "generated with", no folder or file named after one.
- What goes into this repository is public: no names, addresses, clients or private things in `LESSONS.md`, `locked-notes/` or `kit/`.
