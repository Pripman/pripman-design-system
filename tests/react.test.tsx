import { useState } from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import {
  Accordion,
  AppBar,
  Badge,
  Button,
  Card,
  CardBody,
  Checkbox,
  ContentSwitcher,
  Dialog,
  DigitalDisplay,
  Icon,
  Tooltip,
  KebabMenu,
  Select,
  Spinner,
  Stack,
  Switch,
  Table,
  TableEmptyCell,
  Tabs,
  TextField,
} from '../src/react';

describe('Button', () => {
  it('renders CSS classes for variant and size, defaulting to type="button"', () => {
    render(
      <Button variant="primary" size="lg">
        Save
      </Button>,
    );
    const button = screen.getByRole('button', { name: 'Save' });
    expect(button).toHaveClass('pds-button', 'pds-button--primary', 'pds-button--lg');
    expect(button).toHaveAttribute('type', 'button');
  });

  it('passes through props and handles clicks', () => {
    const onClick = vi.fn();
    render(
      <Button iconOnly aria-label="Play" className="extra" onClick={onClick}>
        ▶
      </Button>,
    );
    const button = screen.getByRole('button', { name: 'Play' });
    expect(button).toHaveClass('pds-button--icon', 'extra');
    fireEvent.click(button);
    expect(onClick).toHaveBeenCalledOnce();
  });
});

describe('Card', () => {
  it('applies the oak variant', () => {
    render(
      <Card variant="oak" data-testid="card">
        <CardBody>Hi</CardBody>
      </Card>,
    );
    expect(screen.getByTestId('card')).toHaveClass('pds-card', 'pds-card--oak');
  });
});

describe('TextField', () => {
  it('associates label, hint and error with the input', () => {
    render(<TextField label="Amount" hint="In DKK" error="Required" />);
    const input = screen.getByLabelText('Amount');
    expect(input).toHaveClass('pds-input');
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(input).toHaveAccessibleDescription('In DKK Required');
  });

  it('is not marked invalid without an error', () => {
    render(<TextField label="Name" />);
    expect(screen.getByLabelText('Name')).not.toHaveAttribute('aria-invalid');
  });
});

describe('Select', () => {
  it('renders options under a label', () => {
    render(
      <Select label="Category" defaultValue="b">
        <option value="a">A</option>
        <option value="b">B</option>
      </Select>,
    );
    expect(screen.getByLabelText('Category')).toHaveValue('b');
  });
});

describe('Checkbox and Switch', () => {
  it('toggles a checkbox through its label', () => {
    render(<Checkbox label="Remember me" />);
    const box = screen.getByRole('checkbox', { name: 'Remember me' });
    fireEvent.click(screen.getByText('Remember me'));
    expect(box).toBeChecked();
  });

  it('renders a switch role', () => {
    render(<Switch label="Metronome" defaultChecked />);
    expect(screen.getByRole('switch', { name: 'Metronome' })).toBeChecked();
  });
});

