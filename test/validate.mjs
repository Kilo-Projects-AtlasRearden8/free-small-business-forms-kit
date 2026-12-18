import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const forms = [
  'forms/invoice.html',
  'forms/expense-log.html',
  'forms/receipt-tracker.html',
  'forms/basic-accounting.html',
];

for (const form of forms) {
  assert.ok(readFileSync(form, 'utf8').length > 0, `${form} is not empty`);
}

console.log(`ok - all ${forms.length} form files exist and are non-empty`);
