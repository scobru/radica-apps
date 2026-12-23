# Freenet apps

`apps.json` is the one list of Freenet apps shown by [Radica](https://github.com/scobru/radica) (Apps, ecosystem list)
and [Liliput](https://github.com/scobru/liliput) (Freenet). Add, change or remove an app here, not in those repositories.

## An app

| Field | | |
|---|---|---|
| `id` | required | stable lowercase name; do not change it once published |
| `name` | required | name of the app |
| `group` | required | `communication`, `media`, `tools` or `identity` |
| `key` | | contract key of its site on Freenet |
| `web` | | address of an app that runs outside Freenet |
| `repo` | | source code or downloads |
| `label` | | what it is in a word or two ("Mail"), for launchers |
| `what` | | what it does, in one line |
| `author` | | who makes it |

At least one of `key`, `web`, `repo`. Check the file with `node check.mjs` (no dependencies; CI runs it too).

## How it reaches the apps

Each app keeps a copy of `apps.json` in its own repository and ships it in its build. A daily workflow there
(`sync-apps.yml`, also started by hand) reads `main` here, checks it and opens a pull request when the list changed.
The new list reaches people with that app's next release.

Radica shows every app but itself; Liliput shows the ones with a `key`.

Why a copy and not a download while the app runs: Freenet only lets a page connect to the node that serves it, so Radica
cannot fetch from GitHub; a download would also show each reader's IP address to GitHub and fail offline. The pull request also
gives a person the chance to look at a changed key before it ships.

Not covered by the list: how an app is wired into Radica (icon, "integrated" badge, built-in page) stays in Radica's
`ui/src/ecosystem.ts`. Keys Radica's code itself uses (Viso, FreeTunes, …) are also in its modules; its tests fail when they
differ from this list.
