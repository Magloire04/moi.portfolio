import { HomePage } from '@/components/pages/HomePage';
import { getProjects, getSettings } from '@/lib/api';
import { buildHomeStructuredData, serializeStructuredData } from '@/lib/metadata';

export default async function HomeRoute() {
  const [{ data: featured }, settings] = await Promise.all([
    getProjects({ limit: 100 }),
    getSettings(),
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeStructuredData(buildHomeStructuredData('fr')) }}
      />
      <HomePage locale="fr" featuredProjects={featured.filter((p) => p.featured)} settings={settings} />
    </>
  );
}
