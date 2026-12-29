import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ServicesPage } from './ServicesPage';

describe('ServicesPage', () => {
  it.each([
    ['fr', /voir les services de technum/i],
    ['en', /see technum services/i],
  ] as const)('sends visitors to the TECHNUM services (%s)', (locale, name) => {
    render(<ServicesPage locale={locale} />);

    expect(screen.getByRole('link', { name })).toHaveAttribute(
      'href',
      'https://bytechnum.com/services',
    );
  });
});
