import assert from 'node:assert/strict';
import { test } from 'node:test';
import { parseId } from '../../src/lib/query.ts';

test('parseId accepts positive integers', () => {
  assert.equal(parseId('3'), 3);
  assert.equal(parseId('42'), 42);
});

test('parseId takes the first value of a repeated query parameter', () => {
  assert.equal(parseId(['2', '5']), 2);
});

test('parseId rejects everything else', () => {
  for (const value of [undefined, '', '0', '-1', 'abc', '1.5', ' 3', '3a', '1e2']) {
    assert.equal(parseId(value), null, `"${value}"`);
  }
});
