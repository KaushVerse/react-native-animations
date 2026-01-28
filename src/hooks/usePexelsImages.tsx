import { useEffect, useState } from 'react';
import { API_KEY } from '../config';

/* ================= TYPES ================= */

interface PexelsPhoto {
  id: number;
  width: number;
  height: number;
  photographer: string;
  url: string;
  src: {
    original: string;
    large: string;
    medium: string;
    small: string;
  };
}

interface PexelsResponse {
  photos: PexelsPhoto[];
}

/* ================= CONFIG ================= */

const BASE_URL = 'https://api.pexels.com/v1/search';
const QUERY = 'nature';
const PER_PAGE = 20;

/* ================= HOOK ================= */

export const usePexelsImages = () => {
  const [images, setImages] = useState<PexelsPhoto[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState<number>(1);
  const [hasMore, setHasMore] = useState<boolean>(true);

  const fetchImages = async (
    pageNum: number = 1,
    isRefresh: boolean = false,
  ): Promise<void> => {
    try {
      setLoading(true);

      const url = `${BASE_URL}?query=${QUERY}&orientation=portrait&page=${pageNum}&per_page=${PER_PAGE}`;

      const response = await fetch(url, {
        headers: {
          Authorization: API_KEY,
        },
      });

      if (!response.ok) {
        throw new Error(`API Error: ${response.status}`);
      }

      const data: PexelsResponse = await response.json();

      setImages(prev =>
        isRefresh || pageNum === 1 ? data.photos : [...prev, ...data.photos],
      );

      setPage(pageNum);
      setHasMore(data.photos.length === PER_PAGE);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  /* ========= ACTIONS ========= */

  const refreshImages = async (): Promise<void> => {
    await fetchImages(1, true);
  };

  const loadMoreImages = async (): Promise<void> => {
    if (!loading && hasMore) {
      await fetchImages(page + 1);
    }
  };

  /* ========= INIT ========= */

  useEffect(() => {
    fetchImages(1, true);
  }, []);

  return {
    images,
    loading,
    error,
    hasMore,
    refreshImages,
    loadMoreImages,
  };
};
