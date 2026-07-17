export default function SkeletonCard() {
  return (
    <div className="card-egypt p-4 space-y-3">
      <div className="skeleton h-48 w-full" />
      <div className="skeleton h-4 w-3/4" />
      <div className="skeleton h-3 w-full" />
      <div className="skeleton h-3 w-2/3" />
      <div className="flex gap-2 mt-4">
        <div className="skeleton h-8 w-24" />
        <div className="skeleton h-8 w-20" />
      </div>
    </div>
  );
}
