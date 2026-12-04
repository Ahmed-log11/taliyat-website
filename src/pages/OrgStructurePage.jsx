import { useTranslation } from 'react-i18next';
import PageHeader from '../components/ui/PageHeader.jsx';

// Organizational structure — shows the foundation's official chart image.
// To update it, replace public/assets/org-structure.jpeg.
export default function OrgStructurePage() {
  const { t } = useTranslation();
  const src = '/assets/org-structure.jpeg';

  return (
    <>
      <PageHeader title={t('nav.aboutMenu.orgStructure')} />

      <section className="py-16">
        <div className="container">
          <a
            href={src}
            target="_blank"
            rel="noopener noreferrer"
            className="mx-auto block max-w-5xl overflow-hidden rounded-2xl border border-ink/10 bg-white shadow-sm"
          >
            <img
              src={src}
              alt={t('nav.aboutMenu.orgStructure')}
              className="h-auto w-full"
              loading="lazy"
            />
          </a>
        </div>
      </section>
    </>
  );
}
