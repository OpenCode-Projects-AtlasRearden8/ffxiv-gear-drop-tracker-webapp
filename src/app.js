import bossData from './boss-list.json';
import bisData from './bis-table.json';

const slotLabels = {
  head: 'Head',
  body: 'Body',
  hands: 'Hands',
  legs: 'Legs',
  feet: 'Feet',
  neck: 'Neck',
  waist: 'Waist',
  ear1: 'Ear 1',
  ear2: 'Ear 2',
  ring1: 'Ring 1',
  ring2: 'Ring 2',
  relic: 'Relic',
};

export const slots = Object.keys(slotLabels);

export let sessionData = JSON.parse(localStorage.getItem('ffxiv-drop-tracker') || '[]');

function renderBosses() {
  const bossSelect = document.getElementById('boss-select');
  bossSelect.innerHTML = '<option value="">Select Boss</option>';
  bossData.forEach(b => {
    const opt = document.createElement('option');
    opt.value = b.id;
    opt.textContent = b.name;
    bossSelect.appendChild(opt);
  });
}

function renderSlots() {
  const slotSelect = document.getElementById('slot-select');
  slotSelect.innerHTML = '<option value="">Select Slot</option>';
  slots.forEach(s => {
    const opt = document.createElement('option');
    opt.value = s;
    opt.textContent = slotLabels[s];
    slotSelect.appendChild(opt);
  });
}

function renderLogList() {
  const container = document.getElementById('log-list');
  if (sessionData.length === 0) {
    container.innerHTML = '<p class="empty-state">No drops logged yet. Log your first drop above!</p>';
    return;
  }
  container.innerHTML = sessionData.map(e => `
    <div class="log-entry">
      <span class="slot">${slotLabels[e.slot]} — ${e.boss}</span>
      <span class="boss">Week ${e.week}</span>
    </div>
  `).join('');
  container.dataset.count = sessionData.length;
}

function renderProbabilities() {
  const tableBody = document.querySelector('#prob-table tbody');
  if (sessionData.length === 0) {
    tableBody.innerHTML = '<tr><td colspan="5" class="empty-state">Log drops first.</td></tr>';
    return;
  }

  // Calculate per (boss, slot) empirical rate
  const stats = {};
  sessionData.forEach(e => {
    const key = `${e.boss}|${e.slot}`;
    if (!stats[key]) stats[key] = { drops: 0, weeks: new Set() };
    stats[key].drops += 1;
    stats[key].weeks.add(e.week);
  });

  tableBody.innerHTML = Object.entries(stats).map(([key, { drops, weeks }]) => {
    const [bossId, slotId] = key.split('|');
    const boss = bossData.find(b => b.id === parseInt(bossId));
    const rate = (drops / weeks.size).toFixed(3);
    return `<tr><td>${boss ? boss.name : bossId}</td><td>${slotLabels[slotId]}</td><td>${drops}</td><td>${weeks.size}</td><td>${rate}</td></tr>`;
  }).join('');

  tableBody.innerHTML = tableBody.innerHTML || '<tr><td colspan="5" class="empty-state">Log drops first.</td></tr>';
}

function renderBIS() {
  const tableBody = document.querySelector('#bis-table tbody');
  if (sessionData.length === 0) {
    tableBody.innerHTML = '<tr><td colspan="4" class="empty-state">Log drops first.</td></tr>';
    return;
  }

  let rows = [];
  slots.forEach(s => {
    const bisEntry = bisData[s];
    const logged = sessionData.some(e => e.slot === s);
    const slotName = slotLabels[s];
    const status = logged ? 'Owned (drop logged)' : 'Still Needed';
    const cssClass = logged ? 'owned' : 'missing';
    rows.push(`<tr><td>${slotName}</td><td>${bisEntry.item}</td><td>${bisEntry.boss}</td><td class="${cssClass}">${status}</td></tr>`);
  });

  tableBody.innerHTML = rows.join('');
}

function saveSession() {
  localStorage.setItem('ffxiv-drop-tracker', JSON.stringify(sessionData));
  renderLogList();
}

export function logDrop() {
  const week = document.getElementById('week-select').value;
  const bossId = document.getElementById('boss-select').value;
  const slot = document.getElementById('slot-select').value;
  const job = document.getElementById('job-select').value;

  if (!week || !bossId || !slot) return alert('Please select week, boss, and slot.');

  sessionData.push({ week: Number(week), boss: Number(bossId), slot, job });
  saveSession();
  renderProbabilities();
  renderBIS();
}

function exportJSON() {
  const data = JSON.stringify(sessionData, null, 2);
  const blob = new Blob([data], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = 'ffxiv-drop-session.json'; a.click();
  URL.revokeObjectURL(url);
}

function exportCSV() {
  if (sessionData.length === 0) return alert('No data to export.');
  const headers = ['Week', 'Boss', 'Slot', 'Job'];
  const rows = [headers.join(',')];
  sessionData.forEach(e => {
    const row = [e.week, e.boss, e.slot, e.job || ''].map(v => `"${v}"`).join(',');
    rows.push(row);
  });
  const csv = rows.join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = 'ffxiv-drop-session.csv'; a.click();
  URL.revokeObjectURL(url);
}

function clearAll() {
  if (!confirm('Clear all logged drops?')) return;
  sessionData = [];
  saveSession();
  renderProbabilities();
  renderBIS();
}

// Event listeners
document.getElementById('log-btn').addEventListener('click', logDrop);
document.getElementById('export-json').addEventListener('click', exportJSON);
document.getElementById('export-csv').addEventListener('click', exportCSV);
document.getElementById('clear-all').addEventListener('click', clearAll);

// Init
document.addEventListener('DOMContentLoaded', () => {
  renderBosses();
  renderSlots();
  renderLogList();
  renderProbabilities();
  renderBIS();
});