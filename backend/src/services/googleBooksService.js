import config from "../../config/env.js";

function getQuery(book) {
  if (book.isbn) return `isbn:${book.isbn}`;

  const author = book.authors[0] || "";
  return `intitle:${book.title} inauthor:${author}`;
}

export async function getRating(book) {
  const params = new URLSearchParams({
    q: getQuery(book),
    maxResults: "5"
  });

  if (config.googleBooksApiKey) {
    params.set("key", config.googleBooksApiKey);
  }

  const response = await fetch(`${config.googleBooksUrl}/books/v1/volumes?${params}`, {
    signal: AbortSignal.timeout(8000)
  });

  if (!response.ok) {
    throw new Error(`Google Books returned ${response.status}`);
  }

  const data = await response.json();
  const item = data.items?.find(({ volumeInfo }) =>
    volumeInfo?.averageRating || volumeInfo?.ratingsCount
  ) || data.items?.[0];
  const info = item?.volumeInfo;

  return {
    average: info?.averageRating ?? null,
    count: info?.ratingsCount ?? 0,
    source: "Google Books"
  };
}