describe('Tabs', () => {
  const items = [
    { id: 'one', label: 'One', content: 'First panel' },
    { id: 'two', label: 'Two', content: 'Second panel', disabled: true },
    { id: 'three', label: 'Three', content: 'Third panel' },
  ];

  it('shows the first tab and switches on click', () => {
    render(<Tabs items={items} aria-label="Demo" />);
    expect(screen.getByRole('tab', { name: 'One' })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByText('First panel')).toBeVisible();
    fireEvent.click(screen.getByRole('tab', { name: 'Three' }));
    expect(screen.getByRole('tab', { name: 'Three' })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Third panel');
  });

  it('skips disabled tabs with the arrow keys', () => {
    render(<Tabs items={items} aria-label="Demo" />);
    fireEvent.keyDown(screen.getByRole('tab', { name: 'One' }), { key: 'ArrowRight' });
    const three = screen.getByRole('tab', { name: 'Three' });
    expect(three).toHaveAttribute('aria-selected', 'true');
    expect(three).toHaveFocus();
    fireEvent.keyDown(three, { key: 'ArrowRight' });
    expect(screen.getByRole('tab', { name: 'One' })).toHaveAttribute('aria-selected', 'true');
  });

  it('can be controlled', () => {
    const onChange = vi.fn();
    render(<Tabs items={items} value="three" onChange={onChange} aria-label="Demo" />);
    fireEvent.click(screen.getByRole('tab', { name: 'One' }));
    expect(onChange).toHaveBeenCalledWith('one');
    expect(screen.getByRole('tab', { name: 'Three' })).toHaveAttribute('aria-selected', 'true');
  });
});

describe('Dialog', () => {
  function Harness({ onClose }: { onClose?: () => void }) {
    const [open, setOpen] = useState(false);
    return (
      <>
        <Button onClick={() => setOpen(true)}>Open</Button>
        <Dialog
          open={open}
          title="Settings"
          onClose={() => {
            onClose?.();
            setOpen(false);
          }}
        >
          Body text
        </Dialog>
      </>
    );
  }

  it('opens and closes via the close button', () => {
    const onClose = vi.fn();
    const { container } = render(<Harness onClose={onClose} />);
    const dialog = container.querySelector('dialog')!;
    expect(dialog).not.toHaveAttribute('open');
    fireEvent.click(screen.getByRole('button', { name: 'Open' }));
    expect(dialog).toHaveAttribute('open');
    expect(dialog).toHaveAccessibleName('Settings');
    fireEvent.click(screen.getByRole('button', { name: 'Close' }));
    expect(onClose).toHaveBeenCalledOnce();
    expect(dialog).not.toHaveAttribute('open');
  });

  it('routes Esc (cancel) to onClose', () => {
    const onClose = vi.fn();
    const { container } = render(<Harness onClose={onClose} />);
    fireEvent.click(screen.getByRole('button', { name: 'Open' }));
    fireEvent(container.querySelector('dialog')!, new Event('cancel', { cancelable: true }));
    expect(onClose).toHaveBeenCalledOnce();
  });
});

describe('Badge, DigitalDisplay, Stack', () => {
  it('render their classes', () => {
    render(
      <Stack direction="row" gap="2" data-testid="stack">
        <Badge tone="success">Paid</Badge>
        <DigitalDisplay value="120.0" label="BPM" size="lg" />
      </Stack>,
    );
    expect(screen.getByText('Paid')).toHaveClass('pds-badge', 'pds-badge--success');
    expect(screen.getByText('120.0').parentElement).toHaveClass('pds-digital', 'pds-digital--lg');
    render(<DigitalDisplay value="33,00 kr" size="xs" />);
    expect(screen.getByText('33,00 kr').parentElement).toHaveClass('pds-digital--xs');
    const stack = screen.getByTestId('stack');
    expect(stack).toHaveClass('pds-stack', 'pds-stack--row');
    expect(stack.style.getPropertyValue('--pds-stack-gap')).toBe('var(--pds-space-2)');
  });
});

describe('KebabMenu', () => {
  it('toggles a list of buttons, with optional icons, and fires onSelect', () => {
    const onSelect = vi.fn();
    render(
      <KebabMenu
        items={[
          { label: 'Edit', icon: <svg data-testid="icon" />, onSelect },
          { label: 'Delete' },
        ]}
      />,
    );
    const trigger = screen.getByRole('button', { name: 'More actions' });
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByRole('button', { name: 'Edit' })).toBeNull();
    fireEvent.click(trigger);
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByTestId('icon')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Delete' })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Edit' }));
    expect(onSelect).toHaveBeenCalledTimes(1);
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
  });

  it('opens below by default and flips above / to the other side when there is no room', () => {
    const { container } = render(<KebabMenu items={[{ label: 'Edit' }]} />);
    const root = container.querySelector('.pds-kebab') as HTMLElement;
    const trigger = screen.getByRole('button', { name: 'More actions' });
    const menu = container.querySelector('.pds-kebab__menu') as HTMLElement;
    Object.defineProperty(menu, 'offsetWidth', { value: 160, configurable: true });
    Object.defineProperty(menu, 'offsetHeight', { value: 100, configurable: true });
    Object.defineProperty(document.documentElement, 'clientWidth', { value: 1000, configurable: true });
    Object.defineProperty(document.documentElement, 'clientHeight', { value: 800, configurable: true });
    const rect = (left: number, top: number) =>
      ({ left, right: left + 32, top, bottom: top + 32, width: 32, height: 32 }) as DOMRect;

    trigger.getBoundingClientRect = () => rect(500, 100);
    fireEvent.click(trigger);
    expect(root).not.toHaveClass('pds-kebab--up');
    expect(root).not.toHaveClass('pds-kebab--start');
    fireEvent.click(trigger);

    trigger.getBoundingClientRect = () => rect(10, 760);
    fireEvent.click(trigger);
    expect(root).toHaveClass('pds-kebab--up');
    expect(root).toHaveClass('pds-kebab--start');
  });

  it('closes on Escape', () => {
    render(<KebabMenu items={[{ label: 'Edit' }]} />);
    const trigger = screen.getByRole('button', { name: 'More actions' });
    fireEvent.click(trigger);
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
  });
});

