import type { Meta, StoryObj } from '@storybook/react-vite';
import { Badge, Card, CardBody, KebabMenu, Table, TableEmptyCell } from '../../src/react';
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
    <div>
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

const kebabItems = [{ label: 'Edit' }, { label: 'Delete', danger: true }];

const ActionsCols = () => (
  <colgroup>
    <col style={{ width: '4rem' }} />
    <col />
    <col style={{ width: '8rem' }} />
    <col />
  </colgroup>
);

export const Actions: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'Add `actions` (`.pds-table--actions`) when the last column of each data row is a kebab menu. In the regular layout that column is narrow, right-aligned and vertically centred; give its header cell a visually hidden label (`.pds-visually-hidden`) for screen readers. Group rows are not affected.',
      },
    },
  },
  render: () => (
    <Card>
      <CardBody>
        <Table actions hover>
          <ActionsCols />
          <thead>
            <tr><th>#</th><th>Title</th><th>Status</th><th><span className="pds-visually-hidden">Actions</span></th></tr>
          </thead>
          <tbody>
            <tr><td className="pds-table__num">12</td><td>Add table styles</td><td><Badge tone="success">Open</Badge></td><td><KebabMenu items={kebabItems} /></td></tr>
            <tr><td className="pds-table__num">13</td><td>Fix switch knob</td><td><Badge>Closed</Badge></td><td><KebabMenu items={kebabItems} /></td></tr>
          </tbody>
        </Table>
      </CardBody>
    </Card>
  ),
};

export const ActionsStacked: Story = {
  name: 'Actions (stacked)',
  parameters: {
    viewport: { defaultViewport: 'mobile1' },
    docs: {
      description: {
        story:
          'With `stack` too, a last cell that contains **only** a kebab is pinned to the top-right corner of the card, and the card reserves right padding so the title and labels never sit under it. If the last cell holds anything else (e.g. an inline delete confirmation with buttons), it is not pinned and renders as a normal full-width stacked item, as in the last row. Group such non-kebab content in a wrapping row (e.g. `pds-stack pds-stack--row pds-stack--wrap`) so it wraps cleanly.',
      },
    },
  },
  render: () => (
    <div style={{ minHeight: 320 }}>
      <Card>
        <CardBody>
          <Table stack actions>
            <ActionsCols />
            <thead>
              <tr><th>#</th><th>Title</th><th>Status</th><th><span className="pds-visually-hidden">Actions</span></th></tr>
            </thead>
            <tbody>
              <tr>
                <td className="pds-table__num" data-label="#">12</td>
                <td className="pds-table__title" data-label="Title">Add table styles</td>
                <td data-label="Status"><Badge tone="success">Open</Badge></td>
                <td><KebabMenu items={kebabItems} /></td>
              </tr>
              <tr>
                <td className="pds-table__num" data-label="#">13</td>
                <td className="pds-table__title" data-label="Title">Fallback: confirmation instead of a kebab</td>
                <td data-label="Status"><Badge tone="danger">Delete?</Badge></td>
                <td>
                  <div className="pds-stack pds-stack--row pds-stack--wrap pds-stack--align-center" style={{ ['--pds-stack-gap' as string]: 'var(--pds-space-2)' }}>
                    <span>Delete this item?</span>
                    <div className="pds-stack pds-stack--row pds-stack--wrap" style={{ ['--pds-stack-gap' as string]: 'var(--pds-space-2)' }}>
                      <button type="button" className="pds-button pds-button--danger">Delete</button>
                      <button type="button" className="pds-button">Cancel</button>
                    </div>
                  </div>
                </td>
              </tr>
            </tbody>
          </Table>
        </CardBody>
      </Card>
    </div>
  ),
};

export const ActionsPlainHTML: Story = {
  name: 'Actions (plain HTML / CSS)',
  ...html(`<table class="pds-table pds-table--stack pds-table--actions">
  <colgroup><col style="width:4rem" /><col /><col /></colgroup>
  <thead><tr><th>#</th><th>Title</th><th><span class="pds-visually-hidden">Actions</span></th></tr></thead>
  <tbody>
    <tr>
      <td class="pds-table__num" data-label="#">12</td>
      <td class="pds-table__title" data-label="Title">Add table styles</td>
      <td>
        <div class="pds-kebab">
          <button type="button" class="pds-button pds-button--ghost pds-button--icon pds-kebab__trigger"
            aria-label="More actions" aria-haspopup="true"
            onclick="this.nextElementSibling.hidden = !this.nextElementSibling.hidden">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="12" cy="5" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="19" r="2"/></svg>
          </button>
          <div class="pds-kebab__menu" hidden>
            <button type="button" class="pds-kebab__item">Edit</button>
            <button type="button" class="pds-kebab__item pds-kebab__item--danger">Delete</button>
          </div>
        </div>
      </td>
    </tr>
  </tbody>
</table>`),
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
