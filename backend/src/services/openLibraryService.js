const url = "https://openlibrary.org/search.json";

export async function searchBooks(query, page, limit) {
  const params = new URLSearchParams({
    q: query,
    page: String(page),
    limit: String(limit),
    fields: "key,title,author_name,first_publish_year,cover_i,isbn"
  });

  const response = await fetch(`${url}?${params}`, {
    signal: AbortSignal.timeout(8000)
  });

  if (!response.ok) {
    throw new Error(`Open Library returned ${response.status}`);
  }

  const data = await response.json();
  return { docs: data.docs || [], total: data.numFound || 0 };
}