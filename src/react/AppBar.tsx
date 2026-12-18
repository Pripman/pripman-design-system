import { forwardRef, type HTMLAttributes } from 'react';
import { cx } from './cx';

export interface AppBarProps extends HTMLAttributes<HTMLElement> {
  /** Keep the bar at the top of the viewport while scrolling. */
  sticky?: boolean;
}

/** Page header (`<header>`) raised above the content with a shadow. Put a ContentSwitcher or title in it. */
export const AppBar = forwardRef<HTMLElement, AppBarProps>(function AppBar(
  { sticky = false, className, ...rest },
  ref,
) {
  return <header ref={ref} className={cx('pds-appbar', sticky && 'pds-appbar--sticky', className)} {...rest} />;
});
