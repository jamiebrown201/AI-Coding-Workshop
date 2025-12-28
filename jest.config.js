/**
 * Root Jest Configuration
 *
 * This configuration runs tests across all modules and exercises.
 * Individual exercises may have their own jest.config.js for specific settings.
 */

module.exports = {
  // Use projects to run tests from different modules
  projects: [
    {
      displayName: 'article-preview',
      testMatch: ['<rootDir>/modules/01-foundations/exercises/article-preview/**/*.test.{js,jsx,ts,tsx}'],
      testEnvironment: 'jsdom',
      setupFilesAfterEnv: ['<rootDir>/modules/01-foundations/exercises/article-preview/jest.setup.js'],
      moduleNameMapper: {
        '\\.(css|less|scss|sass)$': 'identity-obj-proxy',
      },
      transform: {
        '^.+\\.tsx?$': ['babel-jest', {
          presets: [
            '@babel/preset-env',
            '@babel/preset-react',
            '@babel/preset-typescript'
          ]
        }]
      }
    },
    {
      displayName: 'legacy-code',
      testMatch: ['<rootDir>/modules/02-codebase-understanding/legacy-code/**/*.test.{js,jsx}'],
      testEnvironment: 'node',
      transform: {
        '^.+\\.jsx?$': ['babel-jest', {
          presets: ['@babel/preset-env', '@babel/preset-react']
        }]
      }
    }
  ],

  // Coverage configuration
  collectCoverageFrom: [
    'modules/**/src/**/*.{js,jsx,ts,tsx}',
    'modules/**/services/**/*.{js,jsx}',
    'modules/**/routes/**/*.{js,jsx}',
    '!**/node_modules/**',
    '!**/dist/**',
    '!**/build/**',
    '!**/*.d.ts',
  ],

  coverageThresholds: {
    global: {
      statements: 60,
      branches: 50,
      functions: 60,
      lines: 60,
    },
  },

  coverageReporters: ['text', 'lcov', 'html'],

  // Global test timeout
  testTimeout: 10000,

  // Ignore patterns
  testPathIgnorePatterns: [
    '/node_modules/',
    '/dist/',
    '/build/',
  ],
};
