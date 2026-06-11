// app/case-studies/page.tsx
import Seo from '@/utils/seo';
import Card from '@/components/Card';
import { caseStudies } from '@/data/case-studies';
import Image from 'next/image';

export default function CaseStudies() {
  return (
    <>
      <Seo
        title="Case Studies – YS Technology"
        description="Detailed success stories showcasing our problem‑solving expertise across industries."
      />
      <section className="py-12 bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold text-primary-600 mb-8 text-center">
            Case Studies
          </h1>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {caseStudies.map((cs) => (
              <Card
                key={cs.slug}
                title={cs.title}
                description={cs.result}
                href={`/case-studies/${cs.slug}`}
                icon={<Image src={cs.image} alt={cs.title} width={500} height={300} className="rounded" />}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
