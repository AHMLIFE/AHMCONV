import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import seoDataList from '../../data/seoPages.json';
import ConverterTool from '../../components/ConverterTool';
import SchemaMarkup from '../../components/seo/SchemaMarkup';
import { generateCanonical, generateFaqSchema, generateWebPageSchema, generateBreadcrumbs, SITE_URL, SITE_NAME } from '../../lib/seo/utils';

export function generateStaticParams() {
  return seoDataList.map((page) => ({
    slug: page.slug,
  }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const page = seoDataList.find(p => p.slug === params.slug);
  if (!page) {
    return {
      title: 'Not Found',
      description: 'The page you are looking for does not exist.'
    };
  }

  const url = generateCanonical(page.slug);

  return {
    title: page.title,
    description: page.description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: page.title,
      description: page.description,
      url: url,
      type: 'article',
      siteName: SITE_NAME,
      images: [
        {
          url: `${SITE_URL}/logo.png`,
          width: 1200,
          height: 630,
          alt: page.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: page.title,
      description: page.description,
      images: [`${SITE_URL}/logo.png`],
    },
  };
}

export default function SeoPage({ params }: { params: { slug: string } }) {
  const page = seoDataList.find(p => p.slug === params.slug);

  if (!page) {
    notFound();
  }

  const schemas = [
    generateWebPageSchema(page.title, page.description, page.slug),
    generateFaqSchema(page.faqs),
    generateBreadcrumbs([
      { name: 'Home', url: '/' },
      { name: page.keyword || page.h1, url: `/${page.slug}` },
    ]),
  ];

  return (
    <>
      <SchemaMarkup schemas={schemas} />
      <div className="min-h-screen pt-32 pb-16 px-4">
        <div className="max-w-5xl mx-auto space-y-16">
        
        {/* Header section */}
        <div className="text-center space-y-6">
          <h1 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent capitalize">
            {page.h1}
          </h1>
          <p className="text-lg text-gray-400 max-w-3xl mx-auto leading-relaxed">
            {page.description}
          </p>
        </div>
        
        {/* Converter Tool */}
        <div className="flex justify-center -mx-4 sm:mx-0 my-12">
          <ConverterTool />
        </div>

        {/* Content Section */}
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 sm:p-12 space-y-12 shadow-2xl">
          
          <section className="space-y-10 text-gray-300 leading-relaxed text-lg">
            {[page.content.p1, page.content.p2].map((text, idx) => {
              const parts = text.split(/\*\*(.*?)\*\*/g);
              if (parts.length >= 3 && parts[0] === "") {
                return (
                  <div key={idx} className="space-y-3">
                    <h2 className="text-2xl font-bold text-white">{parts[1]}</h2>
                    <p>{parts.slice(2).join('')}</p>
                  </div>
                );
              }
              return (
                <p key={idx}>
                  {parts.map((part, i) => i % 2 === 1 ? <strong key={i} className="text-white">{part}</strong> : part)}
                </p>
              );
            })}
          </section>

          <div className="grid md:grid-cols-2 gap-12 pt-8 border-t border-white/10">
            {/* Features */}
            <section className="space-y-6">
              <h2 className="text-2xl font-bold text-white">Features</h2>
              <ul className="space-y-4">
                {page.content.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-4 text-gray-300">
                    <span className="mt-1 w-6 h-6 flex items-center justify-center rounded-full bg-purple-500/20 text-purple-400 shrink-0">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" /></svg>
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>
            </section>

            {/* How it works */}
            <section className="space-y-6">
              <h2 className="text-2xl font-bold text-white">How It Works</h2>
              <ol className="space-y-4 text-gray-300">
                <li className="flex items-start gap-4">
                   <span className="mt-0.5 w-7 h-7 flex items-center justify-center rounded-full bg-white/10 font-bold text-sm shrink-0">1</span>
                   <span>Paste your video URL into the converter box above.</span>
                </li>
                <li className="flex items-start gap-4">
                   <span className="mt-0.5 w-7 h-7 flex items-center justify-center rounded-full bg-white/10 font-bold text-sm shrink-0">2</span>
                   <span>Preview the media and select your format & quality.</span>
                </li>
                <li className="flex items-start gap-4">
                   <span className="mt-0.5 w-7 h-7 flex items-center justify-center rounded-full bg-white/10 font-bold text-sm shrink-0">3</span>
                   <span>Click <strong className="text-white">Download</strong> to save it directly to your device.</span>
                </li>
              </ol>
            </section>
          </div>

          {/* FAQ */}
          <section className="pt-10 border-t border-white/10 space-y-8">
            <h2 className="text-2xl font-bold text-white text-center">Frequently Asked Questions</h2>
            <div className="space-y-4 max-w-3xl mx-auto">
              {page.faqs.map((faq, i) => (
                <div key={i} className="bg-black/30 rounded-xl p-6 border border-white/5 transition hover:border-purple-500/30">
                  <h3 className="text-lg font-semibold text-white mb-2">{faq.q}</h3>
                  <p className="text-gray-400">{faq.a}</p>
                </div>
              ))}
            </div>
          </section>

        </div>

        {/* Related Pages Interlinking */}
        <div className="pt-8 pb-12 space-y-8">
          <h2 className="text-xl font-bold text-white text-center">Explore More Conversions</h2>
          <div className="flex flex-wrap justify-center gap-3">
            {page.relatedLinks.map((link, i) => (
              <Link 
                key={i} 
                href={`/${link.slug}`}
                className="bg-white/5 hover:bg-white/10 border border-white/10 text-gray-300 hover:text-white px-5 py-2.5 rounded-full text-sm transition-all capitalize hover:border-purple-500/50 hover:shadow-[0_0_15px_rgba(147,51,234,0.3)]"
                title={link.title}
              >
                {link.title}
              </Link>
            ))}
          </div>
        </div>

      </div>
    </div>
    </>
  );
}
