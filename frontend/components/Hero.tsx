export default function Hero() {
  return (
    <main className="min-h-screen bg-slate-950 flex flex-col items-center justify-center text-white px-6">
      <h1 className="text-6xl font-extrabold text-green-500">
        🌿 LeafLens AI
      </h1>

      <p className="mt-6 text-xl text-gray-300">
        Snap. Detect. Protect.
      </p>

      <p className="mt-3 text-center text-gray-400 max-w-xl">
        AI-powered plant disease detection for farmers and gardeners.
      </p>

      <button className="mt-10 rounded-xl bg-green-600 px-8 py-4 text-lg font-semibold hover:bg-green-700 transition">
        Upload Leaf
      </button>
    </main>
  );
}