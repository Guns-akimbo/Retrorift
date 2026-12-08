// Placeholder layouts shown while a page loads (used by loading.tsx files).

export function ProductGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div className="mt-6 grid grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-3 lg:grid-cols-4">
      {Array.from({ length: count }, (_, i) => (
        <div key={i}>
          <div className="skeleton aspect-[280/348] !rounded-none" />
          <div className="skeleton mt-3 h-4 w-3/4" />
          <div className="skeleton mt-2 h-5 w-1/3" />
        </div>
      ))}
    </div>
  );
}

export function PageSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading"
      className="mx-auto max-w-[1600px] px-4 pt-8 pb-20 md:px-[60px] md:pt-10"
    >
      <div className="skeleton h-9 w-56" />
      <div className="skeleton mt-3 h-4 w-80 max-w-full" />
      <div className="mt-5 flex gap-2">
        {[64, 72, 80, 72].map((w, i) => (
          <div key={i} className="skeleton h-10 !rounded-full" style={{ width: w }} />
        ))}
      </div>
      <ProductGridSkeleton />
    </div>
  );
}

export function ProductDetailSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading"
      className="mx-auto grid max-w-[1600px] gap-8 px-4 pt-8 md:px-[60px] lg:grid-cols-[minmax(0,1fr)_420px] lg:gap-14 xl:grid-cols-[minmax(0,1fr)_480px] xl:gap-20"
    >
      <div className="skeleton aspect-[4/5] !rounded-none" />
      <div>
        <div className="skeleton h-4 w-20" />
        <div className="skeleton mt-3 h-8 w-3/4" />
        <div className="skeleton mt-3 h-6 w-28" />
        <div className="mt-8 flex gap-2">
          {Array.from({ length: 4 }, (_, i) => (
            <div key={i} className="skeleton size-9 !rounded-full" />
          ))}
        </div>
        <div className="mt-6 grid grid-cols-5 gap-2">
          {Array.from({ length: 5 }, (_, i) => (
            <div key={i} className="skeleton h-10" />
          ))}
        </div>
        <div className="skeleton mt-6 h-11" />
        <div className="skeleton mt-2 h-11" />
      </div>
    </div>
  );
}

export function ArticleSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading"
      className="mx-auto max-w-[900px] px-4 pt-10 pb-20 md:px-[60px]"
    >
      <div className="skeleton h-4 w-24" />
      <div className="skeleton mt-4 h-10 w-full" />
      <div className="skeleton mt-2 h-10 w-2/3" />
      <div className="skeleton mt-8 aspect-[16/9] w-full" />
      {Array.from({ length: 6 }, (_, i) => (
        <div key={i} className="skeleton mt-3 h-4" style={{ width: `${90 - (i % 3) * 12}%` }} />
      ))}
    </div>
  );
}
