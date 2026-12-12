/** @type {import('jest').Config} */
const config = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/$1',
  },
  testMatch: ['<rootDir>/tests/unit/**/*.test.ts'],
  collectCoverageFrom: ['lib/**/*.ts'],
}

module.exports = config
