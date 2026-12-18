import { forwardRef, type ReactNode, type SVGAttributes } from 'react';
import { cx } from './cx';

/** Stroke paths on a 24x24 grid (Feather-style), keyed by icon name. */
const PATHS = {
  refresh: (
    <>
      <polyline points="23 4 23 10 17 10" />
      <polyline points="1 20 1 14 7 14" />
      <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
    </>
  ),
  filter: <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />,
  info: (
    <>
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="16" x2="12" y2="12" />
      <line x1="12" y1="8" x2="12.01" y2="8" />
    </>
  ),
  plus: (
    <>
      <line x1="12" y1="5" x2="12" y2="19" />
      <line x1="5" y1="12" x2="19" y2="12" />
    </>
  ),
  check: <polyline points="20 6 9 17 4 12" />,
  close: (
    <>
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </>
  ),
} satisfies Record<string, ReactNode>;

export type IconName = keyof typeof PATHS;
export type IconSize = 'sm' | 'md' | 'lg';

export const iconNames = Object.keys(PATHS) as IconName[];

export interface IconProps extends Omit<SVGAttributes<SVGSVGElement>, 'children'> {
  name: IconName;
  /** sm 1rem, md 1.25rem, lg 1.5rem. Omit to follow the font size (1.25em inside a Button). */
  size?: IconSize;
  /** Heavier stroke, for small or prominent icons. */
  bold?: boolean;
  /** Accessible name. Without it the icon is decorative (aria-hidden). */
  label?: string;
}

/** Line icon drawn in `currentColor`, so it takes the colour of the surrounding text or button. */
export const Icon = forwardRef<SVGSVGElement, IconProps>(function Icon(
  { name, size, bold = false, label, className, ...rest },
  ref,
) {
  return (
    <svg
      ref={ref}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cx('pds-icon', size && `pds-icon--${size}`, bold && 'pds-icon--bold', className)}
      {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}
      {...rest}
    >
      {PATHS[name]}
    </svg>
  );
});
