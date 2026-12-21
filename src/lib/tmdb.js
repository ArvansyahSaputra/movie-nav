const BASE_URL = "https://api.themoviedb.org/3";
const TOKEN = import.meta.env.VITE_TMDB_TOKEN;

export async function tmdb(path, params = {}) {
  const query = new URLSearchParams({ language: "id-ID", ...params });
  const res = await fetch(`${BASE_URL}/${path}?${query}`, {
    headers: {
      Authorization: `Bearer ${TOKEN}`,
      accept: "application/json",
    },
  });
  if (!res.ok) throw new Error(`TMDB error ${res.status}`);
  return res.json();
}
