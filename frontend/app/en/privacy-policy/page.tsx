import type { Metadata } from 'next';
import { PrivacyPolicyPage } from '@/components/pages/PrivacyPolicyPage';
import { buildPageMetadata } from '@/lib/metadata';
import { STATIC_PAGE_PATH_PAIRS } from '@/lib/routes';

export const metadata: Metadata = buildPageMetadata({
  locale: 'en',
  paths: STATIC_PAGE_PATH_PAIRS.privacyPolicy,
  title: 'Privacy Policy',
  description: 'What data this site collects and how to exercise your rights.',
});

export default function PrivacyPolicyRoute() {
  return <PrivacyPolicyPage locale="en" />;
}
