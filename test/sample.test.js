import { test, assert } from 'node:test';
import { greet } from '../index.js';

test('greet returns a greeting with the provided name', () => {
  const result = greet('World');
  assert.strictEqual(result, 'Hello, World! Welcome to claude-open-source-tool.');
});

test('greet defaults when no name is provided', () => {
  const result = greet();
  assert.ok(result.includes('there'));
});
