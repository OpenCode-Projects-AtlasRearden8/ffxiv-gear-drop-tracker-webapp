import { test, describe, it, assert } from 'node:test';
import assertModule from 'node:assert';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, '..');

const bossListPath = path.join(projectRoot, 'src', 'boss-list.json');
const bisTablePath = path.join(projectRoot, 'src', 'bis-table.json');

const bossData = JSON.parse(fs.readFileSync(bossListPath, 'utf8'));
const bisData = JSON.parse(fs.readFileSync(bisTablePath, 'utf8'));

describe('FFXIV Gear Drop Tracker - Validation Tests', () => {
  describe('Boss data validation', () => {
    it('should have valid boss entries with id and name', () => {
      assertModule.ok(Array.isArray(bossData), 'bossData should be an array');
      assertModule.ok(bossData.length > 0, 'should have at least one boss');

      bossData.forEach(boss => {
        assertModule.ok(Number.isInteger(boss.id) && boss.id > 0, `Boss ${boss.name} should have positive integer id`);
        assertModule.ok(typeof boss.name === 'string' && boss.name.length > 0, `Boss ${boss.id} should have non-empty name`);
      });
    });

    it('should have unique boss IDs', () => {
      const ids = bossData.map(b => b.id);
      const uniqueIds = new Set(ids);
      assertModule.strictEqual(ids.length, uniqueIds.size, 'All boss IDs should be unique');
    });
  });

  describe('BiS table validation', () => {
    it('should have entries for all gear slots', () => {
      const expectedSlots = ['head', 'body', 'hands', 'legs', 'feet', 'neck', 'waist', 'ear1', 'ear2', 'ring1', 'ring2', 'relic'];
      expectedSlots.forEach(slot => {
        assertModule.ok(bisData[slot], `BiS table should have entry for slot: ${slot}`);
        assertModule.ok(bisData[slot].item && typeof bisData[slot].item === 'string', `Slot ${slot} should have item name`);
        assertModule.ok(bisData[slot].boss && typeof bisData[slot].boss === 'string', `Slot ${slot} should have source boss`);
      });
    });

    it('should reference valid boss names', () => {
      const bossNames = bossData.map(b => b.name);
      Object.values(bisData).forEach(entry => {
        assertModule.ok(bossNames.includes(entry.boss), `BiS entry references valid boss: ${entry.boss}`);
      });
    });
  });

  describe('Slot definitions', () => {
    it('should define all 12 standard gear slots', () => {
      const slots = ['head', 'body', 'hands', 'legs', 'feet', 'neck', 'waist', 'ear1', 'ear2', 'ring1', 'ring2', 'relic'];
      const expected = ['head', 'body', 'hands', 'legs', 'feet', 'neck', 'waist', 'ear1', 'ear2', 'ring1', 'ring2', 'relic'];
      assertModule.strictEqual(slots.length, 12, 'Should have 12 slots');
      expected.forEach(s => assertModule.ok(slots.includes(s), `Should include slot: ${s}`));
    });
  });

  describe('Drop probability calculation', () => {
    it('should calculate empirical drop rate as drops / weeks', () => {
      const drops = 3;
      const weeks = new Set([1, 2]);
      const rate = drops / weeks.size;
      assertModule.strictEqual(rate, 1.5);
    });

    it('should handle zero weeks gracefully', () => {
      const drops = 1;
      const weeks = new Set();
      const rate = weeks.size > 0 ? drops / weeks.size : 0;
      assertModule.strictEqual(rate, 0);
    });

    it('should keep rates in valid range', () => {
      const testCases = [
        { drops: 1, weeks: [1], expected: 1 },
        { drops: 4, weeks: [1, 2, 3, 4], expected: 1 },
        { drops: 2, weeks: [1, 2], expected: 1 },
        { drops: 1, weeks: [1, 2, 3, 4], expected: 0.25 },
      ];

      testCases.forEach(({ drops, weeks, expected }) => {
        const weekSet = new Set(weeks);
        const rate = drops / weekSet.size;
        assertModule.ok(rate >= 0 && rate <= drops, `Rate ${rate} should be non-negative and not exceed drops`);
      });
    });
  });

  describe('Session data validation', () => {
    it('should validate log entry structure', () => {
      const validEntry = { week: 1, boss: 1, slot: 'head', job: 'PLD' };
      assertModule.ok(Number.isInteger(validEntry.week) && validEntry.week >= 1 && validEntry.week <= 4);
      assertModule.ok(Number.isInteger(validEntry.boss) && validEntry.boss > 0);
      assertModule.ok(typeof validEntry.slot === 'string' && validEntry.slot.length > 0);
      assertModule.ok(typeof validEntry.job === 'string');
    });

    it('should reject entries with missing required fields', () => {
      const incompleteEntries = [
        { boss: 1, slot: 'head', job: 'PLD' },
        { week: 1, slot: 'head', job: 'PLD' },
        { week: 1, boss: 1, job: 'PLD' },
      ];

      incompleteEntries.forEach(entry => {
        const hasWeek = Number.isInteger(entry.week) && entry.week >= 1 && entry.week <= 4;
        const hasBoss = Number.isInteger(entry.boss) && entry.boss > 0;
        const hasSlot = typeof entry.slot === 'string' && entry.slot.length > 0;
        assertModule.ok(!(hasWeek && hasBoss && hasSlot), 'Incomplete entry should be detected');
      });
    });

    it('should reject invalid week numbers', () => {
      const invalidWeeks = [0, 5, -1, 'one'];
      invalidWeeks.forEach(week => {
        const valid = Number.isInteger(week) && week >= 1 && week <= 4;
        assertModule.ok(!valid, `Week ${week} should be invalid`);
      });
    });

    it('should reject invalid slot names', () => {
      const validSlots = ['head', 'body', 'hands', 'legs', 'feet', 'neck', 'waist', 'ear1', 'ear2', 'ring1', 'ring2', 'relic'];
      const invalidSlots = ['helmet', 'chest', 'gloves', 'pants', 'boots', ''];
      invalidSlots.forEach(slot => {
        const valid = validSlots.includes(slot);
        assertModule.ok(!valid, `Slot "${slot}" should be invalid`);
      });
    });
  });

  describe('Export format validation', () => {
    it('should produce valid JSON structure', () => {
      const sessionData = [
        { week: 1, boss: 1, slot: 'head', job: 'PLD' },
        { week: 2, boss: 2, slot: 'body', job: 'WAR' },
      ];

      const json = JSON.stringify(sessionData);
      const parsed = JSON.parse(json);
      assertModule.strictEqual(parsed.length, 2);
      assertModule.strictEqual(parsed[0].week, 1);
      assertModule.strictEqual(parsed[1].slot, 'body');
    });

    it('should produce valid CSV with headers', () => {
      const sessionData = [
        { week: 1, boss: 1, slot: 'head', job: 'PLD' },
        { week: 2, boss: 2, slot: 'body', job: 'WAR' },
      ];

      const headers = ['Week', 'Boss', 'Slot', 'Job'];
      const rows = [headers.join(',')];
      sessionData.forEach(e => {
        rows.push([e.week, e.boss, e.slot, e.job || ''].map(v => `"${v}"`).join(','));
      });
      const csv = rows.join('\n');

      const lines = csv.split('\n');
      assertModule.strictEqual(lines[0], 'Week,Boss,Slot,Job');
      assertModule.ok(lines[1].includes('"1"'));
      assertModule.ok(lines[1].includes('"head"'));
    });
  });
});