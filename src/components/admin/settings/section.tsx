/** A titled settings block: explanation on the left, fields on the right (stacked on phones). */
export function Section({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="grid gap-4 rounded-2xl border border-[#ede9f3] bg-white p-5 md:grid-cols-[220px_minmax(0,1fr)] md:gap-8 md:p-6">
      <div>
        <h2 className="text-base font-medium">{title}</h2>
        {description && <p className="mt-1 text-sm text-[#5c5668]">{description}</p>}
      </div>
      <div className="min-w-0 space-y-4">{children}</div>
    </section>
  );
}
