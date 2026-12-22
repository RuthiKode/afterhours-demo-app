import assert from 'node:assert/strict';
import test from 'node:test';
import manifest from './afterhours.targets.json' with { type: 'json' };

for (const target of manifest.targets) {
  const library = await import(target.module);
  for (const { args, expected } of target.cases) {
    test(`${target.export}(${args.join(', ')})`, () => {
      assert.equal(library[target.export](...args), expected);
    });
  }
}
