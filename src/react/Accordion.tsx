import { forwardRef, type DetailsHTMLAttributes, type ReactNode } from 'react';
import { Badge, type BadgeTone } from './Badge';
import { cx } from './cx';

export interface AccordionProps extends Omit<DetailsHTMLAttributes<HTMLDetailsElement>, 'title'> {
  /** Shown in the panel's top line. With `badge`, this is the plain text after the badge. */
  title?: ReactNode;
  /** Renders the start of the title as a badge; `title` can follow as plain text. */
  badge?: ReactNode;
  /** Tone of the `badge`. */
  badgeTone?: BadgeTone;
  /** Open on first render; after that the user toggles it. Use `open` + `onToggle` to control it. */
  defaultOpen?: boolean;
  /** Class name for the body wrapper. */
  bodyClassName?: string;
}

/**
 * Collapsible panel built on the native `<details>`: the title sits in the top line (like a table's
 * column names) with a full-width chevron bar below it, and the outline grows around the content when it opens. Give several accordions the same `name`
 * to let only one be open at a time.
 */
export const Accordion = forwardRef<HTMLDetailsElement, AccordionProps>(function Accordion(
  { title, badge, badgeTone, defaultOpen, open, bodyClassName, className, children, ...rest },
  ref,
) {
  return (
    <details ref={ref} className={cx('pds-accordion', className)} open={open ?? defaultOpen} {...rest}>
      <summary className="pds-accordion__summary">
        <span className="pds-accordion__title">
          {badge != null && <Badge tone={badgeTone}>{badge}</Badge>}
          {title}
        </span>
      </summary>
      <div className={cx('pds-accordion__body', bodyClassName)}>{children}</div>
    </details>
  );
});