describe('ContentSwitcher', () => {
  const items = [
    { value: 'a', label: 'List', icon: <svg data-testid="icon" /> },
    { value: 'b', label: 'Grid' },
    { value: 'c', 'aria-label': 'Map', icon: <svg /> },
  ];

  it('renders a radiogroup with icon, text and icon-only items', () => {
    render(<ContentSwitcher aria-label="View" items={items} />);
    expect(screen.getByRole('radiogroup', { name: 'View' })).toHaveClass('pds-switcher');
    expect(screen.getByRole('radio', { name: 'List' })).toHaveAttribute('aria-checked', 'true');
    expect(screen.getByTestId('icon')).toBeInTheDocument();
    expect(screen.getByRole('radio', { name: 'Map' })).toBeInTheDocument();
  });

  it('selects on click and supports arrow keys', () => {
    const onChange = vi.fn();
    render(<ContentSwitcher aria-label="View" items={items} onChange={onChange} />);
    fireEvent.click(screen.getByRole('radio', { name: 'Grid' }));
    expect(onChange).toHaveBeenCalledWith('b');
    expect(screen.getByRole('radio', { name: 'Grid' })).toHaveAttribute('aria-checked', 'true');
    fireEvent.keyDown(screen.getByRole('radio', { name: 'Grid' }), { key: 'ArrowRight' });
    expect(screen.getByRole('radio', { name: 'Map' })).toHaveAttribute('aria-checked', 'true');
  });
});

describe('Spinner', () => {
  it('renders an accessible status with size and colour modifiers', () => {
    render(<Spinner size="lg" current label="Saving" />);
    const spinner = screen.getByRole('status', { name: 'Saving' });
    expect(spinner).toHaveClass('pds-spinner', 'pds-spinner--lg', 'pds-spinner--current');
  });

  it('defaults to a "Loading" label', () => {
    render(<Spinner />);
    expect(screen.getByRole('status', { name: 'Loading' })).toHaveClass('pds-spinner');
  });
});

describe('Button loading', () => {
  it('shows a spinner, is disabled and does not fire clicks', () => {
    const onClick = vi.fn();
    render(
      <Button loading onClick={onClick}>
        Save
      </Button>,
    );
    const button = screen.getByRole('button', { name: 'Save' });
    expect(button).toBeDisabled();
    expect(button).toHaveAttribute('aria-busy', 'true');
    expect(button).toHaveClass('pds-button--loading');
    expect(button.querySelector('.pds-spinner')).not.toBeNull();
    fireEvent.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });

  it('has no spinner and stays enabled when not loading', () => {
    render(<Button>Save</Button>);
    const button = screen.getByRole('button', { name: 'Save' });
    expect(button).toBeEnabled();
    expect(button.querySelector('.pds-spinner')).toBeNull();
  });

  it('replaces the icon with the spinner for icon-only buttons', () => {
    render(
      <Button loading iconOnly aria-label="Play">
        <svg data-testid="icon" />
      </Button>,
    );
    expect(screen.queryByTestId('icon')).toBeNull();
  });
});

