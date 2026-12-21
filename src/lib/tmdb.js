const BASE_URL = "https://api.themoviedb.org/3";
const API_KEY = import.meta.env.VITE_TMDB_KEY;

export async function tmdb(path, params = {}) {
  const query = new URLSearchParams({
    api_key: API_KEY,
    language: "id-ID",
    ...params,
  });
  const res = await fetch(`${BASE_URL}/${path}?${query}`);
  if (!res.ok) throw new Error(`TMDB error ${res.status}`);
  return res.json();
}
