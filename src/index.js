const { Engine } = require('./engine');
const { Scanner } = require('./scanner');

class Liquidityminingtracker {
  constructor(config = {}) {
    this.engine = new Engine(config);
    this.scanner = new Scanner(config);
  }

  async analyze(address, chain = 'ethereum') {
    const data = await this.scanner.fetch(address, chain);
    return this.engine.process(data);
  }

  async batchAnalyze(addresses, chain = 'ethereum') {
    const results = [];
    for (const addr of addresses) {
      results.push(await this.analyze(addr, chain));
    }
    return results;
  }
}

module.exports = { Liquidityminingtracker };
