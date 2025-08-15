import { useEffect, useState } from "react";

export function useYoutubeSpotlight(name?: string) {
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [isLoading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const key = import.meta.env.VITE_YOUTUBE_KEY;
    if (!name || !key) return;

    const q = `${name} champion spotlight`;

    async function run() {
      try {
        setLoading(true);
        setError(null);
        const res = await fetch( `https://www.googleapis.com/youtube/v3/search?q=${q}&key=${key}`)
        const data = await res.json();
        setVideoUrl(data.items?.[0]?.id?.videoId);
      } finally {
        setLoading(false);
      }
    }
    run();
  }, [name]);

  return { videoUrl, isLoading, error };
}