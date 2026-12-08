/** Page title bar: display title, optional context line and actions. */
export function AdminHeader({
  title,
  description,
  actions,
}: {
  title: string;
  description?: React.ReactNode;
  actions?: React.ReactNode;
}) {
  return (
    <header className="flex flex-wrap items-end justify-between gap-4 px-4 pt-6 md:px-8 md:pt-9">
      <div className="min-w-0">
        <h1 className="font-display text-[20px] leading-tight font-bold text-[#16121f] md:text-[26px]">
          {title}
        </h1>
        {description && <p className="mt-1 text-sm text-[#5c5668]">{description}</p>}
      </div>
      {actions && <div className="flex items-center gap-2">{actions}</div>}
    </header>
  );
}

export function AdminBody({ children }: { children: React.ReactNode }) {
  return <div className="px-4 pt-6 pb-16 md:px-8 md:pt-7">{children}</div>;
}

/** White card used across the back office. */
export function Panel({
  title,
  action,
  children,
  className = "",
}: {
  title?: React.ReactNode;
  action?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={`rounded-2xl border border-[#ede9f3] bg-white ${className}`}>
      {(title || action) && (
        <div className="flex items-center justify-between gap-3 px-5 pt-5">
          {title && <h2 className="text-base font-medium text-[#16121f]">{title}</h2>}
          {action}
        </div>
      )}
      {children}
    </section>
  );
}
