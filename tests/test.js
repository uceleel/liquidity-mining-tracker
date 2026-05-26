const { Engine } = require('../src/engine');

describe('Liquidity Mining Tracker', () => {
  test('Engine initializes', () => {
    const engine = new Engine();
    expect(engine).toBeDefined();
  });

  test('Engine processes data', () => {
    const engine = new Engine();
    const result = engine.process({ address: '0x123', items: [1,2,3] });
    expect(result).toHaveProperty('score');
    expect(result).toHaveProperty('metrics');
  });

  test('Engine caches results', () => {
    const engine = new Engine();
    const r1 = engine.process({ address: '0x123' });
    const r2 = engine.process({ address: '0x123' });
    expect(r1).toBe(r2);
  });
});
