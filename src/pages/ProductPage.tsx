import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle, Phone, Info, ChevronDown, Check } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SmartImage } from '../components/SmartImage';
import { BoxSchematic } from '../components/BoxSchematic';
import { QuotationForm } from '../components/QuotationForm';
import type { ProductData } from '../data/products';
import { getProductsBySlugs } from '../data/products';
import {
  BUSINESS,
  SITE_URL,
  buildWhatsAppUrl,
  getBreadcrumbSchema,
  getLocalBusinessSchema,
  getOrganizationSchema,
} from '../data/siteConfig';

interface ProductPageProps {
  product: ProductData;
}

export function ProductPage({ product }: ProductPageProps) {
  const [openFaq, setOpenFaq] = useState<number>(0);
  const related = getProductsBySlugs(product.relatedSlugs);
  const waPrefill = `Hello J N Wooden Box, I am interested in ${product.title}. Please share details and a quotation.`;

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: product.shortName, path: product.slug },
  ];

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: product.title,
    serviceType: 'Industrial Wooden Packaging Manufacturing',
    description: product.metaDescription,
    url: `${SITE_URL}${product.slug}`,
    image: `${SITE_URL}${product.image}`,
    provider: {
      '@type': 'LocalBusiness',
      name: BUSINESS.name,
      telephone: BUSINESS.primaryPhoneRaw,
      address: {
        '@type': 'PostalAddress',
        streetAddress: `${BUSINESS.addressLine1}, ${BUSINESS.addressLine2}`,
        addressLocality: BUSINESS.city,
        addressRegion: BUSINESS.region,
        postalCode: BUSINESS.postalCode,
        addressCountry: BUSINESS.countryCode,
      },
    },
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: product.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <SeoHead
        title={product.seoTitle}
        description={product.metaDescription}
        canonicalPath={product.slug}
        ogImage={product.image}
        schemas={[
          getLocalBusinessSchema(),
          getOrganizationSchema(),
          getBreadcrumbSchema(breadcrumbs),
          serviceSchema,
          faqSchema,
        ]}
      />

      {/* Rich Dark Forest Hero Band */}
      <section className="relative bg-[#0A1D16] text-[#FFFFFF] py-16 sm:py-24 overflow-hidden">
        <div aria-hidden="true" className="absolute inset-0 bg-architectural-grid opacity-55" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 w-[520px] h-[420px] rounded-full bg-[#1F4E3C]/35 blur-3xl"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <Breadcrumbs items={breadcrumbs} variant="dark" />

            <h1 className="font-display text-[clamp(2rem,3.8vw,3.2rem)] font-bold leading-[1.08] tracking-[-0.025em] text-[#FFFFFF]">
              {product.h1}
            </h1>

            <p className="text-base sm:text-lg text-[#DCE1DC] leading-relaxed max-w-2xl">
              {product.lead}
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href="#product-quote"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md text-sm font-bold btn-gold whitespace-nowrap"
              >
                Request a Quote
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={buildWhatsAppUrl(waPrefill)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md text-sm font-semibold border border-[#FFFFFF]/25 bg-[#FFFFFF]/[0.06] text-[#FFFFFF] hover:bg-[#FFFFFF]/[0.14] transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 text-[#DEC07B]" aria-hidden="true" />
                WhatsApp Enquiry
              </a>
              <a
                href={BUSINESS.primaryPhoneHref}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md text-sm font-semibold border border-[#FFFFFF]/20 text-[#DEC07B] hover:bg-[#FFFFFF]/[0.10] transition-colors whitespace-nowrap tabular-nums"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                {BUSINESS.primaryPhoneDisplay}
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-xl overflow-hidden border border-[#C8A252]/30 bg-[#0F2B21] shadow-[0_24px_56px_-20px_rgba(0,0,0,0.65)]">
              <div className="aspect-[4/3] overflow-hidden">
                <SmartImage
                  src={product.image}
                  alt={product.imageAlt}
                  loading="eager"
                  fetchPriority="high"
                  width={1100}
                  height={821}
                  className="w-full h-full object-cover"
                  fallbackTitle={product.title}
                />
              </div>
              <p className="px-4 py-2.5 text-[11px] text-[#CDD3CE] border-t border-[#FFFFFF]/10 bg-[#0A1D16]/70">
                Illustrative industrial reference image
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 sm:py-24 bg-[#FFFFFF] border-b border-[#E2DDD3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Prose + Options + Checklist + Product FAQs */}
          <div className="lg:col-span-7 space-y-12">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="h-px w-8 bg-[#C8A252]" />
                <p className="text-xs font-semibold text-[#754E2A] tracking-wide">Product Details</p>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F2B21]">
                Overview &amp; Custom Manufacturing
              </h2>
              {product.overviewParagraphs.map((para) => (
                <p key={para} className="text-[15px] sm:text-base text-[#3A403D] leading-relaxed">
                  {para}
                </p>
              ))}
            </div>

            {product.importantNote && (
              <div className="flex items-start gap-3.5 rounded-xl bg-[#F0EAE0] border border-[#DCCFB9] p-5">
                <Info className="w-5 h-5 text-[#754E2A] shrink-0 mt-0.5" aria-hidden="true" />
                <p className="text-sm text-[#131614] leading-relaxed">{product.importantNote}</p>
              </div>
            )}

            <div className="space-y-4">
              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#0F2B21]">
                Construction Options
              </h2>
              <ul className="space-y-3 border-t border-[#E2DDD3] pt-5">
                {product.constructionOptions.map((item, idx) => (
                  <li key={item} className="flex items-start gap-3.5 text-sm sm:text-[15px] text-[#3A403D]">
                    <span className="font-display text-xs font-bold text-[#C8A252] tabular-nums mt-1">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#0F2B21]">
                Typical Industrial Applications
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-[#E2DDD3] pt-5">
                {product.applications.map((app) => (
                  <li key={app} className="rounded-lg bg-[#FAF8F4] border border-[#E2DDD3] p-4 text-sm text-[#131614] leading-relaxed">
                    {app}
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#0F2B21]">
                What to Confirm Before Ordering {product.title}
              </h2>
              <ul className="space-y-3 rounded-xl border border-[#E2DDD3] bg-[#FAF8F4] p-6">
                {product.buyingChecklist.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm text-[#2E3431] leading-relaxed">
                    <Check className="w-4 h-4 text-[#0F2B21] shrink-0 mt-1" strokeWidth={2.5} aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#0F2B21]">
                {product.title} — Frequently Asked Questions
              </h2>
              <div className="space-y-3">
                {product.faqs.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div
                      key={faq.question}
                      className={`rounded-xl border transition-colors ${
                        isOpen ? 'border-[#C8A252]/60 bg-[#FAF8F4]' : 'border-[#E2DDD3] bg-[#FFFFFF]'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                        aria-expanded={isOpen}
                        className="w-full px-5 py-4 flex items-start justify-between gap-4 text-left cursor-pointer"
                      >
                        <span className="font-display text-base font-semibold text-[#0F2B21]">
                          {faq.question}
                        </span>
                        <ChevronDown
                          className={`w-5 h-5 text-[#C8A252] shrink-0 mt-0.5 transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                      {isOpen && (
                        <div className="px-5 pb-4 pr-10 text-sm text-[#3A403D] leading-relaxed">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Rail */}
          <aside className="lg:col-span-5 space-y-6 lg:sticky lg:top-24">
            <div className="rounded-xl bg-[#0F2B21] p-7 border border-[#1F4E3C] surface-panel">
              <p className="text-xs font-semibold text-[#DEC07B] mb-4 tracking-wide">Structural Reference Diagram</p>
              <BoxSchematic variant={product.schematic} className="max-w-[280px] mx-auto" />
            </div>

            <div className="rounded-xl border border-[#E2DDD3] bg-[#FAF8F4] p-7 space-y-4 surface-card">
              <h2 className="font-display text-lg font-bold text-[#0F2B21]">
                Typical Specifications
              </h2>
              <dl className="divide-y divide-[#E2DDD3]">
                {product.configurations.map((row) => (
                  <div key={row.label} className="py-3.5 flex flex-col gap-0.5">
                    <dt className="text-xs font-semibold text-[#754E2A]">{row.label}</dt>
                    <dd className="text-sm text-[#131614]">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="rounded-xl bg-[#0F2B21] text-[#F0EAE0] p-7 space-y-4 surface-panel tabular-nums border border-[#1F4E3C]">
              <h3 className="font-display text-base font-bold text-[#FFFFFF]">Speak With Our Workshop</h3>
              <p className="text-sm text-[#CDD3CE]">
                Discuss custom dimensions, timber options, or bulk schedules directly with J N Wooden Box.
              </p>
              <div className="space-y-2 text-sm font-semibold">
                <p>
                  <a href={BUSINESS.primaryPhoneHref} className="inline-flex items-center gap-2 text-[#DEC07B] hover:text-[#FFFFFF]">
                    <Phone className="w-4 h-4" aria-hidden="true" />
                    {BUSINESS.primaryPhoneDisplay}
                  </a>
                </p>
                <p>
                  <a href={BUSINESS.altPhoneHref} className="text-[#CDD3CE] hover:text-[#FFFFFF] pl-6">
                    {BUSINESS.altPhoneDisplay}
                  </a>
                </p>
              </div>
              <a
                href={buildWhatsAppUrl(waPrefill)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md text-sm font-bold btn-gold"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                WhatsApp for {product.shortName}
              </a>
            </div>
          </aside>
        </div>
      </section>

      {/* Related Products */}
      <section className="py-16 sm:py-20 bg-[#F3F0EA] border-b border-[#E2DDD3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F2B21] mb-8">
            Related Industrial Packaging Solutions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((rel) => (
              <Link
                key={rel.slug}
                to={rel.slug}
                className="group rounded-xl overflow-hidden bg-[#FFFFFF] border border-[#E2DDD3] surface-card surface-card-hover hover:border-[#C8A252]/70 flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[16/10] overflow-hidden bg-[#0F2B21]">
                    <SmartImage
                      src={rel.image}
                      alt={rel.imageAlt}
                      width={1100}
                      height={821}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      fallbackTitle={rel.title}
                    />
                  </div>
                  <div className="p-6 space-y-2">
                    <h3 className="font-display text-lg font-bold text-[#0F2B21] group-hover:text-[#754E2A] transition-colors">
                      {rel.title}
                    </h3>
                    <p className="text-sm text-[#3A403D] leading-relaxed">{rel.lead}</p>
                  </div>
                </div>
                <div className="mx-6 py-4 flex items-center justify-between border-t border-[#F0EAE0]">
                  <span className="text-sm font-semibold text-[#0F2B21]">View details</span>
                  <ArrowRight className="w-4 h-4 text-[#C8A252] transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Product Quote Section */}
      <section id="product-quote" className="py-18 sm:py-24 bg-[#FFFFFF] scroll-mt-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="space-y-2.5 text-center">
            <p className="text-xs font-semibold text-[#754E2A] tracking-wide">Quick Quotation</p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F2B21]">
              Get a Quote for {product.title}
            </h2>
            <p className="text-sm sm:text-[15px] text-[#3A403D]">
              Share your required dimensions, weight, and quantity to generate an instant WhatsApp quotation request.
            </p>
          </div>
          <QuotationForm defaultProduct={product.title} idPrefix={`prod-${product.slug.replace('/', '')}`} />
        </div>
      </section>
    </>
  );
}
