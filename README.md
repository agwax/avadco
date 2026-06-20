# avadco

AI coding skills for Claude Code, OpenAI Codex CLI, and other AI coding agents.

`avadco` installs focused slash commands for planning, review, QA, security,
documentation, browser testing, and shipping workflows.

## Install

Requirements: Git, Bun, and at least one supported AI coding agent.

### Claude Code

Open Claude Code and paste this. Claude does the rest.

> Install avadco: run `rm -rf ~/.claude/skills/avadco && git clone --depth 1 https://github.com/agwax/avadco.git ~/.claude/skills/avadco && cd ~/.claude/skills/avadco && ./setup --host claude --skill-prefix avadco`

Restart Claude Code after setup so it reloads the installed skills.

### Other AI Agents

Clone the public package, then run setup for the host you use:

```bash
rm -rf ~/avadco
git clone --depth 1 https://github.com/agwax/avadco.git ~/avadco
cd ~/avadco

./setup --host codex --skill-prefix avadco
```

You can also install for multiple hosts from the same checkout:

```bash
./setup --host claude --skill-prefix avadco
./setup --host codex --skill-prefix avadco
```

| Agent | Flag | Skills install to |
|-------|------|-------------------|
| Claude Code | `--host claude` | `~/.claude/skills/` |
| OpenAI Codex CLI | `--host codex` | `~/.codex/skills/avadco-*/` |
| OpenCode | `--host opencode` | `~/.config/opencode/skills/avadco-*/` |
| Cursor | `--host cursor` | `~/.cursor/skills/avadco-*/` |
| Factory Droid | `--host factory` | `~/.factory/skills/avadco-*/` |
| Slate | `--host slate` | `~/.slate/skills/avadco-*/` |
| Kiro | `--host kiro` | `~/.kiro/skills/avadco-*/` |

## Common Commands

```text
/avadco-office-hours
/avadco-plan-ceo-review
/avadco-plan-eng-review
/avadco-review
/avadco-qa
/avadco-qa-only
/avadco-cso
/avadco-investigate
/avadco-ship
/avadco-land-and-deploy
/avadco-document-generate
/avadco-document-release
/avadco-browse
```

## Update

For the Claude Code quick-install path:

```bash
cd ~/.claude/skills/avadco
git pull --ff-only
./setup --host claude --skill-prefix avadco
```

For the shared `~/avadco` checkout:

```bash
cd ~/avadco
git pull --ff-only

./setup --host claude --skill-prefix avadco
./setup --host codex --skill-prefix avadco
```

## Notes

- The public package lives at `https://github.com/agwax/avadco`.
- The public repo is a subtree export, so `setup` is at the repo root. There is
  no `upstream/` directory in the install command.
- Commands are namespaced with `avadco` to avoid conflicts with other skill
  packs.
- Use `--no-prefix` only if you intentionally want flat command names such as
  `/review` and `/qa`.
