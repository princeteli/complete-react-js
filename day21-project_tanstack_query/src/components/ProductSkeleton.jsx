
const ProductSkeleton = () => {
  return (
    <div className="w-full max-w-sm overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900">

      {/* Image Skeleton */}
      <div className="h-64 animate-pulse bg-zinc-800" />

      {/* Content Skeleton */}
      <div className="space-y-4 p-5">

        {/* Brand & Category */}
        <div className="flex justify-between">
          <div className="h-4 w-16 animate-pulse rounded bg-zinc-800" />
          <div className="h-5 w-20 animate-pulse rounded bg-zinc-800" />
        </div>

        {/* Title */}
        <div className="h-6 w-3/4 animate-pulse rounded bg-zinc-800" />

        {/* Description */}
        <div className="space-y-2">
          <div className="h-3 w-full animate-pulse rounded bg-zinc-800" />
          <div className="h-3 w-full animate-pulse rounded bg-zinc-800" />
          <div className="h-3 w-2/3 animate-pulse rounded bg-zinc-800" />
        </div>

        {/* Rating */}
        <div className="h-4 w-28 animate-pulse rounded bg-zinc-800" />

        {/* Price */}
        <div className="flex gap-3">
          <div className="h-7 w-20 animate-pulse rounded bg-zinc-800" />
          <div className="h-5 w-14 animate-pulse rounded bg-zinc-800" />
        </div>

        {/* Shipping */}
        <div className="h-4 w-40 animate-pulse rounded bg-zinc-800" />

        {/* Button */}
        <div className="h-12 w-full animate-pulse rounded-xl bg-zinc-800" />

      </div>
    </div>
  );
};

export default ProductSkeleton;
