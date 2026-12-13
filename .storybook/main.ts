import type { StorybookConfig } from '@storybook/react-vite';

const config: StorybookConfig = {
  stories: ['../stories/**/*.mdx', '../stories/**/*.stories.@(ts|tsx)'],
  addons: ['@storybook/addon-docs', '@storybook/addon-a11y'],
  framework: { name: '@storybook/react-vite', options: {} },
  core: { disableTelemetry: true },
  viteFinal: async (config) => {
    // Polling for file watching in containers (set by .agent/dev.json).
    if (process.env.CHOKIDAR_USEPOLLING) {
      config.server = { ...config.server, watch: { ...config.server?.watch, usePolling: true, interval: 300 } };
    }
    return config;
  },
};

export default config;
