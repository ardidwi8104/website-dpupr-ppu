import Link from 'next/link';

const PageHeader = ({ section, title, description, breadcrumb = [] }) => {
  return (
    <header className="page-surface hair-b">
      <div className="mx-auto max-w-7xl px-4 pb-8 pt-5 sm:px-6 sm:pb-10 lg:px-8">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <li>
              <Link href="/" className="meta transition-colors hover:text-[#2d3e6e]">
                Beranda
              </Link>
            </li>
            {breadcrumb.map((crumb) => (
              <li key={crumb.label} className="flex items-center gap-2">
                <span className="meta" aria-hidden="true">
                  /
                </span>
                {crumb.href ? (
                  <Link href={crumb.href} className="meta transition-colors hover:text-[#2d3e6e]">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="meta meta-strong">{crumb.label}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>

        <div className="mt-8 grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,360px)] lg:items-end lg:gap-14">
          <div>
            {section ? <p className="meta">{section}</p> : null}
            <h1 className="mt-3 text-[28px] font-semibold leading-[1.12] tracking-[-0.02em] text-[#2d3e6e] sm:text-4xl lg:text-[42px]">
              {title}
            </h1>
          </div>
          {description ? (
            <p className="max-w-md text-sm leading-relaxed text-[#4b5563] lg:pb-1">{description}</p>
          ) : null}
        </div>

        <div className="rule-road mt-8 w-full" aria-hidden="true" />
      </div>
    </header>
  );
};

export default PageHeader;
