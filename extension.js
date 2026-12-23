const vscode = require('vscode');

const SECTION = 'themeHours';
const SLOT_KEY = 'themeHours.lastSlot';
const CHOICE_KEY = 'themeHours.choiceMade';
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
let pending = false;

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
  return !pending && vscode.workspace.getConfiguration(SECTION).get('enabled', true);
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

async function markChosen(context) {
  pending = false;
  await context.globalState.update(CHOICE_KEY, true);
}

async function choose(context, enabled) {
  await markChosen(context);
  await vscode.workspace.getConfiguration(SECTION).update('enabled', enabled, vscode.ConfigurationTarget.Global);
  await evaluate(context, { force: true, ignoreEnabled: false });
}

async function toggle(context) {
  await choose(context, !isEnabled());
}

async function askBeforeFirstSwitch(context) {
  const answer = await vscode.window.showInformationMessage(
    'Theme Hours can change your color theme with the time of day. Turn it on?',
    'Turn On',
    'Keep My Theme'
  );
  if (answer || pending) {
    await choose(context, answer === 'Turn On');
  }
}

async function loadChoice(context) {
  if (context.globalState.get(CHOICE_KEY) === undefined) {
    await context.globalState.update(CHOICE_KEY, context.globalState.get(SLOT_KEY) !== undefined);
  }
  pending = !context.globalState.get(CHOICE_KEY);
}

async function activate(context) {
  await loadChoice(context);
  statusItem = vscode.window.createStatusBarItem(vscode.StatusBarAlignment.Right, 100);
  statusItem.command = 'themeHours.toggle';
  context.subscriptions.push(statusItem);

  context.subscriptions.push(
    vscode.commands.registerCommand('themeHours.toggle', () => toggle(context)),
    vscode.commands.registerCommand('themeHours.applyNow', () => evaluate(context, { force: true, ignoreEnabled: true })),
    vscode.commands.registerCommand('themeHours.editSchedule', () => vscode.commands.executeCommand('workbench.action.openSettings', 'themeHours.schedule')),
    vscode.workspace.onDidChangeConfiguration(async (event) => {
      if (pending && event.affectsConfiguration(SECTION + '.enabled')) {
        await markChosen(context);
      }
      if (event.affectsConfiguration(SECTION)) {
        evaluate(context, { force: true, ignoreEnabled: false });
      }
    })
  );

  timer = setInterval(() => evaluate(context, { force: false, ignoreEnabled: false }), CHECK_INTERVAL_MS);
  context.subscriptions.push({ dispose: () => clearInterval(timer) });

  evaluate(context, { force: false, ignoreEnabled: false });
  if (pending) {
    askBeforeFirstSwitch(context);
  }
}

function deactivate() {
  if (timer) {
    clearInterval(timer);
  }
}

module.exports = { activate, deactivate };
