// app/services/page.tsx
import Seo from '@/utils/seo';
import ServicesGrid from '@/components/ServicesGrid';

export default function Services() {
  return (
    <>
      <Seo
        title="Our Services – YS Technology"
        description="Explore the premium software development services we offer, from web and mobile apps to AI and cloud solutions."
      />
      <section className="py-12 bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold text-primary-600 mb-8 text-center">
            Our Services
          </h1>
          <ServicesGrid />
        </div>
      </section>
    </>
  );
}
