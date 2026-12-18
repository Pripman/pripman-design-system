import type { Meta, StoryObj } from '@storybook/react-vite';
import { Accordion, Card, CardBody, Select, Table, TextField } from '../../src/react';
import { html } from '../html';

const meta = {
  title: 'Components/Accordion',
  component: Accordion,
  args: { title: 'Details', defaultOpen: false },
  render: (args) => (
    <div style={{ maxWidth: 480 }}>
      <Accordion {...args}>
        <p className="pds-text" style={{ margin: 0 }}>
          The outline grows around the content when the panel opens.
        </p>
      </Accordion>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        component:
          'A collapsible panel built on the native `<details>`. The title sits in the top line, like the column names of a `Table` and the labels of fields, with a full-width chevron bar below it (down when closed, up when open), and the outline grows around the content when it opens. The title cuts the line with `--pds-table-surface`, which `Card`, its variants and `Dialog` set for you. Give several accordions the same `name` to let only one be open at a time.',
      },
    },
  },
} satisfies Meta<typeof Accordion>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const BadgeTitle: Story = {
  name: 'Badge title',
  parameters: {
    docs: {
      description: {
        story:
          'Pass `badge` (and optionally `badgeTone`) to render the start of the title as a badge. `title` still works and is appended as plain text. In plain HTML, put a `.pds-badge` as the first child of `.pds-accordion__title`.',
      },
    },
  },
  render: () => (
    <div style={{ display: 'grid', gap: '1rem', maxWidth: 480 }}>
      <Accordion badge="Review" badgeTone="info" defaultOpen>
        <p className="pds-text">Badge only.</p>
      </Accordion>
      <Accordion badge="Blocked" badgeTone="danger" title="2 issues">
        <p className="pds-text">Badge followed by plain text.</p>
      </Accordion>
    </div>
  ),
};

export const Group: Story = {
  name: 'Group (one open at a time)',
  render: () => (
    <Card variant="sunken" style={{ maxWidth: 480 }}>
      <CardBody>
        <Accordion title="Channel" name="settings" defaultOpen>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--pds-space-4)' }}>
            <TextField label="Name" defaultValue="Main" />
            <Select label="Type" defaultValue="mix">
              <option value="mix">Mix</option>
              <option value="aux">Aux</option>
            </Select>
          </div>
        </Accordion>
        <Accordion title="Levels" name="settings">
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
        </Accordion>
        <Accordion title="Notes" name="settings">
          <p className="pds-text" style={{ margin: 0 }}>
            Nothing to remember yet.
          </p>
        </Accordion>
      </CardBody>
    </Card>
  ),
};

export const OnOak: Story = {
  name: 'On oak',
  render: () => (
    <Card variant="oak" style={{ maxWidth: 480 }}>
      <CardBody>
        <Accordion title="Settings" defaultOpen>
          <p style={{ margin: 0 }}>Lines and titles follow the oak text colour.</p>
        </Accordion>
      </CardBody>
    </Card>
  ),
};

export const PlainHTML: Story = {
  name: 'Plain HTML / CSS',
  ...html(`
<details class="pds-accordion" style="max-width: 480px" open>
  <summary class="pds-accordion__summary"><span class="pds-accordion__title">Details</span></summary>
  <div class="pds-accordion__body">
    <p class="pds-text" style="margin: 0">The outline grows around the content when the panel opens.</p>
  </div>
</details>`),
};
