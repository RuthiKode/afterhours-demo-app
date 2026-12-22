import assert from 'node:assert/strict';
import test from 'node:test';
import manifest from './afterhours.targets.json' with { type: 'json' };

for (const { module, export: name, cases } of manifest.targets) {
  const library = await import(module);
  for (const { args, expected } of cases) {
    test(`${name}(${args.join(', ')})`, () => {
      assert.equal(library[name](...args), expected);
    });
  }
}
