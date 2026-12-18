// zinggrid ships as ESM, which Jest can't parse; stub it for tests.
module.exports = { registerMethod: jest.fn() };
