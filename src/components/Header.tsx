import { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X, ArrowUpRight } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { BUSINESS } from '../data/siteConfig';

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
    setProductsOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setProductsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const isActive = (path: string) => location.pathname === path;
  const isProductRoute = PRODUCTS.some((p) => p.slug === location.pathname);

  return (
    <header className="sticky top-0 z-40 bg-[#FFFFFF]/95 backdrop-blur-md border-b border-[#E2DDD3] shadow-[0_1px_12px_rgba(10,29,22,0.04)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-8">
        {/* Zone 1: Single clean text wordmark */}
        <Link
          to="/"
          className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#0F2B21] whitespace-nowrap shrink-0 hover:text-[#1F4E3C] transition-colors"
        >
          {BUSINESS.name}
        </Link>

        {/* Zone 2: Clean single-line navigation links */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7 text-sm font-medium">
          <Link
            to="/"
            className={`whitespace-nowrap shrink-0 py-1.5 border-b-2 transition-colors ${
              isActive('/')
                ? 'border-[#C8A252] text-[#0F2B21] font-semibold'
                : 'border-transparent text-[#3A403D] hover:text-[#0F2B21] hover:border-[#E2DDD3]'
            }`}
          >
            Home
          </Link>

          <Link
            to="/about-us"
            className={`whitespace-nowrap shrink-0 py-1.5 border-b-2 transition-colors ${
              isActive('/about-us')
                ? 'border-[#C8A252] text-[#0F2B21] font-semibold'
                : 'border-transparent text-[#3A403D] hover:text-[#0F2B21] hover:border-[#E2DDD3]'
            }`}
          >
            About Us
          </Link>

          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setProductsOpen((prev) => !prev)}
              aria-expanded={productsOpen}
              aria-haspopup="menu"
              className={`inline-flex items-center gap-1 whitespace-nowrap shrink-0 py-1.5 border-b-2 transition-colors cursor-pointer ${
                isProductRoute
                  ? 'border-[#C8A252] text-[#0F2B21] font-semibold'
                  : 'border-transparent text-[#3A403D] hover:text-[#0F2B21] hover:border-[#E2DDD3]'
              }`}
            >
              Products
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${productsOpen ? 'rotate-180 text-[#C8A252]' : ''}`}
                aria-hidden="true"
              />
            </button>

            {productsOpen && (
              <div
                role="menu"
                className="absolute left-0 top-full mt-3 w-72 bg-[#FFFFFF] border border-[#E2DDD3] rounded-lg shadow-[0_18px_40px_-14px_rgba(10,29,22,0.2)] p-2 z-50"
              >
                {PRODUCTS.map((product) => (
                  <Link
                    key={product.slug}
                    to={product.slug}
                    role="menuitem"
                    className={`flex items-center justify-between px-3.5 py-2.5 rounded-md text-sm transition-colors ${
                      isActive(product.slug)
                        ? 'bg-[#0F2B21] text-[#FFFFFF] font-medium'
                        : 'text-[#2E3431] hover:bg-[#F3F0EA] hover:text-[#0F2B21]'
                    }`}
                  >
                    <span>{product.shortName}</span>
                    <ArrowUpRight
                      className={`w-3.5 h-3.5 ${isActive(product.slug) ? 'text-[#DEC07B]' : 'text-[#A39E93]'}`}
                      aria-hidden="true"
                    />
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            to="/#industries"
            className="whitespace-nowrap shrink-0 py-1.5 border-b-2 border-transparent text-[#3A403D] hover:text-[#0F2B21] hover:border-[#E2DDD3] transition-colors"
          >
            Industries
          </Link>

          <Link
            to="/#gallery"
            className="whitespace-nowrap shrink-0 py-1.5 border-b-2 border-transparent text-[#3A403D] hover:text-[#0F2B21] hover:border-[#E2DDD3] transition-colors"
          >
            Gallery
          </Link>

          <Link
            to="/contact-us"
            className={`whitespace-nowrap shrink-0 py-1.5 border-b-2 transition-colors ${
              isActive('/contact-us')
                ? 'border-[#C8A252] text-[#0F2B21] font-semibold'
                : 'border-transparent text-[#3A403D] hover:text-[#0F2B21] hover:border-[#E2DDD3]'
            }`}
          >
            Contact
          </Link>
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/contact-us#quote"
            className="hidden sm:inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-md text-sm font-semibold btn-forest whitespace-nowrap shrink-0"
          >
            Get a Quote
            <ArrowUpRight className="w-4 h-4 text-[#DEC07B] shrink-0" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-md text-[#0F2B21] border border-[#E2DDD3] bg-[#F3F0EA]/60 cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-[#E2DDD3] bg-[#FFFFFF] max-h-[80vh] overflow-y-auto shadow-xl"
        >
          <div className="px-4 py-4 space-y-1">
            <Link
              to="/"
              className="block px-3 py-3 rounded-md text-base font-medium text-[#131614] hover:bg-[#F3F0EA]"
            >
              Home
            </Link>
            <Link
              to="/about-us"
              className="block px-3 py-3 rounded-md text-base font-medium text-[#131614] hover:bg-[#F3F0EA]"
            >
              About Us
            </Link>

            <div>
              <button
                type="button"
                onClick={() => setMobileProductsOpen((prev) => !prev)}
                aria-expanded={mobileProductsOpen}
                className="w-full flex items-center justify-between px-3 py-3 rounded-md text-base font-medium text-[#131614] hover:bg-[#F3F0EA] cursor-pointer"
              >
                <span>Products</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${mobileProductsOpen ? 'rotate-180 text-[#C8A252]' : ''}`}
                  aria-hidden="true"
                />
              </button>
              {mobileProductsOpen && (
                <div className="pl-4 ml-3 my-1 space-y-0.5">
                  {PRODUCTS.map((product) => (
                    <Link
                      key={product.slug}
                      to={product.slug}
                      className="block px-3 py-2.5 rounded-md text-sm text-[#3A403D] hover:bg-[#F3F0EA] hover:text-[#0F2B21]"
                    >
                      {product.shortName}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              to="/#industries"
              className="block px-3 py-3 rounded-md text-base font-medium text-[#131614] hover:bg-[#F3F0EA]"
            >
              Industries
            </Link>
            <Link
              to="/#gallery"
              className="block px-3 py-3 rounded-md text-base font-medium text-[#131614] hover:bg-[#F3F0EA]"
            >
              Gallery
            </Link>
            <Link
              to="/contact-us"
              className="block px-3 py-3 rounded-md text-base font-medium text-[#131614] hover:bg-[#F3F0EA]"
            >
              Contact
            </Link>

            <div className="pt-3 mt-3 border-t border-[#E2DDD3] space-y-2.5">
              <Link
                to="/contact-us#quote"
                className="block w-full text-center px-4 py-3 rounded-md text-sm font-semibold btn-forest"
              >
                Get a Quote
              </Link>
              <a
                href={BUSINESS.primaryPhoneHref}
                className="block w-full text-center px-4 py-3 rounded-md text-sm font-semibold text-[#0F2B21] border border-[#0F2B21] tabular-nums"
              >
                Call {BUSINESS.primaryPhoneDisplay}
              </a>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
