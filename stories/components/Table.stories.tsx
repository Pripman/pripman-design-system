import type { Meta, StoryObj } from '@storybook/react-vite';
import { Badge, Card, CardBody, Table, TableEmptyCell } from '../../src/react';
import { html } from '../html';

const meta = {
  title: 'Components/Table',
  component: Table,
} satisfies Meta<typeof Table>;
export default meta;
type Story = StoryObj<typeof meta>;

const Cols = () => (
  <colgroup>
    <col style={{ width: '4rem' }} />
    <col />
    <col style={{ width: '8rem' }} />
  </colgroup>
);

export const Basic: Story = {
  render: (args) => (
    <Card>
      <CardBody>
        <Table {...args}>
          <Cols />
          <thead>
            <tr><th>#</th><th>Title</th><th>Status</th></tr>
          </thead>
          <tbody>
            <tr><td className="pds-table__num">12</td><td>Add table styles</td><td><Badge tone="success">Open</Badge></td></tr>
            <tr><td className="pds-table__num">13</td><td>Fix switch knob</td><td><Badge>Closed</Badge></td></tr>
          </tbody>
        </Table>
      </CardBody>
    </Card>
  ),
};

export const Grouped: Story = {
  render: () => (
    <Card>
      <CardBody>
        <Table hover>
          <Cols />
          <thead>
            <tr><th>#</th><th>Title</th><th>Status</th></tr>
          </thead>
          <tbody>
            <tr><th colSpan={3} className="pds-table__group">Pull requests (1)</th></tr>
            <tr><td className="pds-table__num">18</td><td>Add table component</td><td><Badge tone="info">Review</Badge></td></tr>
            <tr><th colSpan={3} className="pds-table__group">Issues (2)</th></tr>
            <tr><td className="pds-table__num">19</td><td>Dark theme polish</td><td><Badge tone="warning">Working</Badge></td></tr>
            <tr><td className="pds-table__num">20</td><td>Docs</td><td><Badge tone="danger">Blocked</Badge></td></tr>
          </tbody>
        </Table>
      </CardBody>
    </Card>
  ),
};

export const Overflow: Story = {
  render: () => (
    <Card>
      <CardBody>
        <Table compact>
          <Cols />
          <thead>
            <tr><th>#</th><th>Title</th><th>Status</th></tr>
          </thead>
          <tbody>
            <tr>
              <td className="pds-table__num">21</td>
              <td>averyveryveryveryveryveryveryveryveryveryveryveryveryveryveryverylongunbrokentitlethatmustwrapinsteadofstretchingthetable</td>
              <td><Badge tone="primary">In progress</Badge></td>
            </tr>
          </tbody>
        </Table>
      </CardBody>
    </Card>
  ),
};

export const Stacked: Story = {
  parameters: {
    viewport: { defaultViewport: 'mobile1' },
    docs: {
      description: {
        story:
          'Add `stack` (`.pds-table--stack`) to turn rows into compact cards at 40rem and below. Mark the title cell with `.pds-table__title` and placeholder-only cells with `.pds-table__empty` (`TableEmptyCell`); they are hidden when stacked. Because `thead` is hidden when stacked, put `data-label="<column title>"` on every data cell (a plain attribute on `<td>`, also in plain HTML/CSS: `<td data-label="Status">`); it is shown as a label above the value, only in the stacked layout. The title cell then takes the full row and the other cells sit side by side below it. Resize the viewport to see it.',
      },
    },
  },
  render: () => (
    <div style={{ maxWidth: 375 }}>
      <Card>
        <CardBody>
          <Table stack hover>
            <Cols />
            <thead>
              <tr><th>#</th><th>Title</th><th>Status</th></tr>
            </thead>
            <tbody>
              <tr><th colSpan={3} className="pds-table__group">Pull requests (1)</th></tr>
              <tr>
                <td className="pds-table__num" data-label="#">18</td>
                <td className="pds-table__title" data-label="Title">Responsive table: stacked card layout on narrow screens so long titles wrap properly</td>
                <td data-label="Status"><Badge tone="info">Review</Badge></td>
              </tr>
              <tr><th colSpan={3} className="pds-table__group">Issues (1)</th></tr>
              <tr>
                <td className="pds-table__num" data-label="#">19</td>
                <td className="pds-table__title" data-label="Title">Dark theme polish</td>
                <TableEmptyCell />
              </tr>
            </tbody>
          </Table>
        </CardBody>
      </Card>
    </div>
  ),
};

export const PlainHTML: Story = {
  name: 'Plain HTML / CSS',
  ...html(`<table class="pds-table pds-table--hover">
  <colgroup><col style="width:4rem" /><col /><col style="width:8rem" /></colgroup>
  <thead><tr><th>#</th><th>Title</th><th>Status</th></tr></thead>
  <tbody>
    <tr><th colspan="3" class="pds-table__group">Pull requests (1)</th></tr>
    <tr><td class="pds-table__num">18</td><td>Add table component</td><td><span class="pds-badge pds-badge--info">Review</span></td></tr>
  </tbody>
</table>`),
};
