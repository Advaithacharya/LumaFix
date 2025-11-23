module.exports = {
  testEnvironment: 'node',
  testMatch: ['**/tests/**/*.test.js'],
  setupFilesAfterEnv: ['<rootDir>/tests/setup.js'],
  collectCoverageFrom: ['src/**/*.js', 'server.js', '!**/node_modules/**', '!**/tests/**'],
  coverageDirectory: 'coverage',
};
