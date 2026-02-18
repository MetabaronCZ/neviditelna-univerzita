import type { Config } from 'jest';

const config: Config = {
  preset: 'ts-jest',
  testEnvironment: 'jsdom',
  testMatch: ['**/*.test.{vue,ts}'],
  modulePaths: ['./src/scripts'],
  moduleFileExtensions: ['js', 'ts', 'json', 'vue'],
  clearMocks: true,
  resetModules: true,
  transform: {
    '^.+\\.vue$': '@vue/vue3-jest',
  },
  globals: {
    'vue-jest': {
      resources: {
        scss: ['./src/scripts/styles/global.scss'],
      },
    },
  },
  testEnvironmentOptions: {
    customExportConditions: ['node', 'node-addons'],
  },
};

export default config;
