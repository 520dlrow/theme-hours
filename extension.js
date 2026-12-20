const vscode = require('vscode');

const SECTION = 'themeHours';
const SLOT_KEY = 'themeHours.lastSlot';
const TIME_PATTERN = /^([01]\d|2[0-3]):([0-5]\d)$/;
const CHECK_INTERVAL_MS = 60 * 1000;

const FALLBACK_SCHEDULE = [
  { from: '05:00', theme: 'Soft Dawn' },
  { from: '08:00', theme: 'Sky Blue' },
  { from: '11:00', theme: 'Sand' },
  { from: '14:00', theme: 'Old Paper' },
  { from: '17:00', theme: 'Warm Ember' },
  { from: '19:00', theme: 'Cozy' },
  { from: '21:00', theme: 'Midnight Blue' },
  { from: '23:00', theme: 'Black and Green' }
];

let timer;
let statusItem;

function normalize(entries) {
  if (!Array.isArray(entries)) {
    return [];
  }
  return entries
    .filter((entry) => entry && typeof entry.theme === 'string' && typeof entry.from === 'string' && TIME_PATTERN.test(entry.from))
    .map((entry) => {
      const match = TIME_PATTERN.exec(entry.from);
      return { from: entry.from, theme: entry.theme, minutes: Number(match[1]) * 60 + Number(match[2]) };
    })
    .sort((a, b) => a.minutes - b.minutes);
}

function getSchedule() {
  const configured = normalize(vscode.workspace.getConfiguration(SECTION).get('schedule'));
  return configured.length > 0 ? configured : normalize(FALLBACK_SCHEDULE);
}

function isEnabled() {
  return vscode.workspace.getConfiguration(SECTION).get('enabled', true);
}

function minutesOf(date) {
  return date.getHours() * 60 + date.getMinutes();
}

function findSlot(schedule, date) {
  const now = minutesOf(date);
  let slot = schedule[schedule.length - 1];
  for (const entry of schedule) {
    if (entry.minutes <= now) {
      slot = entry;
    }
  }
  return slot;
}

function slotKey(slot, date) {
  const day = new Date(date);
  if (minutesOf(date) < slot.minutes) {
    day.setDate(day.getDate() - 1);
  }
  return day.toDateString() + '|' + slot.from + '|' + slot.theme;
}

function refreshStatus() {
  if (!statusItem) {
    return;
  }
  if (isEnabled()) {
    const slot = findSlot(getSchedule(), new Date());
    statusItem.text = '$(clock) Theme Hours';
    statusItem.tooltip = 'Theme Hours is on. Scheduled theme: ' + slot.theme + '. Click to turn it off.';
  } else {
    statusItem.text = '$(circle-slash) Theme Hours';
    statusItem.tooltip = 'Theme Hours is off. Click to turn it on.';
  }
  statusItem.show();
}

async function evaluate(context, options) {
  refreshStatus();
  if (!options.ignoreEnabled && !isEnabled()) {
    return;
  }
  const now = new Date();
  const slot = findSlot(getSchedule(), now);
  const key = slotKey(slot, now);
  if (!options.force && context.globalState.get(SLOT_KEY) === key) {
    return;
  }
  await context.globalState.update(SLOT_KEY, key);
  const workbench = vscode.workspace.getConfiguration('workbench');
  if (workbench.get('colorTheme') !== slot.theme) {
    await workbench.update('colorTheme', slot.theme, vscode.ConfigurationTarget.Global);
  }
}

async function toggle() {
  const config = vscode.workspace.getConfiguration(SECTION);
  await config.update('enabled', !config.get('enabled', true), vscode.ConfigurationTarget.Global);
}

function activate(context) {
  statusItem = vscode.window.createStatusBarItem(vscode.StatusBarAlignment.Right, 100);
  statusItem.command = 'themeHours.toggle';
  context.subscriptions.push(statusItem);

  context.subscriptions.push(
    vscode.commands.registerCommand('themeHours.toggle', toggle),
    vscode.commands.registerCommand('themeHours.applyNow', () => evaluate(context, { force: true, ignoreEnabled: true })),
    vscode.commands.registerCommand('themeHours.editSchedule', () => vscode.commands.executeCommand('workbench.action.openSettings', 'themeHours.schedule')),
    vscode.workspace.onDidChangeConfiguration((event) => {
      if (event.affectsConfiguration(SECTION)) {
        evaluate(context, { force: true, ignoreEnabled: false });
      }
    })
  );

  timer = setInterval(() => evaluate(context, { force: false, ignoreEnabled: false }), CHECK_INTERVAL_MS);
  context.subscriptions.push({ dispose: () => clearInterval(timer) });

  evaluate(context, { force: false, ignoreEnabled: false });
}

function deactivate() {
  if (timer) {
    clearInterval(timer);
  }
}

module.exports = { activate, deactivate };
