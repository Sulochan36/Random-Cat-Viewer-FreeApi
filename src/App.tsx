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
    <div className="relative min-h-screen bg-linear-to-br from-indigo-100 via-white to-cyan-100 flex flex-col items-center justify-center px-4 py-10">

      {cat && (
        <div
          className="absolute inset-0 bg-cover bg-center opacity-25 blur-sm"
          style={{
            backgroundImage: `url(${cat.image})`,
          }}
        />
      )}

      <div className="relative z-10 flex flex-col items-center">
        {/* Title */}
        <h1 className="text-3xl md:text-4xl font-bold text-gray-800 tracking-tight mb-6 text-center">
          Random Cat Viewer
        </h1>

        {/* Button */}
        <button
          onClick={getCat}
          disabled={loading}
          className="group flex items-center justify-center text-white text-[18px] leading-none min-w-35 max-w-full p-0.75 rounded-lg cursor-pointer select-none transition-all duration-300 bg-[linear-gradient(144deg,#af40ff,#5b42f3_50%,#00ddeb)] shadow-[0_15px_30px_-5px_rgba(151,65,252,0.2)] active:scale-90 mb-10"
        >
          <span
            className="w-full h-full bg-[rgb(5,6,45)] px-6 py-4 rounded-mdtransition-all duration-300
    group-hover:bg-transparent"
          >
            {loading ? "Loading..." : "Get Random Cat"}
          </span>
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

      
    </div>
  );
}

export default App;