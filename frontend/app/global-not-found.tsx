import type { Metadata } from 'next';
import Link from 'next/link';
import type { CSSProperties } from 'react';
import { fontVariables } from '@/lib/fonts';
import './globals.css';

export const metadata: Metadata = { title: 'Page introuvable | TECHNUM' };

const SHEETS = [0, 1, 2, 3];

export default function NotFound() {
  return (
    <html lang="fr" className={fontVariables}>
      <body className="antialiased">
        <main className="page lost">
          <div className="page__intro">
            <h1>Page introuvable</h1>
            <p className="lead">Cette adresse ne mène à aucune page, ou la page a été retirée.</p>
            <div className="actions">
              <Link href="/" className="btn btn--primary">
                Retour à l&apos;accueil
              </Link>
              <Link href="/en" className="text-link" lang="en">
                English home
              </Link>
            </div>
          </div>
          <div className="lost__pile" aria-hidden="true">
            {SHEETS.map((rank) => (
              <i key={rank} style={{ '--rank': 3 - rank } as CSSProperties} />
            ))}
          </div>
        </main>
      </body>
    </html>
  );
}
