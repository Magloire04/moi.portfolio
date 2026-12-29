import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { profile } from '@/content/profile';
import { AboutPage } from './AboutPage';

describe('AboutPage', () => {
  it('renders the French bio and method points', () => {
    render(<AboutPage locale="fr" />);

    expect(screen.getByText(/basé au Bénin, et je conçois des applications/i)).toBeInTheDocument();
    expect(screen.getByText('Une pull request par changement, même en solo')).toBeInTheDocument();
  });

  it('renders the English bio and method points', () => {
    render(<AboutPage locale="en" />);

    expect(screen.getByText(/based in Benin, building applications/i)).toBeInTheDocument();
    expect(screen.getByText('A pull request for every change, even solo')).toBeInTheDocument();
  });

  it('renders the profile name as a heading', () => {
    render(<AboutPage locale="fr" />);

    expect(screen.getByRole('heading', { level: 1, name: /Elisée Magloire Atonde/i })).toBeInTheDocument();
  });

  it('shows the photo, the resume and the timeline', () => {
    render(<AboutPage locale="fr" />);

    expect(screen.getByRole('img', { name: 'Elisée Magloire ATONDE' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Télécharger mon CV (PDF)' })).toHaveAttribute('href', profile.cv);
    for (const milestone of profile.milestones) {
      expect(screen.getByRole('heading', { level: 3, name: milestone.title.fr })).toBeInTheDocument();
    }
  });

  it('keeps a visible place for the photo, the timeline and the resume when they are missing', () => {
    const provided = { ...profile };
    Object.assign(profile, { photo: null, cv: null, milestones: [] });
    const { container } = render(<AboutPage locale="fr" />);
    Object.assign(profile, provided);

    expect(screen.getByText('Photo à venir')).toBeInTheDocument();
    expect(screen.getByText('CV en PDF : à venir')).toBeInTheDocument();
    expect(screen.getByText('Les étapes de mon parcours arrivent ici.')).toBeInTheDocument();
    expect(container.querySelector('img, a[download]')).toBeNull();
  });

  it('renders a mailto badge with the contact email', () => {
    render(<AboutPage locale="fr" />);

    expect(screen.getByRole('link', { name: /elisee\.atonde@bytechnum\.com/i })).toHaveAttribute(
      'href',
      'mailto:elisee.atonde@bytechnum.com',
    );
  });

  it('shows the available-for-work badge when settings.availableForWork is true', () => {
    render(<AboutPage locale="fr" settings={{ availableForWork: true }} />);

    expect(screen.getByText(/disponible pour de nouveaux mandats/i)).toBeInTheDocument();
  });

  it('shows the not-available badge when settings.availableForWork is false', () => {
    render(<AboutPage locale="fr" settings={{ availableForWork: false }} />);

    expect(screen.getByText(/actuellement complet/i)).toBeInTheDocument();
  });

  it('does not crash and shows no availability badge when settings is omitted', () => {
    render(<AboutPage locale="fr" />);

    expect(screen.queryByText(/disponible pour de nouveaux mandats/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/actuellement complet/i)).not.toBeInTheDocument();
  });

  it('shows the project count stat when projectCount is provided', () => {
    render(<AboutPage locale="fr" projectCount={7} />);

    expect(screen.getByText('7 projets en ligne')).toBeInTheDocument();
  });

  it('shows the English project count stat for locale en', () => {
    render(<AboutPage locale="en" projectCount={7} />);

    expect(screen.getByText('7 projects online')).toBeInTheDocument();
  });

  it('does not crash and shows no stat when projectCount is omitted', () => {
    render(<AboutPage locale="fr" />);

    expect(screen.queryByText(/projets en ligne/i)).not.toBeInTheDocument();
  });
});
