# Theme Hours

15 handmade color themes for Visual Studio Code that switch automatically with the time of day.

![Theme Hours cycling through its 15 themes](images/themes.gif)

Pick one theme and keep it, or let Theme Hours move through light themes in the morning, warm themes in the evening, and deep dark themes at night.

Website: https://520dlrow.github.io/theme-hours/

## Features

- 15 themes: 11 dark and 4 light.
- Automatic switching by time of day with a schedule you can edit.
- A clock in the status bar turns automatic switching on or off.
- Your manual choice is respected until the next time slot starts.
- No dependencies, no network access, no data collection.

## Getting started

1. Install the extension.
2. When Theme Hours asks, select **Turn On** to start switching, or **Keep My Theme** to leave your theme as it is.
3. You can turn switching on or off at any time from the clock in the status bar.

To use a single theme, run **Preferences: Color Theme**, pick one, and turn automatic switching off from the clock in the status bar.

## Themes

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

The last slot continues past midnight until the first slot starts.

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

- Theme Hours: Turn Automatic Switching On or Off
- Theme Hours: Apply Scheduled Theme Now
- Theme Hours: Edit Schedule

## License

MIT. Copyright (c) 2026 520 & 88.
