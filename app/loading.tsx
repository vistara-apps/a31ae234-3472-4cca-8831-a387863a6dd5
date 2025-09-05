export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <div className="w-16 h-16 border-4 border-purple-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
        <h2 className="text-xl font-semibold mb-2">Loading Pocket Ally</h2>
        <p className="text-gray-300">Preparing your legal rights guide...</p>
      </div>
    </div>
  );
}
