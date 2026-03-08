export default function Loading() {
  return (
    <main className="p-8 animate-pulse">
      <h1 className="text-3xl font-bold mb-6">Loading Posts...</h1>

      <div className="space-y-4">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="p-4 border rounded-lg bg-gray-200">
            <div className="h-4 bg-gray-300 rounded w-3/4 mb-2"></div>
            <div className="h-3 bg-gray-300 rounded w-full"></div>
          </div>
        ))}
      </div>
    </main>
  );
}