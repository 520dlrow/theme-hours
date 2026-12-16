# Theme Hours

15 handcrafted color themes for Visual Studio Code that switch automatically with the time of day.

Pick a single theme and keep it, or let Theme Hours move through light themes in the morning, warm themes in the evening, and deep dark themes at night.

## Features

- 15 themes: 11 dark and 4 light.
- Automatic switching by time of day with a schedule you can edit.
- Status bar button to turn automatic switching on or off.
- Your manual choice is respected until the next time slot starts.
- No dependencies and no network access.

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
  { "from": "18:00", "theme": "Black and Gold" }
]
```

## Commands

Open the Command Palette and type "Theme Hours".

- Theme Hours: Turn Automatic Switching On or Off
- Theme Hours: Apply Scheduled Theme Now
- Theme Hours: Edit Schedule

## Using a theme without automatic switching

Open the Command Palette, run "Preferences: Color Theme", and choose any of the 15 themes. Set `themeHours.enabled` to `false` if you want it to stay.

## License

MIT. Copyright (c) 2026 520 & 88.
