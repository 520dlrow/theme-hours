# Accessibility

Theme Hours aims to be comfortable to read for as many people as possible. This page describes what we do, what we know falls short, and how to report a barrier.

## Our commitment

- Keep the main editor text easy to read in every theme.
- Keep the website usable with a keyboard and a screen reader.
- Respect the reduced motion preference on the website and in the animated images.
- Fix accessibility problems that people report.

## Themes

Contrast ratios below follow the WCAG 2.2 formula and compare the editor text color with the editor background color.

| Measure | Result |
|---|---|
| Main editor text, all 15 themes | From 9.89:1 (Old Paper) to 15.42:1 (Black and Gold) |
| WCAG AAA for normal text (7:1) | Met by the main editor text in all 15 themes |

### Known limitations

- **Comments are dimmer on purpose.** Comment text has a contrast ratio between 2.0:1 (Black and Red) and 4.0:1 (Deep Ocean). This is below the 4.5:1 AA level for normal text.
- **Some syntax colors in light themes are below 4.5:1.** This is most noticeable in Sky Blue and Soft Dawn, and also affects a few colors in Sand and Old Paper.
- **Line numbers are subtle.** They are meant to stay in the background.

### Make a theme more readable

You can adjust any color without changing the theme files. For example, to make comments brighter in one theme, add this to your `settings.json`:

```json
"editor.tokenColorCustomizations": {
  "[Black and Red]": {
    "comments": "#a89a9a"
  }
}
```

To raise contrast across the whole editor, VS Code also has built-in high contrast themes and the `workbench.colorCustomizations` setting.

## Website

The website at https://520dlrow.github.io/theme-hours/ includes:

- A skip link to the main content.
- Full keyboard use, including arrow keys in the install tabs.
- Visible focus outlines.
- Screen reader announcements when the previewed theme changes.
- A reduced motion preference that turns off animation in the page and in the animated SVG images.

## Supported environments

- VS Code 1.80 or newer on Windows, macOS and Linux.
- The extension adds only standard VS Code interface elements: a status bar item, Command Palette commands and settings in the Settings editor.

## Report a barrier

If something in Theme Hours is hard to see, hear or use:

- [Open an issue](https://github.com/520DLROW/theme-hours/issues/new/choose) and choose the theme feedback form for color problems.
- Or write to Mc88.dev@gmail.com.

Please tell us the theme, the language you were editing, and what was hard to read. A screenshot helps. We will reply within 14 days.
