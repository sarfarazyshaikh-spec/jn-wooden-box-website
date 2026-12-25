import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

interface BreadcrumbItem {
  name: string;
  path: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  variant?: 'light' | 'dark';
}

export function Breadcrumbs({ items, variant = 'light' }: BreadcrumbsProps) {
  const linkClass =
    variant === 'dark'
      ? 'text-[#D6D3CB] hover:text-[#FFFFFF] transition-colors'
      : 'text-[#525654] hover:text-[#112A21] transition-colors';
  const currentClass = variant === 'dark' ? 'text-[#C4A05A]' : 'text-[#112A21] font-medium';
  const sepClass = variant === 'dark' ? 'text-[#6A7570]' : 'text-[#9A968E]';

  return (
    <nav aria-label="Breadcrumb" className="text-xs sm:text-sm">
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={item.path} className="inline-flex items-center gap-1.5">
              {idx > 0 && <ChevronRight className={`w-3.5 h-3.5 shrink-0 ${sepClass}`} aria-hidden="true" />}
              {isLast ? (
                <span aria-current="page" className={currentClass}>
                  {item.name}
                </span>
              ) : (
                <Link to={item.path} className={linkClass}>
                  {item.name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
