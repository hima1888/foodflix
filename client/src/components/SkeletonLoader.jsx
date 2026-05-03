export default function SkeletonLoader({ count = 4 }) {
  return (
    <div className="flex gap-5 overflow-hidden px-1">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="min-w-[280px] rounded-2xl overflow-hidden bg-white dark:bg-white/5 border border-gray-100 dark:border-white/10">
          <div className="skeleton h-48 w-full rounded-none" />
          <div className="p-4 space-y-3">
            <div className="skeleton h-4 w-3/4 rounded-lg" />
            <div className="skeleton h-3 w-full rounded-lg" />
            <div className="flex justify-between">
              <div className="skeleton h-3 w-16 rounded-lg" />
              <div className="skeleton h-8 w-8 rounded-xl" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
