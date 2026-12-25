import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Phone, MessageCircle } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SmartImage } from '../components/SmartImage';
import {
  BUSINESS,
  IMAGES,
  INDUSTRIAL_SERVICE_ZONES,
  buildWhatsAppUrl,
  getBreadcrumbSchema,
  getLocalBusinessSchema,
  getOrganizationSchema,
} from '../data/siteConfig';
import { PRODUCTS } from '../data/products';

export function AboutPage() {
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about-us' },
  ];

  return (
    <>
      <SeoHead
        title="About J N Wooden Box | Industrial Wooden Box Manufacturer Mumbai"
        description="Learn about J N Wooden Box, established in 2008 in Mira Road East, Mumbai. We manufacture custom industrial wooden packing boxes, plywood boxes, crates, and pallets."
        canonicalPath="/about-us"
        schemas={[getLocalBusinessSchema(), getOrganizationSchema(), getBreadcrumbSchema(breadcrumbs)]}
      />

      {/* Rich Dark Forest Header Band */}
      <section className="relative bg-[#0A1D16] text-[#FFFFFF] py-16 sm:py-24 overflow-hidden">
        <div aria-hidden="true" className="absolute inset-0 bg-architectural-grid opacity-55" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 right-0 w-[460px] h-[360px] rounded-full bg-[#1F4E3C]/35 blur-3xl"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <Breadcrumbs items={breadcrumbs} variant="dark" />
          <h1 className="font-display text-[clamp(2.1rem,4vw,3.4rem)] font-bold leading-tight max-w-3xl">
            About J N Wooden Box
          </h1>
          <p className="text-base sm:text-lg text-[#DCE1DC] leading-relaxed max-w-2xl">
            An industrial wooden box manufacturing business established in{' '}
            <span className="tabular-nums text-[#DEC07B] font-semibold">2008</span> in Mira Road East, Mumbai,
            focused on custom-built wooden packing boxes for machinery, equipment, and industrial goods.
          </p>
        </div>
      </section>

      {/* Main Story */}
      <section className="py-18 sm:py-24 bg-[#FFFFFF] border-b border-[#E2DDD3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 space-y-5 text-[15px] sm:text-base text-[#3A403D] leading-relaxed">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-8 bg-[#C8A252]" />
              <p className="text-xs font-semibold text-[#754E2A] tracking-wide">Company Background</p>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F2B21]">
              Manufacturing Custom Industrial Packaging Since <span className="tabular-nums">2008</span>
            </h2>
            <p>
              J N Wooden Box was founded in 2008 to provide dependable, made-to-measure wooden packaging for industrial
              businesses operating in and around Mumbai. Our workshop is situated at Gala No. 1, Munshi Compound,
              Behind Old Delhi Darbar Hotel, AG Nagar, MIDC, Mira Road East, Maharashtra 401107.
            </p>
            <p>
              We work directly with factory owners, machinery manufacturers, engineering companies, exporters, and
              procurement teams who need wooden packing boxes sized accurately to their equipment rather than
              generic off-the-shelf crates.
            </p>
            <p>
              Our core focus covers solid timber packing boxes, framed plywood boxes, heavy-duty reinforced boxes,
              machinery skid-base enclosures, open and closed wooden crates, export shipping boxes, and industrial
              wooden pallets. Each order is discussed based on product dimensions, approximate weight, lifting method,
              and quantity required.
            </p>
            <p>
              We keep our communication straightforward: share your dimensions or drawings, review the recommended
              construction and quotation, and coordinate workshop fabrication and dispatch directly with our team.
            </p>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-xl overflow-hidden border border-[#E2DDD3] bg-[#FFFFFF] surface-panel">
              <div className="aspect-[4/3] overflow-hidden bg-[#0F2B21]">
                <SmartImage
                  src={IMAGES.workshop}
                  alt="Timber planks, plywood sheets, and wooden boxes under assembly — illustrative reference"
                  className="w-full h-full object-cover"
                  fallbackTitle="Industrial Wooden Box Workshop"
                />
              </div>
              <p className="px-5 py-3 text-xs text-[#595F5B] bg-[#FAF8F4] border-t border-[#E2DDD3]">
                Illustrative reference depicting industrial wooden box assembly and materials.
              </p>
            </div>

            <div className="rounded-xl border border-[#E2DDD3] bg-[#FAF8F4] p-7 space-y-3 text-sm surface-card">
              <h3 className="font-display text-base font-bold text-[#0F2B21]">Business Details</h3>
              <dl className="divide-y divide-[#E2DDD3]">
                <div className="py-3">
                  <dt className="text-xs font-semibold text-[#754E2A]">Business Name</dt>
                  <dd className="text-[#131614] font-medium">{BUSINESS.name}</dd>
                </div>
                <div className="py-3">
                  <dt className="text-xs font-semibold text-[#754E2A]">Established</dt>
                  <dd className="text-[#131614] tabular-nums">{BUSINESS.established}</dd>
                </div>
                <div className="py-3">
                  <dt className="text-xs font-semibold text-[#754E2A]">Business Activity</dt>
                  <dd className="text-[#131614]">{BUSINESS.businessType}</dd>
                </div>
                <div className="py-3">
                  <dt className="text-xs font-semibold text-[#754E2A]">Workshop Address</dt>
                  <dd className="text-[#131614] leading-relaxed">{BUSINESS.fullAddress}</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Manufacturing Lines */}
      <section className="py-16 sm:py-20 bg-[#F3F0EA] border-b border-[#E2DDD3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-2xl space-y-2">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F2B21]">
              What We Manufacture
            </h2>
            <p className="text-sm sm:text-[15px] text-[#3A403D]">
              Explore dedicated specification pages for each wooden packaging format.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {PRODUCTS.map((p) => (
              <Link
                key={p.slug}
                to={p.slug}
                className="group rounded-lg bg-[#FFFFFF] border border-[#E2DDD3] p-5 surface-card surface-card-hover hover:border-[#C8A252]/70 flex items-center justify-between gap-2 text-sm font-semibold text-[#0F2B21]"
              >
                <span>{p.shortName}</span>
                <ArrowRight className="w-4 h-4 shrink-0 text-[#C8A252] transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Service Area + Contact CTA */}
      <section className="py-16 sm:py-20 bg-[#FFFFFF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-2.5">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F2B21]">
                Industrial Areas Supplied From Mira Road East
              </h2>
              <p className="text-sm sm:text-[15px] text-[#3A403D] leading-relaxed">
                We operate from our single manufacturing location in Mira Road East and deliver custom wooden boxes
                and pallets to factories, MIDCs, and logistics hubs across Mumbai, Navi Mumbai, Thane, Bhiwandi, and
                the Vasai-Virar industrial belt.
              </p>
            </div>
            <div className="lg:col-span-5 flex flex-wrap gap-3 lg:justify-end">
              <Link
                to="/contact-us#quote"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-md text-sm font-semibold btn-forest"
              >
                Get a Quotation
              </Link>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-md text-sm font-bold btn-gold"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                WhatsApp Us
              </a>
              <a
                href={BUSINESS.primaryPhoneHref}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-md text-sm font-semibold border border-[#E2DDD3] text-[#131614] hover:border-[#0F2B21] tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#754E2A]" aria-hidden="true" />
                {BUSINESS.primaryPhoneDisplay}
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {INDUSTRIAL_SERVICE_ZONES.map((zone) => (
              <div key={zone.region} className="rounded-xl bg-[#FAF8F4] border border-[#E2DDD3] p-5 space-y-1.5">
                <h3 className="font-display text-sm font-bold text-[#0F2B21]">{zone.region}</h3>
                <p className="text-xs sm:text-sm text-[#3A403D] leading-relaxed">
                  {zone.areas.join(' · ')}
                </p>
              </div>
            ))}
          </div>

          <div className="pt-6 border-t border-[#E2DDD3] flex items-center gap-2 text-xs text-[#595F5B]">
            <MapPin className="w-3.5 h-3.5 text-[#C8A252] shrink-0" aria-hidden="true" />
            <span>{BUSINESS.fullAddress}</span>
          </div>
        </div>
      </section>
    </>
  );
}
