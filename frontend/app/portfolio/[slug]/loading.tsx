export default function Loading() {
  return (
    <div className="container-zs py-28">
      <div className="animate-pulse space-y-4">
        <div className="h-8 w-40 bg-muted rounded" />
        <div className="h-64 bg-muted rounded-lg" />
        <div className="h-6 w-64 bg-muted rounded" />
        <div className="h-6 w-full bg-muted rounded" />
      </div>
    </div>
  );
}
