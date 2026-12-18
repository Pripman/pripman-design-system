import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button, DigitalDisplay, Icon, Stack, Tooltip } from '../../src/react';

const meta = {
  title: 'Components/Tooltip',
  component: Tooltip,
  parameters: { controls: { disable: true } },
  args: { content: 'Hint', children: null },
} satisfies Meta<typeof Tooltip>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Click: Story = {
  render: () => (
    <Tooltip content="Updated every night at 03:00.">
      <Button variant="ghost" size="sm" iconOnly aria-label="Info">
        <Icon name="info" />
      </Button>
    </Tooltip>
  ),
};

export const Hover: Story = {
  render: () => (
    <Tooltip content="Add an item" trigger="hover" align="start">
      <Button variant="primary" iconOnly aria-label="Add">
        <Icon name="plus" />
      </Button>
    </Tooltip>
  ),
};

export const WithDigitalDisplay: Story = {
  render: () => (
    <Stack direction="row" justify="end">
      <Tooltip plain content={<DigitalDisplay size="sm" label="Last updated" value="18.12.2026, 09.08" />}>
        <Button variant="ghost" size="sm" iconOnly aria-label="Last updated">
          <Icon name="info" />
        </Button>
      </Tooltip>
    </Stack>
  ),
};
