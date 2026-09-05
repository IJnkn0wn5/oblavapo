"use client";

import { useEffect, useState } from "react";
import styles from "./MapSearch.module.css";

type SearchResult = {
  place_id: number;
  display_name: string;
  lat: string;
  lon: string;
};

type MapSearchProps = {
  onSelectLocation: (latitude: number, longitude: number) => void;
};

export default function MapSearch({
    onSelectLocation, }: MapSearchProps) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const trimmedQuery = query.trim();

    if (!trimmedQuery) {
      setResults([]);
      return;
    }

    const timer = setTimeout(async () => {
      setLoading(true);

      try {
        const response = await fetch(
          `/api/geocoding?q=${encodeURIComponent(trimmedQuery)}`
        );

        const data: SearchResult[] = await response.json();

        console.log("Результаты поиска:", data);

        setResults(data);
      } catch (error) {
        console.error("Ошибка поиска:", error);
        setResults([]);
      } finally {
        setLoading(false);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [query]);

    function handleResultClick(result: SearchResult) {
        const latitude = Number(result.lat);
        const longitude = Number(result.lon);

        onSelectLocation(latitude, longitude);

        setQuery(result.display_name);
        setResults([]);
    }


  return (
    <div className={styles.search}>
      <input
        className={styles.searchInput}
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Поиск улицы или ориентира..."
      />

      {loading && (
        <div className={styles.loading}>
          Поиск...
        </div>
      )}

      {results.length > 0 && (
        <div className={styles.searchResults}>
          {results.map((result) => (
            <button
              key={result.place_id}
              type="button"
              className={styles.searchResult}
              onClick={() => handleResultClick(result)}
            >
              <span>{result.display_name}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}