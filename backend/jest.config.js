module.exports = {
  coverageReporters: ["lcov", "text-summary"],
  collectCoverageFrom: ["src/**/*.js", "!src/**/*.test.js"],
  setupFiles: ["<rootDir>/tests/setup-env.js"],
  testEnvironment: "node",
  verbose: true,
};