const test = require('node:test');
const assert = require('node:assert/strict');
const asyncHandler = require('./asyncHandler');

test('asyncHandler calls the wrapped handler with req, res, next', async () => {
  let called = null;
  const handler = asyncHandler(async (req, res) => {
    called = { req, res };
  });

  const req = {};
  const res = {};
  const next = () => {};
  await handler(req, res, next);

  assert.deepEqual(called, { req, res });
});

test('asyncHandler forwards a rejected promise to next(error)', async () => {
  const error = new Error('boom');
  const handler = asyncHandler(async () => {
    throw error;
  });

  const receivedError = await new Promise((resolve) => {
    handler({}, {}, resolve);
  });

  assert.equal(receivedError, error);
});
