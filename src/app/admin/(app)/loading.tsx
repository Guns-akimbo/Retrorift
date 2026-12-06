export default function Loading() {
  return (
    <div role="status" aria-label="Loading" className="px-4 pt-6 md:px-8 md:pt-9">
      <div className="skeleton h-8 w-48" />
      <div className="skeleton mt-2 h-4 w-72 max-w-full" />
      <div className="mt-7 grid grid-cols-2 gap-3 md:gap-4 xl:grid-cols-4">
        {Array.from({ length: 4 }, (_, i) => (
          <div key={i} className="skeleton h-28 !rounded-2xl" />
        ))}
      </div>
      <div className="skeleton mt-4 h-72 !rounded-2xl" />
    </div>
  );
}
