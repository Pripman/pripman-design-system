import type { Meta, StoryObj } from '@storybook/react-vite';
import { Card, CardBody, Select, Stack, Table, TextArea, TextField } from '../../src/react';
import { html } from '../html';

const meta = {
  title: 'Components/Fields',
  component: TextField,
  args: { label: 'Amount', placeholder: '0.00', hint: 'In DKK', error: '', disabled: false },
  render: (args) => (
    <div style={{ maxWidth: 320 }}>
      <TextField {...args} error={args.error || undefined} />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        component:
          'Fields share the table panel look: the same outline as `Table` and the label in the top line, styled like a column name. The label cuts the line with `--pds-table-surface`, which `Card`, its variants and `Dialog` set for you; set it yourself on any other background.',
      },
    },
  },
} satisfies Meta<typeof TextField>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const States: Story = {
  render: () => (
    <Stack gap="5" style={{ maxWidth: 320 }}>
      <TextField label="Default" placeholder="Type here" />
      <TextField label="With hint" hint="We'll never share this." defaultValue="hello@example.com" type="email" />
      <TextField label="With error" error="Amount must be positive" defaultValue="-20" />
      <TextField label="Disabled" disabled defaultValue="Locked" />
    </Stack>
  ),
};

export const SelectAndTextArea: Story = {
  name: 'Select & TextArea',
  render: () => (
    <Stack gap="5" style={{ maxWidth: 320 }}>
      <Select label="Category" defaultValue="food">
        <option value="food">Food</option>
        <option value="rent">Rent</option>
        <option value="fun">Fun</option>
      </Select>
      <TextArea label="Notes" placeholder="Anything to remember?" />
    </Stack>
  ),
};

export const SelectLed: Story = {
  name: 'Select (LED options)',
  render: () => (
    <Stack gap="5" style={{ maxWidth: 320 }}>
      <Select label="Category (open it: Chromium 135+ shows the LED)" defaultValue="rent">
        <option value="food">Food</option>
        <option value="rent">Rent</option>
        <option value="fun">Fun</option>
        <option value="misc" disabled>Misc (disabled)</option>
      </Select>
    </Stack>
  ),
};

export const PlainHTML: Story = {
  name: 'Plain HTML / CSS',
  ...html(`
<div class="pds-field" style="max-width: 320px">
  <label class="pds-field__label" for="tempo">Tempo</label>
  <input id="tempo" class="pds-input" type="number" value="120" aria-describedby="tempo-hint" />
  <span id="tempo-hint" class="pds-field__hint">Beats per minute</span>
</div>`),
};

export const WithTable: Story = {
  name: 'Next to a table',
  render: () => (
    <Card variant="sunken" style={{ maxWidth: 480 }}>
      <CardBody>
        <Stack gap="5">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--pds-space-4)' }}>
            <TextField label="Name" defaultValue="Main" />
            <Select label="Type" defaultValue="mix">
              <option value="mix">Mix</option>
              <option value="aux">Aux</option>
            </Select>
          </div>
          <Table>
            <thead>
              <tr>
                <th>Channel</th>
                <th>Level</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Left</td>
                <td>-6 dB</td>
              </tr>
              <tr>
                <td>Right</td>
                <td>-4 dB</td>
              </tr>
            </tbody>
          </Table>
          <TextArea label="Notes" placeholder="Anything to remember?" />
        </Stack>
      </CardBody>
    </Card>
  ),
};
