import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  MessageCircle,
  Phone,
  MapPin,
  ChevronDown,
  ExternalLink,
  Factory,
  Cog,
  Package,
  Zap,
  Car,
  Boxes,
  Ship,
  Truck,
} from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { SmartImage } from '../components/SmartImage';
import { QuotationForm } from '../components/QuotationForm';
import {
  BUSINESS,
  IMAGES,
  INDUSTRIAL_SERVICE_ZONES,
  buildWhatsAppUrl,
  getLocalBusinessSchema,
  getOrganizationSchema,
  getWebSiteSchema,
} from '../data/siteConfig';
import { PRODUCTS } from '../data/products';
import {
  WHY_CHOOSE_ITEMS,
  MANUFACTURING_PROCESS,
  INDUSTRIES_SERVED,
  GALLERY_ITEMS,
  HOME_FAQS,
} from '../data/homeContent';

const GALLERY_CATEGORIES = ['All', 'Packing Boxes', 'Machinery Packing', 'Plywood Boxes', 'Wooden Crates', 'Wooden Pallets'] as const;

const INDUSTRY_ICONS = [Cog, Factory, Package, Zap, Car, Boxes, Ship, Truck];

export function HomePage() {
  const [galleryFilter, setGalleryFilter] = useState<string>('All');
  const [openFaq, setOpenFaq] = useState<number>(0);

  const filteredGallery =
    galleryFilter === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === galleryFilter);

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: HOME_FAQS.map((faq) => ({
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
        title="Wooden Box Manufacturer in Mumbai | J N Wooden Box"
        description="J N Wooden Box is an industrial wooden box manufacturer in Mira Road East, Mumbai since 2008. Custom wooden packing boxes, plywood boxes, machinery boxes, crates and pallets. Call +91 82684 70409."
        canonicalPath="/"
        ogImage="/og-share.jpg"
        schemas={[getLocalBusinessSchema(), getOrganizationSchema(), getWebSiteSchema(), faqSchema]}
      />

      {/* 1. ARCHITECTURAL HERO SECTION */}
      <section className="relative bg-[#0A1D16] text-[#FFFFFF] overflow-hidden min-h-[600px] lg:min-h-[680px] flex flex-col justify-between">
        <div className="absolute inset-0">
          <SmartImage
            src={IMAGES.heroWarehouse}
            alt="Industrial wooden packing boxes and plywood crates on timber skid bases inside a warehouse — illustrative reference"
            loading="eager"
            fetchPriority="high"
            width={1100}
            height={614}
            className="w-full h-full object-cover object-center scale-[1.01]"
            fallbackTitle="J N Wooden Box — Mira Road East, Mumbai"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#0A1D16]/95 via-[#0A1D16]/80 to-[#0A1D16]/35"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0A1D16] via-transparent to-[#0A1D16]/35"
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-20 sm:pt-24 lg:pt-28 pb-14">
          <div className="max-w-2xl space-y-6">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-10 bg-[#DEC07B]" />
              <p className="text-xs sm:text-sm font-semibold text-[#DEC07B] tracking-wide">
                Mira Road East, Mumbai · Established <span className="tabular-nums">2008</span>
              </p>
            </div>

            <h1 className="font-display text-[clamp(2.35rem,4.7vw,3.9rem)] font-bold leading-[1.04] tracking-[-0.03em] text-[#FFFFFF]">
              Industrial Wooden Box Manufacturer in Mumbai
            </h1>

            <p className="font-display text-lg sm:text-xl font-semibold text-[#F0EAE0] leading-snug max-w-xl">
              Custom Wooden Packing Boxes for Machinery, Equipment &amp; Industrial Goods
            </p>

            <p className="text-[15px] sm:text-base text-[#D9DFDA] leading-relaxed max-w-xl">
              J N Wooden Box manufactures custom wooden packing boxes, plywood boxes, heavy-duty wooden boxes,
              industrial wooden crates and pallets from our Mira Road East workshop—built to your exact dimensions,
              load weight and transport requirements across Mumbai, Navi Mumbai, Thane and Vasai-Virar.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href="#quote"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-md text-sm font-bold btn-gold whitespace-nowrap"
              >
                Request a Quote
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>

              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md text-sm font-semibold border border-[#FFFFFF]/30 text-[#FFFFFF] bg-[#FFFFFF]/[0.08] backdrop-blur-md hover:bg-[#FFFFFF]/[0.16] transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 text-[#DEC07B] shrink-0" aria-hidden="true" />
                WhatsApp Us
              </a>

              <a
                href={BUSINESS.primaryPhoneHref}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-md text-sm font-semibold border border-[#FFFFFF]/25 text-[#DEC07B] bg-[#0A1D16]/60 backdrop-blur-md hover:bg-[#FFFFFF]/[0.12] transition-colors whitespace-nowrap tabular-nums"
              >
                <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                {BUSINESS.primaryPhoneDisplay}
              </a>
            </div>

            <div className="pt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-[#D8DCD7] tabular-nums">
              <a href={BUSINESS.altPhoneHref} className="inline-flex items-center gap-1.5 hover:text-[#DEC07B] transition-colors">
                <Phone className="w-3.5 h-3.5 text-[#DEC07B]" aria-hidden="true" />
                Alt: {BUSINESS.altPhoneDisplay}
              </a>
              <span aria-hidden="true" className="text-[#FFFFFF]/30">·</span>
              <span>AG Nagar, MIDC, Mira Road East, Mumbai 401107</span>
            </div>
          </div>
        </div>

        {/* 2. ELEVATED GLASS HIGHLIGHT STRIP ANCHORED INSIDE HERO */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pb-8 sm:pb-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 rounded-xl border border-[#FFFFFF]/15 bg-[#0A1D16]/70 backdrop-blur-md divide-y lg:divide-y-0 lg:divide-x divide-[#FFFFFF]/10 overflow-hidden">
            <div className="p-5 sm:p-6">
              <p className="font-display text-lg sm:text-xl font-bold text-[#DEC07B] tabular-nums">Since 2008</p>
              <p className="text-xs sm:text-sm text-[#D2D8D3] mt-1">Industrial wooden box manufacturing</p>
            </div>
            <div className="p-5 sm:p-6">
              <p className="font-display text-lg sm:text-xl font-bold text-[#FFFFFF]">Mira Road East</p>
              <p className="text-xs sm:text-sm text-[#D2D8D3] mt-1">AG Nagar, MIDC, Mumbai 401107</p>
            </div>
            <div className="p-5 sm:p-6">
              <p className="font-display text-lg sm:text-xl font-bold text-[#FFFFFF]">Made to Measure</p>
              <p className="text-xs sm:text-sm text-[#D2D8D3] mt-1">Built in inches, feet, or millimetres</p>
            </div>
            <div className="p-5 sm:p-6">
              <p className="font-display text-lg sm:text-xl font-bold text-[#FFFFFF]">Single &amp; Bulk</p>
              <p className="text-xs sm:text-sm text-[#D2D8D3] mt-1">Custom machinery &amp; repeat orders</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. BUSINESS INTRODUCTION */}
      <section className="py-20 sm:py-24 bg-[#FFFFFF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-8 bg-[#C8A252]" />
              <p className="text-xs font-semibold text-[#754E2A] tracking-wide">About Our Workshop</p>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0F2B21] leading-[1.12]">
              Industrial Wooden Box Manufacturer in Mumbai Since <span className="tabular-nums">2008</span>
            </h2>
            <p className="text-[15px] sm:text-base text-[#3A403D] leading-relaxed">
              Operating from our workshop in AG Nagar, MIDC, Mira Road East, J N Wooden Box supplies machinery
              manufacturers, engineering companies, factories, exporters, and procurement departments across Mumbai and
              the Mumbai Metropolitan Region.
            </p>
            <p className="text-[15px] sm:text-base text-[#3A403D] leading-relaxed">
              Every packing job begins with your actual dimensions, equipment weight, and handling needs. We cut and
              assemble solid timber boxes, framed plywood enclosures, braced crates, and industrial pallets designed to
              withstand forklift loading, lifting, and road transit.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-5">
              <Link
                to="/about-us"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md text-sm font-semibold btn-forest"
              >
                About J N Wooden Box
                <ArrowRight className="w-4 h-4 text-[#DEC07B]" aria-hidden="true" />
              </Link>
              <Link
                to="/contact-us"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F2B21] border-b-2 border-[#C8A252] pb-0.5 hover:text-[#754E2A] transition-colors"
              >
                View workshop details
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative">
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -bottom-4 -right-4 w-full h-full rounded-xl border border-[#C8A252]/40 bg-[#F3F0EA]"
              />
              <div className="relative rounded-xl overflow-hidden border border-[#E2DDD3] bg-[#FFFFFF] surface-panel">
                <div className="aspect-[4/3] overflow-hidden bg-[#0F2B21]">
                  <SmartImage
                    src={IMAGES.workshop}
                    alt="Raw timber planks, plywood panels, and partially assembled wooden boxes inside a workshop — illustrative reference"
                    className="w-full h-full object-cover"
                    fallbackTitle="Industrial Box Fabrication"
                  />
                </div>
                <p className="px-5 py-3 text-xs text-[#595F5B] bg-[#FAF8F4] border-t border-[#E2DDD3]">
                  Illustrative reference showing industrial timber planks, plywood sheets, and wooden box assembly.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. PRODUCT CATEGORIES — ELEVATED BENTO SHOWCASE */}
      <section id="products" className="py-20 sm:py-28 bg-[#F3F0EA] border-y border-[#E2DDD3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl space-y-3">
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="h-px w-8 bg-[#C8A252]" />
                <p className="text-xs font-semibold text-[#754E2A] tracking-wide">Core Manufacturing Lines</p>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0F2B21] leading-tight">
                Industrial Wooden Packaging Products
              </h2>
              <p className="text-[15px] sm:text-base text-[#3A403D] leading-relaxed">
                Explore our eight specialized packaging categories, custom-built to your length, width, height, and
                load specifications.
              </p>
            </div>
            <a
              href="#quote"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F2B21] border-b-2 border-[#C8A252] pb-0.5 hover:text-[#754E2A] transition-colors whitespace-nowrap shrink-0"
            >
              Need custom dimensions? Request a quote
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {PRODUCTS.map((product, index) => {
              const isHeroCard = index === 0;
              return (
                <Link
                  key={product.slug}
                  to={product.slug}
                  className={`group flex flex-col justify-between rounded-xl overflow-hidden border border-[#E2DDD3] bg-[#FFFFFF] surface-card surface-card-hover hover:border-[#C8A252]/70 ${
                    isHeroCard ? 'lg:col-span-2' : ''
                  }`}
                >
                  <div>
                    <div
                      className={`relative ${
                        isHeroCard ? 'aspect-[16/8]' : 'aspect-[4/3]'
                      } overflow-hidden bg-[#0F2B21]`}
                    >
                      <SmartImage
                        src={product.image}
                        alt={product.imageAlt}
                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                        fallbackTitle={product.title}
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#0A1D16]/45 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity"
                      />
                      <span className="absolute bottom-3.5 left-4 font-display text-xs font-bold text-[#DEC07B] tracking-wider tabular-nums">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </div>

                    <div className="p-6 space-y-2.5">
                      <h3 className="font-display text-xl font-bold text-[#0F2B21] group-hover:text-[#754E2A] transition-colors">
                        {product.title}
                      </h3>
                      <p className="text-sm text-[#3A403D] leading-relaxed">{product.lead}</p>
                    </div>
                  </div>

                  <div className="mx-6 py-4 flex items-center justify-between border-t border-[#F0EAE0]">
                    <span className="text-sm font-semibold text-[#0F2B21]">View specifications</span>
                    <ArrowRight
                      className="w-4 h-4 text-[#C8A252] transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. WHY CHOOSE J N WOODEN BOX */}
      <section className="py-20 sm:py-28 bg-[#FFFFFF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-14 space-y-3">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-8 bg-[#C8A252]" />
              <p className="text-xs font-semibold text-[#754E2A] tracking-wide">Built for Industrial Buyers</p>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0F2B21] leading-tight">
              Why Industrial Buyers Choose J N Wooden Box
            </h2>
            <p className="text-[15px] sm:text-base text-[#3A403D] leading-relaxed">
              Practical timber engineering, direct communication, and custom manufacturing focused on protecting your
              machinery and goods in transit.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_CHOOSE_ITEMS.map((item) => (
              <div
                key={item.number}
                className="group relative rounded-xl border border-[#E2DDD3] bg-[#FAF8F4] p-7 space-y-3 surface-card-hover overflow-hidden hover:bg-[#FFFFFF]"
              >
                <span
                  aria-hidden="true"
                  className="block absolute top-0 left-0 right-0 h-[2px] bg-[#C8A252] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300"
                />
                <p className="font-display text-2xl font-bold text-[#C8A252] tabular-nums">{item.number}</p>
                <h3 className="font-display text-lg font-bold text-[#0F2B21]">{item.title}</h3>
                <p className="text-sm text-[#3A403D] leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. MANUFACTURING PROCESS — DEEP FOREST ARCHITECTURAL BAND */}
      <section className="relative py-20 sm:py-28 bg-[#0A1D16] text-[#F0EAE0] overflow-hidden">
        <div aria-hidden="true" className="absolute inset-0 bg-architectural-grid opacity-70" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[780px] h-[360px] rounded-full bg-[#1F4E3C]/35 blur-3xl"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl space-y-3">
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="h-px w-8 bg-[#DEC07B]" />
                <p className="text-xs font-semibold text-[#DEC07B] tracking-wide">Simple Four-Stage Workflow</p>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#FFFFFF] leading-tight">
                How We Manufacture Your Packing Boxes
              </h2>
              <p className="text-[15px] sm:text-base text-[#CDD3CE] leading-relaxed">
                From dimension enquiry to inspection and dispatch, every box is fabricated directly to order.
              </p>
            </div>
            <a
              href="#quote"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-md text-sm font-bold btn-gold whitespace-nowrap shrink-0"
            >
              Start an Enquiry
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {MANUFACTURING_PROCESS.map((stage) => (
              <div
                key={stage.step}
                className="rounded-xl border border-[#FFFFFF]/12 bg-[#FFFFFF]/[0.04] backdrop-blur-sm p-6 space-y-4 hover:border-[#C8A252]/50 transition-colors"
              >
                <div className="w-11 h-11 rounded-full border border-[#DEC07B]/50 bg-[#0F2B21] flex items-center justify-center">
                  <span className="font-display text-sm font-bold text-[#DEC07B] tabular-nums">{stage.step}</span>
                </div>
                <h3 className="font-display text-lg font-bold text-[#FFFFFF]">{stage.title}</h3>
                <p className="text-sm text-[#CDD3CE] leading-relaxed">{stage.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. INDUSTRIES WE SERVE */}
      <section id="industries" className="py-20 sm:py-28 bg-[#F3F0EA] scroll-mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12 space-y-3">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-8 bg-[#C8A252]" />
              <p className="text-xs font-semibold text-[#754E2A] tracking-wide">Industrial Sectors</p>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0F2B21] leading-tight">
              Industries We Serve
            </h2>
            <p className="text-[15px] sm:text-base text-[#3A403D] leading-relaxed">
              Our wooden packing boxes, crates, and pallets are built for industrial applications across manufacturing,
              engineering, and logistics operations.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {INDUSTRIES_SERVED.map((ind, idx) => {
              const Icon = INDUSTRY_ICONS[idx % INDUSTRY_ICONS.length];
              return (
                <div
                  key={ind.title}
                  className="rounded-xl bg-[#FFFFFF] border border-[#E2DDD3] p-6 space-y-3.5 surface-card surface-card-hover"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#0F2B21] flex items-center justify-center">
                    <Icon className="w-5 h-5 text-[#DEC07B]" strokeWidth={1.75} aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-base font-bold text-[#0F2B21]">{ind.title}</h3>
                  <p className="text-sm text-[#3A403D] leading-relaxed">{ind.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. REPRESENTATIVE GALLERY */}
      <section id="gallery" className="py-20 sm:py-28 bg-[#FFFFFF] border-t border-[#E2DDD3] scroll-mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl space-y-3">
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="h-px w-8 bg-[#C8A252]" />
                <p className="text-xs font-semibold text-[#754E2A] tracking-wide">Visual References</p>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0F2B21] leading-tight">
                Industrial Packaging Reference Gallery
              </h2>
              <p className="text-sm sm:text-[15px] text-[#3A403D] leading-relaxed">
                Standard box, crate, and pallet construction formats manufactured to order. Images below are
                illustrative design references, not photographs of specific customer projects.
              </p>
            </div>
          </div>

          {/* Interactive Filter Controls */}
          <div className="inline-flex flex-wrap items-center gap-1 p-1.5 rounded-lg bg-[#F3F0EA] border border-[#E2DDD3] mb-10">
            {GALLERY_CATEGORIES.map((category) => {
              const active = galleryFilter === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setGalleryFilter(category)}
                  className={`px-3.5 py-2 rounded-md text-xs sm:text-sm font-medium transition-all cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#0F2B21] text-[#FFFFFF] shadow-sm'
                      : 'text-[#3A403D] hover:text-[#0F2B21] hover:bg-[#FFFFFF]/70'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredGallery.map((item) => (
              <figure
                key={item.id}
                className="group rounded-xl overflow-hidden border border-[#E2DDD3] bg-[#FFFFFF] surface-card surface-card-hover"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#0F2B21]">
                  <SmartImage
                    src={item.image}
                    alt={item.alt}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    fallbackTitle={item.title}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0A1D16]/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity"
                  />
                </div>
                <figcaption className="p-5 space-y-1.5">
                  <p className="text-xs text-[#754E2A] font-medium">
                    {item.category} <span aria-hidden="true">·</span> {item.spec}
                  </p>
                  <h3 className="font-display text-base font-bold text-[#0F2B21]">{item.title}</h3>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 9. LOCATION & SERVICE AREAS */}
      <section id="service-areas" className="py-20 sm:py-24 bg-[#F0EAE0] border-y border-[#E0D6C5] scroll-mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-7 space-y-4 flex flex-col justify-center">
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="h-px w-8 bg-[#C8A252]" />
                <p className="text-xs font-semibold text-[#754E2A] tracking-wide">MMR Industrial Coverage</p>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0F2B21] leading-tight">
                Industrial Delivery Areas Across Mumbai, Navi Mumbai, Thane &amp; Vasai-Virar
              </h2>
              <p className="text-[15px] text-[#3A403D] leading-relaxed max-w-2xl">
                Our sole manufacturing workshop is located in AG Nagar, MIDC, Mira Road East. We manufacture custom
                wooden boxes, crates, and pallets here and deliver across all major industrial estates, MIDCs, and
                logistics hubs throughout Mumbai and the Mumbai Metropolitan Region.
              </p>
              <p className="text-xs text-[#595F5B]">
                Note: All locations listed below are delivery and service areas supplied from our single Mira Road
                East workshop, not separate branch offices.
              </p>
            </div>

            <div className="lg:col-span-5 rounded-xl bg-[#0F2B21] text-[#F0EAE0] p-7 surface-panel flex flex-col justify-between gap-6 border border-[#1F4E3C]">
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[#FFFFFF]/10 flex items-center justify-center shrink-0 mt-0.5">
                    <MapPin className="w-4 h-4 text-[#DEC07B]" aria-hidden="true" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-display text-lg font-bold text-[#FFFFFF]">{BUSINESS.name}</h3>
                    <p className="text-sm text-[#CDD3CE] leading-relaxed">{BUSINESS.fullAddress}</p>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#FFFFFF]/12 flex flex-wrap items-center gap-4 text-sm tabular-nums">
                  <a
                    href={BUSINESS.primaryPhoneHref}
                    className="inline-flex items-center gap-2 font-semibold text-[#DEC07B] hover:text-[#FFFFFF] transition-colors"
                  >
                    <Phone className="w-4 h-4" aria-hidden="true" />
                    {BUSINESS.primaryPhoneDisplay}
                  </a>
                  <a
                    href={BUSINESS.altPhoneHref}
                    className="font-medium text-[#CDD3CE] hover:text-[#FFFFFF] transition-colors"
                  >
                    {BUSINESS.altPhoneDisplay}
                  </a>
                </div>
              </div>

              <a
                href={BUSINESS.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md text-sm font-bold btn-gold"
              >
                Get Directions on Google Maps
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Grouped Industrial Corridors */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {INDUSTRIAL_SERVICE_ZONES.map((zone) => (
              <div key={zone.region} className="rounded-xl bg-[#FFFFFF] border border-[#E0D6C5] p-6 space-y-2.5 surface-card">
                <h3 className="font-display text-sm font-bold text-[#0F2B21]">{zone.region}</h3>
                <p className="text-xs sm:text-sm text-[#3A403D] leading-relaxed">
                  {zone.areas.join(' · ')}
                </p>
              </div>
            ))}
            <div className="rounded-xl bg-[#FAF8F4] border border-dashed border-[#C8A252]/70 p-6 flex flex-col justify-between gap-4">
              <p className="text-sm text-[#131614] leading-relaxed">
                Need delivery to another industrial estate in Mumbai, Thane, Raigad, or Palghar? Share your pincode
                for transport availability.
              </p>
              <a
                href="#quote"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F2B21] hover:text-[#754E2A] transition-colors"
              >
                Check delivery with a quote
                <ArrowRight className="w-4 h-4 text-[#C8A252]" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 10. FREQUENTLY ASKED QUESTIONS */}
      <section className="py-20 sm:py-28 bg-[#FFFFFF] border-b border-[#E2DDD3]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 space-y-3">
            <p className="text-xs font-semibold text-[#754E2A] tracking-wide">Quick Answers</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0F2B21] leading-tight">
              Frequently Asked Questions
            </h2>
            <p className="text-[15px] text-[#3A403D]">
              Common questions about ordering custom wooden boxes, dimensions, service coverage, and quotations.
            </p>
          </div>

          <div className="space-y-3">
            {HOME_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.question}
                  className={`rounded-xl border transition-colors ${
                    isOpen
                      ? 'border-[#C8A252]/60 bg-[#FAF8F4]'
                      : 'border-[#E2DDD3] bg-[#FFFFFF] hover:border-[#CFC8B9]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="w-full px-6 py-5 flex items-start justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="font-display text-base sm:text-lg font-semibold text-[#0F2B21]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#C8A252] shrink-0 mt-1 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 pr-12 text-sm sm:text-[15px] text-[#3A403D] leading-relaxed">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 11. QUOTATION ENQUIRY SECTION */}
      <section id="quote" className="py-20 sm:py-28 bg-[#F3F0EA] scroll-mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-4 space-y-6">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="h-px w-8 bg-[#C8A252]" />
                <p className="text-xs font-semibold text-[#754E2A] tracking-wide">Request Pricing</p>
              </div>
              <h2 className="font-display text-3xl font-bold text-[#0F2B21] leading-tight">
                Request a Quotation for Your Wooden Box Requirement
              </h2>
              <p className="text-sm sm:text-[15px] text-[#3A403D] leading-relaxed">
                Enter your box dimensions, weight, quantity, and delivery area to generate a ready-to-send enquiry
                for our workshop team.
              </p>
            </div>

            <div className="rounded-xl bg-[#0F2B21] text-[#F0EAE0] p-6 space-y-4 surface-panel border border-[#1F4E3C] tabular-nums">
              <p className="font-display text-base font-bold text-[#FFFFFF]">Direct Sales &amp; Quotations</p>
              <div className="space-y-2 text-sm">
                <p>
                  <a href={BUSINESS.primaryPhoneHref} className="inline-flex items-center gap-2 text-[#DEC07B] hover:text-[#FFFFFF] font-semibold">
                    <Phone className="w-4 h-4" aria-hidden="true" />
                    {BUSINESS.primaryPhoneDisplay}
                  </a>
                </p>
                <p>
                  <a href={BUSINESS.altPhoneHref} className="inline-flex items-center gap-2 text-[#CDD3CE] hover:text-[#FFFFFF] font-medium pl-6">
                    {BUSINESS.altPhoneDisplay}
                  </a>
                </p>
              </div>
              <div className="pt-3 border-t border-[#FFFFFF]/12">
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md text-sm font-bold btn-gold"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  Quick Chat on WhatsApp
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8">
            <QuotationForm idPrefix="home-quote" />
          </div>
        </div>
      </section>
    </>
  );
}
