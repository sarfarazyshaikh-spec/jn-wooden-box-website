import { Link } from 'react-router-dom';
import { SeoHead } from '../components/SeoHead';
import { PRODUCTS } from '../data/products';

export function NotFoundPage() {
  return (
    <>
      <SeoHead
        title="Page Not Found | J N Wooden Box"
        description="The requested page could not be found. Explore industrial wooden packing boxes, plywood boxes, crates, and pallets manufactured by J N Wooden Box in Mumbai."
        canonicalPath="/404"
        noIndex={true}
      />
      <section className="py-24 bg-[#F3F0EA]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <p className="text-sm font-semibold text-[#7A5532] tabular-nums">404</p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#112A21]">
            Page Not Found
          </h1>
          <p className="text-sm sm:text-base text-[#3D4240]">
            The page you are looking for may have moved. You can return to the home page or jump directly to one of
            our industrial wooden packaging products below.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Link
              to="/"
              className="px-6 py-3 text-sm font-semibold bg-[#112A21] text-[#FFFFFF] hover:bg-[#1B3B2F] transition-colors"
            >
              Return Home
            </Link>
            <Link
              to="/contact-us"
              className="px-6 py-3 text-sm font-semibold border border-[#112A21] text-[#112A21] hover:bg-[#EFE9E0] transition-colors"
            >
              Contact Us
            </Link>
          </div>
          <div className="pt-8 border-t border-[#DEDBD4] grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm">
            {PRODUCTS.map((p) => (
              <Link key={p.slug} to={p.slug} className="text-[#112A21] hover:text-[#7A5532] underline underline-offset-4">
                {p.shortName}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
