import { useEffect, useState } from "react";
import { fetchRandomCat } from "./services/catService";
import type { Cat } from "./types/cat";
import CatCard from "./components/CatCard";

function App() {
  const [cat, setCat] = useState<Cat | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const getCat = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await fetchRandomCat();
      setCat(data);
    } catch {
      setError("Something went wrong 😿");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getCat();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-white to-cyan-100 flex flex-col items-center justify-center px-4 py-10">

      {/* Title */}
      <h1 className="text-3xl md:text-4xl font-bold text-gray-800 tracking-tight mb-6 text-center">
        🐱 Random Cat Viewer
      </h1>

      {/* Button */}
      <button
        onClick={getCat}
        disabled={loading}
        className="mb-8 px-6 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-medium shadow-sm hover:bg-indigo-700 hover:shadow-md active:scale-95 transition-all duration-200 disabled:opacity-50"
      >
        {loading ? "Loading..." : "Get Random Cat"}
      </button>

      {/* Error */}
      {error && (
        <p className="text-red-500 text-sm mb-4">
          {error}
        </p>
      )}

      {/* Card */}
      {cat && !loading && <CatCard cat={cat} />}
    </div>
  );
}

export default App;