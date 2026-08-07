const test = require('node:test');
const assert = require('node:assert/strict');
const { parseId, isValidEmail, isValidPassword } = require('./validate');

test('parseId accepts positive integers (including numeric strings)', () => {
  assert.equal(parseId('42'), 42);
  assert.equal(parseId(42), 42);
});

test('parseId rejects non-numeric, zero, negative, and float values', () => {
  assert.equal(parseId('abc'), null);
  assert.equal(parseId('0'), null);
  assert.equal(parseId('-1'), null);
  assert.equal(parseId('1.5'), null);
  assert.equal(parseId(undefined), null);
});

test('isValidEmail accepts a plausible email and rejects garbage', () => {
  assert.equal(isValidEmail('user@example.com'), true);
  assert.equal(isValidEmail('not-an-email'), false);
  assert.equal(isValidEmail(undefined), false);
  assert.equal(isValidEmail(123), false);
});

test('isValidPassword enforces a minimum length and string type', () => {
  assert.equal(isValidPassword('secret123'), true);
  assert.equal(isValidPassword('short'), false);
  assert.equal(isValidPassword(undefined), false);
});
