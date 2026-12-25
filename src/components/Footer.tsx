import { Link } from 'react-router-dom';
import { MapPin, Phone, MessageCircle, ExternalLink } from 'lucide-react';
import { BUSINESS, SERVICE_AREAS, buildWhatsAppUrl } from '../data/siteConfig';
import { PRODUCTS } from '../data/products';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-[#0A1D16] text-[#F0EAE0] border-t-2 border-[#C8A252]/70 overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 w-[420px] h-[420px] rounded-full bg-[#1F4E3C]/25 blur-3xl"
      />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="font-display text-2xl font-bold tracking-tight text-[#FFFFFF] inline-block">
              {BUSINESS.name}
            </Link>
            <p className="text-sm text-[#CDD3CE] leading-relaxed max-w-sm">
              Industrial wooden box manufacturer based in Mira Road East, Mumbai since{' '}
              <span className="tabular-nums text-[#DEC07B] font-medium">{BUSINESS.established}</span>. Custom wooden
              packing boxes, plywood boxes, heavy-duty crates, machinery packing boxes, and wooden pallets built to
              order.
            </p>
            <div className="pt-1 flex flex-wrap gap-3">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md text-sm font-semibold btn-gold whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                WhatsApp Us
              </a>
              <a
                href={BUSINESS.primaryPhoneHref}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md text-sm font-semibold border border-[#FFFFFF]/20 bg-[#FFFFFF]/[0.05] text-[#FFFFFF] hover:bg-[#FFFFFF]/10 transition-colors whitespace-nowrap tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#DEC07B] shrink-0" aria-hidden="true" />
                Call Now
              </a>
            </div>
          </div>

          {/* Products Links */}
          <div className="lg:col-span-3">
            <h2 className="font-display text-sm font-semibold text-[#DEC07B] tracking-wide mb-4">
              Packaging Products
            </h2>
            <ul className="space-y-2.5 text-sm text-[#CDD3CE]">
              {PRODUCTS.map((product) => (
                <li key={product.slug}>
                  <Link to={product.slug} className="hover:text-[#FFFFFF] transition-colors">
                    {product.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h2 className="font-display text-sm font-semibold text-[#DEC07B] tracking-wide mb-4">
              Company
            </h2>
            <ul className="space-y-2.5 text-sm text-[#CDD3CE]">
              <li>
                <Link to="/" className="hover:text-[#FFFFFF] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about-us" className="hover:text-[#FFFFFF] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/#industries" className="hover:text-[#FFFFFF] transition-colors">
                  Industries Served
                </Link>
              </li>
              <li>
                <Link to="/#gallery" className="hover:text-[#FFFFFF] transition-colors">
                  Product Gallery
                </Link>
              </li>
              <li>
                <Link to="/contact-us" className="hover:text-[#FFFFFF] transition-colors">
                  Contact &amp; Quote
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="font-display text-sm font-semibold text-[#DEC07B] tracking-wide">
              Workshop Address
            </h2>
            <address className="not-italic text-sm text-[#CDD3CE] leading-relaxed space-y-3">
              <p className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#DEC07B] shrink-0 mt-1" aria-hidden="true" />
                <span>{BUSINESS.fullAddress}</span>
              </p>
              <div className="space-y-1.5 tabular-nums">
                <p>
                  <a href={BUSINESS.primaryPhoneHref} className="text-[#FFFFFF] hover:text-[#DEC07B] transition-colors font-medium">
                    Primary: {BUSINESS.primaryPhoneDisplay}
                  </a>
                </p>
                <p>
                  <a href={BUSINESS.altPhoneHref} className="hover:text-[#DEC07B] transition-colors">
                    Alternate: {BUSINESS.altPhoneDisplay}
                  </a>
                </p>
              </div>
              <p>
                <a
                  href={BUSINESS.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#DEC07B] hover:text-[#FFFFFF] transition-colors font-medium"
                >
                  Open in Google Maps
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </a>
              </p>
            </address>
          </div>
        </div>

        {/* Service Areas Line */}
        <div className="mt-12 pt-6 border-t border-[#FFFFFF]/10 flex flex-col md:flex-row md:items-start justify-between gap-4 text-xs text-[#AEB8B2]">
          <p className="leading-relaxed max-w-4xl">
            <span className="font-semibold text-[#F0EAE0]">Service Areas: </span>
            {SERVICE_AREAS.join(' · ')} (supplied from our Mira Road East workshop)
          </p>
          <p className="whitespace-nowrap shrink-0 tabular-nums text-[#CDD3CE]">
            &copy; {currentYear} {BUSINESS.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
