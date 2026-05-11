// Reusable skeleton primitives
export function SkeletonBox({ className = '' }) {
  return <div className={`skeleton ${className}`} />;
}

export function ProductCardSkeleton() {
  return (
    <div className="card overflow-hidden animate-pulse">
      <SkeletonBox className="aspect-square w-full rounded-none" />
      <div className="p-5 space-y-3">
        <SkeletonBox className="h-3 w-1/3 rounded-full" />
        <SkeletonBox className="h-5 w-3/4 rounded-full" />
        <SkeletonBox className="h-4 w-1/2 rounded-full" />
        <div className="flex justify-between items-center pt-1">
          <SkeletonBox className="h-6 w-20 rounded-full" />
          <SkeletonBox className="h-10 w-10 rounded-xl" />
        </div>
      </div>
    </div>
  );
}

export function ProductDetailSkeleton() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 animate-pulse">
      <SkeletonBox className="aspect-square rounded-3xl" />
      <div className="space-y-6">
        <SkeletonBox className="h-4 w-24 rounded-full" />
        <SkeletonBox className="h-12 w-3/4 rounded-xl" />
        <SkeletonBox className="h-8 w-1/3 rounded-full" />
        <SkeletonBox className="h-24 w-full rounded-xl" />
        <SkeletonBox className="h-14 w-full rounded-xl" />
      </div>
    </div>
  );
}
