import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button, Icon, iconNames, Stack } from '../../src/react';

const meta = {
  title: 'Components/Icon',
  component: Icon,
  args: { name: 'refresh' },
  argTypes: {
    name: { control: 'select', options: iconNames },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
  },
} satisfies Meta<typeof Icon>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const All: Story = {
  render: () => (
    <Stack direction="row" gap="6" wrap>
      {iconNames.map((name) => (
        <Stack key={name} align="center" gap="1">
          <Icon name={name} size="lg" />
          <span className="pds-text pds-text--sm">{name}</span>
        </Stack>
      ))}
    </Stack>
  ),
};

export const InButtons: Story = {
  render: () => (
    <Stack direction="row" gap="3" align="center">
      <Button variant="oak" iconOnly aria-label="Refresh">
        <Icon name="refresh" bold />
      </Button>
      <Button variant="ghost" iconOnly aria-label="Filter" style={{ color: 'var(--pds-color-info)' }}>
        <Icon name="filter" />
      </Button>
      <Button variant="primary">
        <Icon name="plus" /> Add
      </Button>
    </Stack>
  ),
};
