import { Montserrat } from 'next/font/google';

// Charte TECHNUM : une seule famille, Montserrat, pour les titres comme pour le
// texte. Le monospace sert uniquement au code et reste la police système
// (voir --font-code dans app/styles/tokens.css).
export const montserrat = Montserrat({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '600', '700'],
  variable: '--font-montserrat',
  display: 'swap',
});

export const fontVariables = montserrat.variable;
