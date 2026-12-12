import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { ServiceStatus } from './ServiceStatus';

describe('API connection feedback', () => {
  it('shows a failed request and can retry a real contract response', async () => {
    const fetch = vi.fn()
      .mockRejectedValueOnce(new Error('Network unavailable'))
      .mockResolvedValueOnce(new Response(JSON.stringify({ status: 'ok', service: 'portfolio-api' }), { status: 200 }));
    vi.stubGlobal('fetch', fetch);
    render(<ServiceStatus />);
    expect(await screen.findByText('API unavailable')).toBeInTheDocument();
    await userEvent.setup().click(screen.getByRole('button', { name: 'Check API connection again' }));
    expect(await screen.findByText('API reachable')).toBeInTheDocument();
    expect(fetch).toHaveBeenCalledTimes(2);
  });
  it('does not report success for malformed or unexpected responses', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response(JSON.stringify({ status: 'ready' }), { status: 200 })));
    render(<ServiceStatus />);
    expect(await screen.findByText('API unavailable')).toBeInTheDocument();
  });
});