describe('Table', () => {
  it('renders the table classes and modifiers', () => {
    render(
      <Table hover compact data-testid="t">
        <tbody>
          <tr>
            <td>x</td>
          </tr>
        </tbody>
      </Table>,
    );
    expect(screen.getByTestId('t')).toHaveClass('pds-table', 'pds-table--hover', 'pds-table--compact');
    expect(screen.getByTestId('t')).not.toHaveClass('pds-table--stack');
  });

  it('adds the actions modifier', () => {
    render(
      <Table actions data-testid="t">
        <tbody>
          <tr>
            <td>x</td>
          </tr>
        </tbody>
      </Table>,
    );
    expect(screen.getByTestId('t')).toHaveClass('pds-table', 'pds-table--actions');
  });

  it('adds the stack modifier', () => {
    render(
      <Table stack data-testid="t">
        <tbody>
          <tr>
            <td>x</td>
          </tr>
        </tbody>
      </Table>,
    );
    expect(screen.getByTestId('t')).toHaveClass('pds-table', 'pds-table--stack');
  });

  it('renders an empty placeholder cell', () => {
    render(
      <table>
        <tbody>
          <tr>
            <TableEmptyCell data-testid="e" />
          </tr>
        </tbody>
      </table>,
    );
    expect(screen.getByTestId('e')).toHaveClass('pds-table__empty');
    expect(screen.getByTestId('e')).toHaveTextContent('—');
  });
});

describe('Accordion', () => {
  it('renders a details panel with the title in the summary, closed by default', () => {
    const { container } = render(
      <Accordion title="Levels" className="extra">
        <p>Body</p>
      </Accordion>,
    );
    const details = container.querySelector('details')!;
    expect(details).toHaveClass('pds-accordion', 'extra');
    expect(details).not.toHaveAttribute('open');
    const summary = details.querySelector('summary')!;
    expect(summary).toHaveClass('pds-accordion__summary');
    expect(summary.querySelector('.pds-accordion__title')).toHaveTextContent('Levels');
    expect(details.querySelector('.pds-accordion__body')).toHaveTextContent('Body');
  });

  it('opens with defaultOpen and passes name through', () => {
    const { container } = render(
      <Accordion title="Notes" defaultOpen name="group">
        Body
      </Accordion>,
    );
    const details = container.querySelector('details')!;
    expect(details).toHaveAttribute('open');
    expect(details).toHaveAttribute('name', 'group');
  });
});

describe('Icon', () => {
  it('is decorative by default and named when given a label', () => {
    const { container, rerender } = render(<Icon name="filter" size="lg" bold />);
    const svg = container.querySelector('svg')!;
    expect(svg).toHaveAttribute('aria-hidden', 'true');
    expect(svg).toHaveClass('pds-icon', 'pds-icon--lg', 'pds-icon--bold');
    rerender(<Icon name="info" label="Info" />);
    expect(screen.getByRole('img', { name: 'Info' })).toBeInTheDocument();
  });
});

describe('Tooltip', () => {
  it('toggles on click, closes on Esc and on an outside press', () => {
    render(
      <>
        <Tooltip content="Last updated">
          <button type="button">Trigger</button>
        </Tooltip>
        <p>Outside</p>
      </>,
    );
    const tip = () => screen.getByText('Last updated');
    expect(tip()).not.toBeVisible();
    fireEvent.click(screen.getByRole('button', { name: 'Trigger' }));
    expect(tip()).toBeVisible();
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(tip()).not.toBeVisible();
    fireEvent.click(screen.getByRole('button', { name: 'Trigger' }));
    fireEvent.mouseDown(screen.getByText('Outside'));
    expect(tip()).not.toBeVisible();
  });

  it('shows on hover in hover mode', () => {
    render(
      <Tooltip content="Hint" trigger="hover">
        <button type="button">Trigger</button>
      </Tooltip>,
    );
    fireEvent.mouseEnter(screen.getByRole('button', { name: 'Trigger' }).parentElement!);
    expect(screen.getByRole('tooltip')).toBeVisible();
  });
});

describe('Dialog fullscreen', () => {
  it('adds the fullscreen classes', () => {
    const { container, rerender } = render(<Dialog open={false} title="T" onClose={() => {}} fullscreen />);
    expect(container.querySelector('dialog')).toHaveClass('pds-dialog--fullscreen');
    rerender(<Dialog open={false} title="T" onClose={() => {}} fullscreen="small" />);
    expect(container.querySelector('dialog')).toHaveClass('pds-dialog--fullscreen-small');
    expect(container.querySelector('dialog')).not.toHaveClass('pds-dialog--fullscreen');
  });
});

describe('AppBar', () => {
  it('renders a header with the raised and sticky classes', () => {
    render(
      <AppBar sticky>
        <span>Menu</span>
      </AppBar>,
    );
    const bar = screen.getByRole('banner');
    expect(bar).toHaveClass('pds-appbar', 'pds-appbar--sticky');
  });
});
