import { type Config } from "jest";

const config: Config = {
  collectCoverage: true,
  collectCoverageFrom: ["src/**/*.{ts,tsx}", "!src/**/*.d.ts", "!**/vendor/**"],
  coverageDirectory: "coverage",
  testEnvironment: "jsdom",
  transform: {
    ".(ts|tsx)": ["ts-jest", { tsconfig: "tsconfig.app.json" }],
  },
  coverageReporters: ["json-summary", "clover", "text"],
  coveragePathIgnorePatterns: [
    "/node_modules/",
    "/coverage",
    "package.json",
    "pnpm-lock.json",
    "jest.setup.ts",
  ],
  setupFilesAfterEnv: ["<rootDir>/jest.setup.ts"],
  moduleNameMapper: {
    "^@components/(.*)$": "<rootDir>/src/components/$1",
    "^@routes/(.*)$": "<rootDir>/src/routes/$1",
    "^@styles/(.*)$": "<rootDir>/styles/$1",
    "^@store/(.*)$": "<rootDir>/store/$1",
    "^@typings/(.*)$": "<rootDir>/types/$1",
    "^@services/(.*)$": "<rootDir>/services/$1",
  },
};

module.exports = config;
