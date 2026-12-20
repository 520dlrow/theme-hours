# Security Policy

## Supported versions

Only the latest release receives security fixes.

| Version | Supported |
|---|---|
| 1.0.x | Yes |
| Older | No |

## What Theme Hours does

Theme Hours reads your computer's clock and updates one setting, `workbench.colorTheme`. It has no dependencies, makes no network requests, runs no external programs and collects no data. The attack surface is small, but reports are still welcome.

## Reporting a vulnerability

Please don't report security problems in public issues, discussions or pull requests.

Use one of these private routes:

1. **GitHub private report.** Open the [Security tab](https://github.com/520DLROW/theme-hours/security/advisories/new) of the repository and select **Report a vulnerability**.
2. **Email.** Write to Mc88.dev@gmail.com with the subject `Theme Hours security`.

Please include:

- A description of the problem and why it matters.
- The steps to reproduce it.
- The Theme Hours version, VS Code version and operating system.
- Any proof of concept, kept as small as you can.

## What to expect

- A reply within 7 days to confirm we received your report.
- An update on our assessment within 14 days.
- A fix released as soon as it is ready, and a note in the [changelog](CHANGELOG.md).
- Credit in the release notes if you want it.

Please give us a reasonable amount of time to fix the problem before you share it publicly.

## Scope

In scope:

- The extension code in `extension.js` and the manifest in `package.json`.
- The theme files in `themes/`.
- The website in `docs/`.
- The GitHub workflows in `.github/workflows/`.

Out of scope:

- Vulnerabilities in VS Code itself. Report those to [Microsoft](https://github.com/microsoft/vscode/security/policy).
- Vulnerabilities in GitHub or the Visual Studio Marketplace. Report those to the respective service.
- Problems that need a computer you already control and gain you nothing new.
