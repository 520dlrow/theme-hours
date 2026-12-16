<p align="center">
  <img src="images/hero.svg" alt="Theme Hours: a 24-hour dial sweeps around while the banner changes through the themes" width="100%">
</p>

<p align="center">
  <a href="https://520dlrow.github.io/theme-hours/"><b>Website</b></a> &nbsp;&nbsp;
  <a href="https://marketplace.visualstudio.com/items?itemName=520dlrow.theme-hours"><b>Marketplace</b></a> &nbsp;&nbsp;
  <a href="https://github.com/520DLROW/theme-hours/releases/latest"><b>Download .vsix</b></a>
</p>

<p align="center">
  <img src="https://img.shields.io/visual-studio-marketplace/v/520dlrow.theme-hours?label=Marketplace&color=1f3a8a" alt="Marketplace version">
  <img src="https://img.shields.io/visual-studio-marketplace/i/520dlrow.theme-hours?color=0e6e7e" alt="Installs">
  <img src="https://img.shields.io/github/license/520DLROW/theme-hours?color=7a5c33" alt="MIT license">
</p>

## What it does

Theme Hours is a pack of 15 handmade color themes for Visual Studio Code. Pick one and keep it, or let the extension change your theme as the day goes on: light in the morning, warm in the evening, deep and dark at night.

<img src="images/timeline.svg" alt="The default schedule across 24 hours, with a marker sweeping from left to right" width="100%">

The strip above is the default schedule. Each slot lasts until the next one begins, and the last slot carries past midnight.

## Install

<img src="images/install.svg" alt="A terminal typing the install command and confirming the extension was installed" width="100%">

**From VS Code.** Open the Extensions view with `Ctrl+Shift+X` (`Cmd+Shift+X` on a Mac), search for **Theme Hours**, and select **Install**.

**From the command line.**

```bash
code --install-extension 520dlrow.theme-hours
```

**From a .vsix file.** Download `theme-hours-1.0.1.vsix` from the [latest release](https://github.com/520DLROW/theme-hours/releases/latest). Open the Extensions view, select the three dots at the top, choose **Install from VSIX**, and pick the file. Use this route in editors that don't read the Visual Studio Marketplace, such as VSCodium.

Then open the Command Palette and run **Theme Hours: Apply Scheduled Theme Now**, or wait for the next time slot.

## The themes

Eleven dark and four light.

| | |
|---|---|
| ![Mint Tea](images/mint-tea.png) | ![Midnight Blue](images/midnight-blue.png) |
| ![Deep Ocean](images/deep-ocean.png) | ![Cobalt](images/cobalt.png) |
| ![Warm Ember](images/warm-ember.png) | ![Soft Dawn](images/soft-dawn.png) |
| ![Sand](images/sand.png) | ![Black and Green](images/black-and-green.png) |
| ![Black and Red](images/black-and-red.png) | ![Black and Gold](images/black-and-gold.png) |
| ![Pink](images/pink.png) | ![Sky Blue](images/sky-blue.png) |
| ![Cozy](images/cozy.png) | ![Purple](images/purple.png) |
| ![Old Paper](images/old-paper.png) | |

## Default schedule

| From | Theme |
|---|---|
| 05:00 | Soft Dawn |
| 08:00 | Sky Blue |
| 11:00 | Sand |
| 14:00 | Old Paper |
| 17:00 | Warm Ember |
| 19:00 | Cozy |
| 21:00 | Midnight Blue |
| 23:00 | Black and Green |

## Settings

| Setting | Default | Description |
|---|---|---|
| `themeHours.enabled` | `true` | Turn automatic switching on or off. |
| `themeHours.schedule` | see above | List of `{ "from": "HH:MM", "theme": "Theme Name" }` slots in 24-hour time. |

Example:

```json
"themeHours.schedule": [
  { "from": "06:00", "theme": "Sky Blue" },
  { "from": "12:00", "theme": "Sand" },
  { "from": "18:00", "theme": "Black and Gold" }
]
```

## Commands

Open the Command Palette and type "Theme Hours".

| Command | What it does |
|---|---|
| Theme Hours: Turn Automatic Switching On or Off | Also available from the clock in the status bar. |
| Theme Hours: Apply Scheduled Theme Now | Switches to the theme for the current time, even when automatic switching is off. |
| Theme Hours: Edit Schedule | Opens the schedule in your settings. |

## Privacy

Theme Hours reads your computer's clock and updates one setting, `workbench.colorTheme`. It makes no network requests and collects nothing.

## License

MIT. Copyright (c) 2026 520 & 88.
