import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { cx } from './cx';

export interface TooltipProps {
  /** What the tooltip shows. */
  content: ReactNode;
  /** The trigger element, e.g. an icon Button. */
  children: ReactNode;
  /** `click` toggles on press (works on touch); `hover` shows on hover and keyboard focus. */
  trigger?: 'click' | 'hover';
  /** Edge of the trigger the tooltip is aligned to. */
  align?: 'start' | 'end';
  /** Show above the trigger instead of below. */
  up?: boolean;
  /** Drop the panel chrome; use when the content has its own surface, such as a DigitalDisplay. */
  plain?: boolean;
  className?: string;
}

/** Popup attached to a trigger. Closes on Esc and on a press outside. */
export function Tooltip({
  content,
  children,
  trigger = 'click',
  align = 'end',
  up = false,
  plain = false,
  className,
}: TooltipProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLSpanElement>(null);
  const id = `pds-tooltip-${useId()}`;

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const handlers =
    trigger === 'click'
      ? { onClick: () => setOpen((o) => !o) }
      : {
          onMouseEnter: () => setOpen(true),
          onMouseLeave: () => setOpen(false),
          onFocus: () => setOpen(true),
          onBlur: () => setOpen(false),
        };

  return (
    <span
      ref={rootRef}
      className={cx(
        'pds-tooltip',
        align === 'start' && 'pds-tooltip--start',
        up && 'pds-tooltip--up',
        plain && 'pds-tooltip--plain',
        className,
      )}
      {...handlers}
    >
      {children}
      <span id={id} role="tooltip" className="pds-tooltip__content" hidden={!open}>
        {content}
      </span>
    </span>
  );
}
