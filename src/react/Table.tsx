import {
  forwardRef,
  useState,
  type HTMLAttributes,
  type ReactNode,
  type TableHTMLAttributes,
  type TdHTMLAttributes,
} from 'react';
import { Badge, type BadgeTone } from './Badge';
import { cx } from './cx';

/**
 * Panel-style table: a rounded outline with the column names in the top line. The labels cut the line with
 * `--pds-table-surface` (set automatically inside `Card`; defaults to the canvas colour). For a vertical line between
 * columns, mark the column with `<col className="pds-table__divider" />` in a `<colgroup>`.
 */
export interface TableProps extends TableHTMLAttributes<HTMLTableElement> {
  /** Highlight rows on hover. */
  hover?: boolean;
  /** Tighter cell padding. */
  compact?: boolean;
  /** Stacked card layout at 40rem and below. Mark the title cell with `pds-table__title`, and put `data-label="<column title>"` on every data cell to show its column title when stacked. */
  stack?: boolean;
  /** The last cell of each data row is an actions column (e.g. a `KebabMenu`): narrow and right-aligned, and pinned to the card's top-right corner when stacked (kebab-only cells). Give the matching header cell a visually hidden label. */
  actions?: boolean;
}

export const Table = forwardRef<HTMLTableElement, TableProps>(function Table(
  { hover, compact, stack, actions, className, ...rest },
  ref,
) {
  return (
    <table
      ref={ref}
      className={cx(
        'pds-table',
        hover && 'pds-table--hover',
        compact && 'pds-table--compact',
        stack && 'pds-table--stack',
        actions && 'pds-table--actions',
        className,
      )}
      {...rest}
    />
  );
});

export interface TableGroupProps extends Omit<HTMLAttributes<HTMLTableSectionElement>, 'title'> {
  /** Group heading, e.g. "Pull requests (1)". With `badge`, this is the plain text after the badge. */
  title?: ReactNode;
  /** Renders the start of the heading as a badge, e.g. "Pull requests"; `title` can follow as plain text. */
  badge?: ReactNode;
  /** Tone of the `badge`. */
  badgeTone?: BadgeTone;
  /** Number of table columns the heading spans. */
  colSpan: number;
  /**
   * Column names for this group: the `<th>` cells of a header row shown inside the group, under its heading, and
   * hidden while it is collapsed. When any group has one, the table's own `<thead>` is hidden, so the column names
   * never float above collapsed groups. Omit it to keep the `<thead>` on top of the whole table.
   */
  head?: ReactNode;
  /** Controlled open state. */
  open?: boolean;
  /** Initial open state when uncontrolled. Defaults to open. */
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}

/**
 * Collapsible group: a `<tbody>` whose first row is the group heading (a toggle button) and whose other rows
 * (`children`) are hidden while it is collapsed. Use one per group instead of a single `<tbody>` with group rows.
 */
export const TableGroup = forwardRef<HTMLTableSectionElement, TableGroupProps>(function TableGroup(
  { title, badge, badgeTone, colSpan, head, open, defaultOpen = true, onOpenChange, className, children, ...rest },
  ref,
) {
  const [inner, setInner] = useState(defaultOpen);
  const isOpen = open ?? inner;
  const toggle = () => {
    if (open === undefined) setInner(!isOpen);
    onOpenChange?.(!isOpen);
  };
  return (
    <tbody ref={ref} className={cx('pds-table__section', className)} {...rest}>
      <tr>
        <th colSpan={colSpan} className="pds-table__group">
          <button type="button" className="pds-table__toggle" aria-expanded={isOpen} onClick={toggle}>
            <span className="pds-table__toggle-title">
              {badge != null && <Badge tone={badgeTone}>{badge}</Badge>}
              {title}
            </span>
          </button>
        </th>
      </tr>
      {head != null && <tr className="pds-table__head">{head}</tr>}
      {children}
    </tbody>
  );
});

/** Placeholder-only cell (e.g. an em dash); hidden in the stacked layout. */
export const TableEmptyCell = forwardRef<HTMLTableCellElement, TdHTMLAttributes<HTMLTableCellElement>>(
  function TableEmptyCell({ className, children = '—', ...rest }, ref) {
    return (
      <td ref={ref} className={cx('pds-table__empty', className)} {...rest}>
        {children}
      </td>
    );
  },
);
