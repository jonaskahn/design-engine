// The size of each job, beside the one of the last commit. A limit only speaks when it is broken; this speaks at every step.
// Not part of evals/rules/check.mjs: any change of a text would count as noticed there, and prove nothing.
import test from 'node:test';
import assert from 'node:assert/strict';
import { measure, recorded } from './loads.mjs';

test('what a job costs to load is written down, so growth shows in the diff', () => {
  assert.deepEqual(measure(), recorded(), 'wanted? run: node tests/loads.mjs --write, and read the diff');
});
