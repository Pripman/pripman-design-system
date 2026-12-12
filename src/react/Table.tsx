import { forwardRef, type TableHTMLAttributes, type TdHTMLAttributes } from 'react';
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
