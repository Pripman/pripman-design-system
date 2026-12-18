import type { Meta, StoryObj } from '@storybook/react-vite';
import { AppBar, ContentSwitcher } from '../../src/react';

const meta = {
  title: 'Components/AppBar',
  component: AppBar,
  args: { sticky: false },
} satisfies Meta<typeof AppBar>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <AppBar {...args}>
      <ContentSwitcher
        aria-label="Section"
        defaultValue="a"
        items={[
          { value: 'a', label: 'Offers' },
          { value: 'b', label: 'Goods' },
        ]}
      />
    </AppBar>
  ),
};
