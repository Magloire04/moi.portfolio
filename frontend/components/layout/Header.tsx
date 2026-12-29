'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ButtonFill } from './ButtonFill';
import { NavMarker } from './NavMarker';
import { getAlternateHref } from '@/lib/routes';
import type { Locale } from '@/lib/types';

const OWNER_NAME = 'Elisée Magloire ATONDE';

const LINKS = {
  fr: [
    { href: '/projets', label: 'Projets' },
    { href: '/a-propos', label: 'Parcours' },
    { href: '/contact', label: 'Contact' },
  ],
  en: [
    { href: '/en/projects', label: 'Projects' },
    { href: '/en/about', label: 'Background' },
    { href: '/en/contact', label: 'Contact' },
  ],
} as const;

const COPY = {
  fr: { home: '/', nav: 'Navigation principale', menu: 'Menu', close: 'Fermer', switchShort: 'EN', switchLong: 'English', switchLang: 'en' },
  en: { home: '/en', nav: 'Main navigation', menu: 'Menu', close: 'Close', switchShort: 'FR', switchLong: 'Français', switchLang: 'fr' },
} as const;

export function Header({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const alternateHref = getAlternateHref(pathname, locale);
  const copy = COPY[locale];
  const links = LINKS[locale];
  const [menuOpen, setMenuOpen] = useState(false);
  const isCurrent = (href: string) => pathname === href || pathname === `${href}/`;

  return (
    <header className="masthead">
      <div className="wrap masthead__inner">
        <Link href={copy.home} className="masthead__name">
          {OWNER_NAME}
        </Link>

        <nav aria-label={copy.nav}>
          <ul className="masthead__links">
            {links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} aria-current={isCurrent(link.href) ? 'page' : undefined}>
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="masthead__lang">
              <Link href={alternateHref} hrefLang={copy.switchLang} lang={copy.switchLang}>
                {copy.switchShort}
              </Link>
            </li>
          </ul>
        </nav>

        <button
          type="button"
          className="masthead__toggle"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="menu-mobile"
        >
          {menuOpen ? copy.close : copy.menu}
        </button>
      </div>

      {menuOpen && (
        <ul id="menu-mobile" className="masthead__menu">
          {links.map((link) => (
            <li key={link.href}>
              <Link href={link.href} onClick={() => setMenuOpen(false)}>
                {link.label}
              </Link>
            </li>
          ))}
          <li>
            <Link href={alternateHref} hrefLang={copy.switchLang} lang={copy.switchLang}>
              {copy.switchLong}
            </Link>
          </li>
        </ul>
      )}
      <NavMarker pathname={pathname} />
      <ButtonFill />
    </header>
  );
}
