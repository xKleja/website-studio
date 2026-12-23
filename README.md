# Website studio

A studio of agents that builds one website for one thing: a company, a person, a dish, a country, whatever you name. No template, no two alike.

```
/website <the thing>, effort 2
```

A director finds out what your thing really is and decides what its website has to be. A team of agents builds it. Others, who had no part in it, judge it, until what remains is a choice and not a fault.

## Start

You need a coding agent that runs in a folder on your computer, Node 20 or newer, and git.

```bash
git clone https://github.com/xKleja/website-studio
cd website-studio
```

Open your agent in this folder and tell it once: **"Read AGENTS.md and set yourself up."** It knows its own ways best. Restart it if it asks you to.

Then type `/website`, your thing, and an effort from 1 to 5. Anything else that matters goes into the same line: whom it is for, what must never be in it, your own material, your screens, "surprise me".

**Effort is the size, never the quality.** 1 is one thing, said perfectly. 5 is a world. Higher numbers run many agents for a long time and use a lot of your plan, so begin with 1 or 2.

It gets better with the tools you have connected: MCP servers, a browser, your own collections. The director lists them first and tells every agent which ones to use.

**Before you start, know that**
- it downloads licensed material and installs tools inside the site's folder without asking, unless you say otherwise. It asks before it publishes, spends money or creates an account.
- setting up connects a small guard (`tools/door.mjs`) that runs before most tool calls in this folder. It only looks at whether somebody opens the locked notes, and it sends nothing. If your app can't run such a guard, the locked room is an agreement and not a lock. What setting up writes stays on your computer.

If something interrupts the work, write `/website continue`. It goes on where it stopped.

## How it decides

Everything is decided from the thing alone, on [one sheet](templates/DECISION.md), before anybody thinks about how to build it. Ten ideas, of which nine die. Five completely different answers to the question what this website *is*. What it will never do. Then a critic who had no part in it writes a verdict.

Only then does the room with the technical notes open. That knowledge is good, and that is the danger: show a maker a good technique too early, and they will say whatever the technique says best. The director never goes in at all. For each task one reader does, and comes back with at most twelve lines.

If the idea changes later, the door closes again, until there is a new verdict and a reason that has something to do with the thing.

## No two alike

Every finished site leaves a row in a list of what is used up. The next ten may not share its idea, its beginning, its end, its leading colour, its letters or the way one moves through it. The list and the sites stay on your computer.

## What is where

| | |
|---|---|
| [PROMPT.md](PROMPT.md) | the whole way of working: effort, finding out, deciding, team, gates, how it talks to you |
| [LESSONS.md](LESSONS.md) | mistakes that were made, so that they needn't be made again |
| `locked-notes/` | the closed room. If you like to be surprised, don't read it either |
| `kit/` | tools for finding, comparing and checking; empty on the first day |
| `studio/` | the agents and the command |
| `tools/` | sets up, starts a site, opens the door, keeps what was learned; `node tools/selftest.mjs` tries to break in |

If `/website` doesn't exist in your app, just write the same line without it: the thing and the effort. The agent knows what is meant.

## Honest limits

- The method comes from one large website that was built this way, in many rounds, with a demanding client. This general form is new and hasn't been proven on many things yet.
- An agent can find out what insiders say. It isn't one. Before you publish something about people, a faith, a family or a craft, show it to somebody who belongs to it.
- The door stops the common ways in and honest accidents. It can't stop an agent that is determined to cheat.
- A check can see that the sheet is filled in and judged. Whether the idea is good is still up to you.

## Licence

Take it. Use it, change it, sell it, build on it, for anything, without asking and without naming anybody ([MIT No Attribution](LICENSE)). The websites you make with it are yours.
