import { MapPin, Phone, MessageCircle, ExternalLink } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { QuotationForm } from '../components/QuotationForm';
import {
  BUSINESS,
  INDUSTRIAL_SERVICE_ZONES,
  buildWhatsAppUrl,
  getBreadcrumbSchema,
  getLocalBusinessSchema,
  getOrganizationSchema,
} from '../data/siteConfig';

export function ContactPage() {
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Contact Us', path: '/contact-us' },
  ];

  return (
    <>
      <SeoHead
        title="Contact J N Wooden Box | Wooden Box Manufacturer Mira Road, Mumbai"
        description="Contact J N Wooden Box in AG Nagar, MIDC, Mira Road East, Mumbai for custom wooden packing boxes, plywood boxes, crates, and pallets. Call +91 82684 70409."
        canonicalPath="/contact-us"
        schemas={[getLocalBusinessSchema(), getOrganizationSchema(), getBreadcrumbSchema(breadcrumbs)]}
      />

      <section className="relative bg-[#0A1D16] text-[#FFFFFF] py-16 sm:py-22 overflow-hidden">
        <div aria-hidden="true" className="absolute inset-0 bg-architectural-grid opacity-55" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 w-[460px] h-[360px] rounded-full bg-[#1F4E3C]/35 blur-3xl"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <Breadcrumbs items={breadcrumbs} variant="dark" />
          <h1 className="font-display text-[clamp(2.1rem,4vw,3.3rem)] font-bold leading-tight">
            Contact J N Wooden Box
          </h1>
          <p className="text-base sm:text-lg text-[#DCE1DC] leading-relaxed max-w-2xl">
            Call, message on WhatsApp, or submit your box dimensions below for a quotation on industrial wooden packing
            boxes, crates, and pallets from our Mira Road East workshop.
          </p>
        </div>
      </section>

      <section id="quote" className="py-16 sm:py-24 bg-[#F3F0EA] scroll-mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Contact Details Rail */}
          <div className="lg:col-span-4 space-y-6">
            <div className="rounded-xl bg-[#0F2B21] text-[#F0EAE0] p-7 space-y-6 surface-panel border border-[#1F4E3C]">
              <div>
                <h2 className="font-display text-xl font-bold text-[#FFFFFF]">{BUSINESS.name}</h2>
                <p className="text-sm text-[#DEC07B] mt-0.5">
                  {BUSINESS.businessType} · Est. <span className="tabular-nums">{BUSINESS.established}</span>
                </p>
              </div>

              <div className="space-y-3 pt-4 border-t border-[#FFFFFF]/12">
                <h3 className="text-xs font-semibold text-[#DEC07B]">Workshop Address</h3>
                <p className="flex items-start gap-2.5 text-sm text-[#E5E7E2] leading-relaxed">
                  <MapPin className="w-4 h-4 text-[#DEC07B] shrink-0 mt-1" aria-hidden="true" />
                  <span>{BUSINESS.fullAddress}</span>
                </p>
                <a
                  href={BUSINESS.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#DEC07B] border-b border-[#C8A252]/60 pb-0.5 hover:text-[#FFFFFF]"
                >
                  Google Maps Directions
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>

              <div className="space-y-2.5 pt-4 border-t border-[#FFFFFF]/12 tabular-nums">
                <h3 className="text-xs font-semibold text-[#DEC07B]">Phone Numbers</h3>
                <p>
                  <a
                    href={BUSINESS.primaryPhoneHref}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#FFFFFF] hover:text-[#DEC07B]"
                  >
                    <Phone className="w-4 h-4 text-[#DEC07B]" aria-hidden="true" />
                    {BUSINESS.primaryPhoneDisplay} (Primary)
                  </a>
                </p>
                <p>
                  <a
                    href={BUSINESS.altPhoneHref}
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#CDD3CE] hover:text-[#FFFFFF]"
                  >
                    <Phone className="w-4 h-4 text-[#7D8C85]" aria-hidden="true" />
                    {BUSINESS.altPhoneDisplay} (Alternate)
                  </a>
                </p>
              </div>

              <div className="pt-4 border-t border-[#FFFFFF]/12">
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md text-sm font-bold btn-gold"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  Chat on WhatsApp
                </a>
              </div>
            </div>

            <div className="rounded-xl bg-[#FFFFFF] border border-[#E2DDD3] p-6 space-y-4 text-xs text-[#3A403D] leading-relaxed surface-card">
              <p className="font-display font-bold text-[#0F2B21] text-sm">Industrial Delivery Areas</p>
              <div className="space-y-3">
                {INDUSTRIAL_SERVICE_ZONES.map((zone) => (
                  <div key={zone.region} className="space-y-0.5">
                    <p className="font-semibold text-[#0F2B21]">{zone.region}</p>
                    <p>{zone.areas.join(' · ')}</p>
                  </div>
                ))}
              </div>
              <p className="pt-3 border-t border-[#E2DDD3] text-[#595F5B]">
                All deliveries are supplied from our single workshop location in Mira Road East, Mumbai — not separate
                branch offices.
              </p>
            </div>
          </div>

          {/* Enquiry Form */}
          <div className="lg:col-span-8 space-y-4">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F2B21]">
              Send a Quotation Enquiry
            </h2>
            <p className="text-sm sm:text-[15px] text-[#3A403D]">
              Complete the required fields below. Validated enquiries generate a ready-to-send WhatsApp message to our
              team with your exact dimensions and requirements.
            </p>
            <QuotationForm idPrefix="contact-quote" />
          </div>
        </div>
      </section>
    </>
  );
}
