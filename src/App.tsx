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
    } catch (err) {
      setError("Something went wrong 😿");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getCat();
  }, []);

  return (
    <div className="app">
      <h1>🐱 Random Cat Viewer</h1>

      <button onClick={getCat} disabled={loading}>
        {loading ? "Loading..." : "Get Random Cat"}
      </button>

      {error && <p className="error">{error}</p>}

      {cat && !loading && <CatCard cat={cat} />}
    </div>
  );
}

export default App;