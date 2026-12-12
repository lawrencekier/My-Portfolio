import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { mockColorScheme } from '../../tests/helpers/media';
import { ThemeControl } from '../components/shared/ThemeControl';
import { THEME_STORAGE_KEY, ThemeProvider, useTheme } from './ThemeProvider';

function Harness() {
  const { resolved } = useTheme();
  return <><ThemeControl /><output aria-label="Resolved theme">{resolved}</output></>;
}
const mount = () => render(<ThemeProvider><Harness /></ThemeProvider>);

describe('persistent shared theme', () => {
  it('follows the device when no explicit preference exists', () => {
    mockColorScheme(true);
    mount();
    expect(screen.getByLabelText('Resolved theme')).toHaveTextContent('dark');
    expect(screen.getByRole('button', { name: 'System theme' })).toHaveAttribute('aria-pressed', 'true');
  });
  it('applies a saved explicit preference over device preference', () => {
    mockColorScheme(true);
    localStorage.setItem(THEME_STORAGE_KEY, 'light');
    mount();
    expect(document.documentElement).toHaveAttribute('data-theme', 'light');
  });
  it('persists an explicit selection and restores it on remount', async () => {
    const user = userEvent.setup();
    const view = mount();
    await user.click(screen.getByRole('button', { name: 'Dark theme' }));
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('dark');
    view.unmount();
    mount();
    expect(document.documentElement).toHaveAttribute('data-theme', 'dark');
  });
  it('tracks device changes only when system is selected', async () => {
    const media = mockColorScheme(false);
    mount();
    act(() => media.setDark(true));
    expect(document.documentElement).toHaveAttribute('data-theme', 'dark');
    await userEvent.setup().click(screen.getByRole('button', { name: 'Light theme' }));
    act(() => media.setDark(false));
    act(() => media.setDark(true));
    expect(document.documentElement).toHaveAttribute('data-theme', 'light');
  });
  it('recovers from invalid stored values', () => {
    localStorage.setItem(THEME_STORAGE_KEY, 'unrecognized');
    mount();
    expect(screen.getByRole('button', { name: 'System theme' })).toHaveAttribute('aria-pressed', 'true');
  });
  it('stays usable when browser storage is denied', async () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => { throw new Error('Storage denied'); });
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw new Error('Storage denied'); });
    mount();
    await userEvent.setup().click(screen.getByRole('button', { name: 'Dark theme' }));
    expect(document.documentElement).toHaveAttribute('data-theme', 'dark');
  });
  it('synchronizes changes from another tab', () => {
    mount();
    act(() => {
      localStorage.setItem(THEME_STORAGE_KEY, 'dark');
      window.dispatchEvent(new StorageEvent('storage', { key: THEME_STORAGE_KEY, newValue: 'dark' }));
    });
    expect(document.documentElement).toHaveAttribute('data-theme', 'dark');
  });
});
