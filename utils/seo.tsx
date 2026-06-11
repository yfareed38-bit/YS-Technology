import { Metadata } from 'next';
import Head from 'next/head';

interface SeoProps {
  title: string;
  description: string;
}

export default function Seo({ title, description }: SeoProps) {
  const meta: Metadata = {
    title,
    description,
    openGraph: {
      title,
      description,
    },
  };
  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
    </Head>
  );
}
