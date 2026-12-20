# Contributing to Theme Hours

Thanks for helping make Theme Hours better. This page explains how to report a problem, suggest a change, and send a pull request.

By taking part you agree to follow the [Code of Conduct](CODE_OF_CONDUCT.md).

## Ways to help

- **Report a bug.** Use the [bug report form](https://github.com/520DLROW/theme-hours/issues/new/choose).
- **Give theme feedback.** Low contrast, a color that looks wrong in one language, a missing token: use the theme feedback form and include a screenshot.
- **Suggest a feature.** Use the feature request form and describe the problem you want solved.
- **Improve the docs.** Fixes to the README, the website text and the Marketplace page are welcome.
- **Send code.** Pick an open issue or open one first to talk about your idea.

Security problems don't go in public issues. See [SECURITY.md](SECURITY.md).

## Before you start

For anything bigger than a small fix, open an issue first. It saves you time if the change doesn't fit the project.

The goals of the project:

- 15 handmade themes that stay easy to read.
- Automatic switching by time of day that never gets in the way.
- No dependencies, no network access, no data collection.

Changes that add dependencies, telemetry or network requests will not be accepted.

## Set up

You need Git and VS Code 1.80 or newer. Node.js 20 or newer is only needed to build the package.

```bash
git clone https://github.com/520DLROW/theme-hours.git
cd theme-hours
code --extensionDevelopmentPath=.
```

This opens a second VS Code window with your local copy of the extension loaded. Edit the files, then run **Developer: Reload Window** in that second window to see your changes.

To preview the website:

```bash
python3 -m http.server -d docs 8080
```

To build a `.vsix` file:

```bash
npx --yes @vscode/vsce package
```

## Project layout

| Path | What it holds |
|---|---|
| `extension.js` | Schedule logic, status bar item and commands |
| `package.json` | Manifest, settings, commands and the list of themes |
| `themes/` | One JSON file per color theme |
| `docs/` | The website served by GitHub Pages |
| `docs/themes.js` | Theme colors used by the website preview |
| `images/` | Images used by the README and the Marketplace page |
| `MARKETPLACE.md` | The readme shown on the Marketplace |
| `CHANGELOG.md` | Release notes |

## Code style

- Keep the code free of comments. Name things clearly instead.
- Use plain JavaScript with no build step and no dependencies.
- Match the formatting of the file you are editing: two spaces, single quotes in JavaScript, double quotes in JSON.
- Keep the extension small. Every feature should earn its place.

## Changing a theme

When you change the colors of a theme:

1. Edit the file in `themes/`.
2. Check that the main editor text stays readable. Aim for a contrast ratio of at least 7:1 against the editor background.
3. Update the matching entry in `docs/themes.js` if a color the website uses has changed.
4. Replace the screenshot in `images/` if the look changed noticeably.
5. Add a line to `CHANGELOG.md`.

When you add a theme:

1. Add `themes/<name>-color-theme.json`.
2. Add the theme to `contributes.themes` in `package.json`, and to the `enum` of `themeHours.schedule`.
3. Add it to `docs/themes.js`.
4. Add a screenshot to `images/` and add it to the tables in `README.md` and `MARKETPLACE.md`.
5. Update the theme count in `package.json`, `README.md`, `MARKETPLACE.md` and the website.

## Commits and pull requests

- Create a branch from `main`.
- Keep each pull request focused on one change.
- Write commit messages in the present tense, starting with a verb: `Fix schedule sorting`, `Add Dusk theme`.
- Fill in the pull request template. Add screenshots for any change that affects how a theme or the website looks.
- Update `CHANGELOG.md` under **Unreleased**.
- Test your change by running the extension in a development window.

A maintainer will review your pull request. Small fixes are usually merged quickly. Larger changes may need a few rounds of feedback.

## Questions

Open an issue, or write to Mc88.dev@gmail.com.
