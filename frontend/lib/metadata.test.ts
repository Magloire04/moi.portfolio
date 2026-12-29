import { describe, expect, it } from 'vitest';
import { buildHomeStructuredData, buildPageMetadata, serializeStructuredData } from './metadata';
import { SITE_URL, STATIC_PAGE_PATH_PAIRS } from './routes';

const contact = {
  paths: STATIC_PAGE_PATH_PAIRS.contact,
  title: 'Me contacter',
  description: 'Une question, un poste.',
};

describe('buildPageMetadata', () => {
  it('points the canonical at the page in its own language', () => {
    expect(buildPageMetadata({ ...contact, locale: 'fr' }).alternates?.canonical).toBe(`${SITE_URL}/contact/`);
    expect(buildPageMetadata({ ...contact, locale: 'en' }).alternates?.canonical).toBe(`${SITE_URL}/en/contact/`);
  });

  it('declares both languages and falls back to French', () => {
    expect(buildPageMetadata({ ...contact, locale: 'en' }).alternates?.languages).toEqual({
      fr: `${SITE_URL}/contact/`,
      en: `${SITE_URL}/en/contact/`,
      'x-default': `${SITE_URL}/contact/`,
    });
  });

  it('fills the sharing preview with an absolute image in the page language', () => {
    const { openGraph, twitter } = buildPageMetadata({ ...contact, locale: 'en' });

    expect(openGraph).toMatchObject({
      title: contact.title,
      description: contact.description,
      url: `${SITE_URL}/en/contact/`,
      locale: 'en_US',
      images: [{ url: `${SITE_URL}/partage/apercu-en.jpg`, width: 1200, height: 630 }],
    });
    expect(twitter).toMatchObject({ card: 'summary_large_image' });
  });
});

describe('structured data', () => {
  it('describes the site and its author', () => {
    const types = buildHomeStructuredData('fr')['@graph'].map((node) => node['@type']);

    expect(types).toEqual(['WebSite', 'Person']);
  });

  it('cannot close the surrounding script tag', () => {
    expect(serializeStructuredData({ name: '</script>' })).not.toContain('</script>');
  });
});
