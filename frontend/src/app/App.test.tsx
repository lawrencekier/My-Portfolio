import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import { App } from './App';
import { ThemeProvider } from '../contexts/ThemeProvider';

function mount(path = '/') {
  return render(<ThemeProvider><MemoryRouter initialEntries={[path]}><App /></MemoryRouter></ThemeProvider>);
}

describe('foundation navigation', () => {
  it('does not announce homepage section links as separate current pages', () => {
    mount();
    const navigation = within(screen.getByRole('navigation', { name: 'Primary navigation' }));
    expect(navigation.getByRole('link', { name: 'About' })).not.toHaveAttribute('aria-current');
    expect(navigation.getByRole('link', { name: 'Contact' })).not.toHaveAttribute('aria-current');
  });
  it('uses honest empty states and navigates to the projects index', async () => {
    mount();
    expect(screen.getByRole('heading', { name: /a portfolio, in the making/i })).toBeInTheDocument();
    await userEvent.setup().click(screen.getByRole('link', { name: 'Explore projects' }));
    expect(screen.getByRole('heading', { name: 'Selected projects.' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'No projects published yet.' })).toBeInTheDocument();
    expect(within(screen.getByRole('navigation', { name: 'Primary navigation' })).getByRole('link', { name: 'Projects' })).toHaveAttribute('aria-current', 'page');
  });
  it.each(['/missing', '/projects/private-project', '/blog/unpublished-article'])('returns the same unavailable state for %s', async (path) => {
    mount(path);
    expect(screen.getByRole('heading', { name: 'A little off the map.' })).toBeInTheDocument();
    await userEvent.setup().click(screen.getByRole('link', { name: 'Back to home' }));
    expect(screen.getByRole('heading', { name: /a portfolio, in the making/i })).toBeInTheDocument();
  });
  it('provides a journal route without fake articles', () => {
    mount('/blog');
    expect(screen.getByRole('heading', { name: 'No articles published yet.' })).toBeInTheDocument();
  });
  it('shares the saved theme with the development workspace', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response(JSON.stringify({ status: 'ok', service: 'portfolio-api' }), { status: 200 })));
    mount();
    const user = userEvent.setup();
    await user.click(screen.getByRole('button', { name: 'Dark theme' }));
    await user.click(screen.getByRole('link', { name: 'Local workspace preview' }));
    expect(await screen.findByText('Local development preview')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Dark theme' })).toHaveAttribute('aria-pressed', 'true');
    expect(await screen.findByText('API reachable')).toBeInTheDocument();
  });
  it('closes the navigation disclosure with Escape and restores its trigger focus', async () => {
    mount();
    const user = userEvent.setup();
    await user.click(screen.getByRole('button', { name: 'Open navigation' }));
    expect(screen.getByRole('button', { name: 'Close navigation' })).toHaveAttribute('aria-expanded', 'true');
    await user.keyboard('{Escape}');
    expect(screen.getByRole('button', { name: 'Open navigation' })).toHaveFocus();
  });
});
