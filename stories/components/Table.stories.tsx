import type { Meta, StoryObj } from '@storybook/react-vite';
import { Badge, Card, CardBody, KebabMenu, Table, TableEmptyCell, TableGroup } from '../../src/react';
import { html } from '../html';

const meta = {
  title: 'Components/Table',
  component: Table,
} satisfies Meta<typeof Table>;
export default meta;
type Story = StoryObj<typeof meta>;

const Head = (
  <>
    <th>#</th>
    <th>Title</th>
    <th>Status</th>
  </>
);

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

export const PanelDividers: Story = {
  name: 'Panel with column dividers',
  parameters: {
    docs: {
      description: {
        story:
          'Every table is a panel: a strong rounded outline with the column names in the top line. The labels cut the line with `--pds-table-surface`, which `Card` and its variants set for you; set it yourself on any other background. Column dividers are opt-in per column: `<col className="pds-table__divider" />` draws a line on the left edge of that column, from the top line to the bottom line. They are hidden in the stacked layout.',
      },
    },
  },
  render: () => (
    <Card variant="sunken">
      <CardBody>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(14rem, 1fr))', gap: 'var(--pds-space-4)' }}>
          <Table compact>
            <colgroup><col /><col className="pds-table__divider" /></colgroup>
            <thead><tr><th>Room</th><th>Temp</th></tr></thead>
            <tbody>
              <tr><td>Kitchen</td><td className="pds-table__num">21.5 °C</td></tr>
              <tr><td>Office</td><td className="pds-table__num">20.0 °C</td></tr>
            </tbody>
          </Table>
          <Table compact>
            <colgroup><col /><col className="pds-table__divider" /></colgroup>
            <thead><tr><th>Month</th><th>Spent</th></tr></thead>
            <tbody>
              <tr><td>October</td><td className="pds-table__num">4,210</td></tr>
              <tr><td>November</td><td className="pds-table__num">3,980</td></tr>
            </tbody>
          </Table>
          <Table compact>
            <thead><tr><th>Plant</th><th>Water every</th></tr></thead>
            <tbody>
              <tr><td>Basil</td><td>2 days</td></tr>
              <tr><td>Fern</td><td>4 days</td></tr>
              <tr><td>Cactus</td><td>3 weeks</td></tr>
            </tbody>
          </Table>
        </div>
      </CardBody>
    </Card>
  ),
};

export const Grouped: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'A group row (`<th colSpan={n} className="pds-table__group">`) puts its title on a line across the table, and the table outline bends into the line at both ends, like the column dividers. For groups that can be collapsed, see "Collapsible groups".',
      },
    },
  },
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

export const CollapsibleGroups: Story = {
  name: 'Collapsible groups',
  parameters: {
    docs: {
      description: {
        story:
          'Use one `TableGroup` (`<tbody class="pds-table__section">`) per group. Its heading looks like an accordion: the title sits on a line across the table with a chevron bar below it (up when open, down when collapsed), and the rows inside are hidden while it is collapsed. Pass the column names as `head` (the `<th>` cells) and they are shown inside each group, under its heading, and hidden while it is collapsed; the table\'s `<thead>` is then hidden, since column names above collapsed groups are confusing. Without `head`, keep the `<thead>` on top of the whole table. Pass `defaultOpen={false}` to start collapsed, or `open` / `onOpenChange` to control it. The table uses `stack`, so it turns into panels on narrow screens and collapsing works there too. In plain HTML, put `<button class="pds-table__toggle" aria-expanded="true"><span class="pds-table__toggle-title">Title</span></button>` in the heading cell and flip `aria-expanded` on click.',
      },
    },
  },
  render: () => (
    <Card>
      <CardBody>
        <Table stack hover>
          <Cols />
          <TableGroup title="Pull requests (1)" colSpan={3} head={Head}>
            <tr>
              <td className="pds-table__num" data-label="#">18</td>
              <td className="pds-table__title" data-label="Title">Add table component</td>
              <td data-label="Status"><Badge tone="info">Review</Badge></td>
            </tr>
          </TableGroup>
          <TableGroup title="Issues (2)" colSpan={3} head={Head} defaultOpen={false}>
            <tr>
              <td className="pds-table__num" data-label="#">19</td>
              <td className="pds-table__title" data-label="Title">Dark theme polish</td>
              <td data-label="Status"><Badge tone="warning">Working</Badge></td>
            </tr>
            <tr>
              <td className="pds-table__num" data-label="#">20</td>
              <td className="pds-table__title" data-label="Title">Docs</td>
              <td data-label="Status"><Badge tone="danger">Blocked</Badge></td>
            </tr>
          </TableGroup>
        </Table>
      </CardBody>
    </Card>
  ),
};

export const BadgeGroups: Story = {
  name: 'Badge group titles',
  parameters: {
    docs: {
      description: {
        story:
          'Pass `badge` (and optionally `badgeTone`) to `TableGroup` to render the start of the heading as a badge. `title` is appended after it as plain text.',
      },
    },
  },
  render: () => (
    <Card>
      <CardBody>
        <Table stack hover>
          <Cols />
          <TableGroup badge="Review" badgeTone="info" title="1 pull request" colSpan={3} head={Head}>
            <tr>
              <td className="pds-table__num" data-label="#">18</td>
              <td className="pds-table__title" data-label="Title">Add table component</td>
              <td data-label="Status"><Badge tone="info">Review</Badge></td>
            </tr>
          </TableGroup>
          <TableGroup badge="Blocked" badgeTone="danger" colSpan={3} head={Head} defaultOpen={false}>
            <tr>
              <td className="pds-table__num" data-label="#">20</td>
              <td className="pds-table__title" data-label="Title">Docs</td>
              <td data-label="Status"><Badge tone="danger">Blocked</Badge></td>
            </tr>
          </TableGroup>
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
          'Add `stack` (`.pds-table--stack`) to turn rows into rounded panels at 40rem and below, with the title cell in the top line of each panel. Mark the title cell with `.pds-table__title` and placeholder-only cells with `.pds-table__empty` (`TableEmptyCell`); they are hidden when stacked. Because `thead` is hidden when stacked, put `data-label="<column title>"` on every data cell (a plain attribute on `<td>`, also in plain HTML/CSS: `<td data-label="Status">`); it is shown as a label above the value, only in the stacked layout. The other cells sit side by side inside the panel. Resize the viewport to see it.',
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
