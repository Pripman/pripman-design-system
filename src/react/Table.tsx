import { forwardRef, type TableHTMLAttributes } from 'react';
import { cx } from './cx';

export interface TableProps extends TableHTMLAttributes<HTMLTableElement> {
  /** Highlight rows on hover. */
  hover?: boolean;
  /** Tighter cell padding. */
  compact?: boolean;
}

export const Table = forwardRef<HTMLTableElement, TableProps>(function Table(
  { hover, compact, className, ...rest },
  ref,
) {
  return (
    <table
      ref={ref}
      className={cx('pds-table', hover && 'pds-table--hover', compact && 'pds-table--compact', className)}
      {...rest}
    />
  );
});
