import Link from "next/link";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface PageHeroProps {
  badge?: string;
  title: string;
  description?: string;
  breadcrumbs?: BreadcrumbItem[];
}

export function PageHero({ badge, title, description, breadcrumbs }: PageHeroProps) {
  return (
    <section className="page-hero">
      <div className="container page-hero-inner">
        {badge && (
          <span className="page-hero-badge">
            <svg aria-hidden="true">
              <use href="#icon-heart" />
            </svg>
            {badge}
          </span>
        )}

        <h1 className="page-hero-title">{title}</h1>

        {description && <p className="page-hero-lead">{description}</p>}

        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav className="page-breadcrumbs" aria-label="Breadcrumb">
            <ol>
              {breadcrumbs.map((item, idx) => {
                const isLast = idx === breadcrumbs.length - 1;
                return (
                  <li key={`${item.label}-${idx}`}>
                    {item.href && !isLast ? (
                      <Link href={item.href}>{item.label}</Link>
                    ) : (
                      <span aria-current={isLast ? "page" : undefined}>{item.label}</span>
                    )}
                  </li>
                );
              })}
            </ol>
          </nav>
        )}
      </div>
    </section>
  );
}
