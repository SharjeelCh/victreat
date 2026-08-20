import { searchBooks } from "./openLibraryService.js";
import { getRating } from "./googleBooksService.js";
import normalizeBook from "../utils/normalizeBook.js";
import { getCached, setCached } from "../utils/cache.js";

export async function getBooks(query, page, limit) {
  const key = `books:${query.toLowerCase()}:${page}:${limit}`;
  const cached = getCached(key);

  if (cached) return cached;

  const result = await searchBooks(query, page, limit);
  const books = result.docs.map(normalizeBook);

  await Promise.all(books.map(async book => {
    try {
      book.rating = await getRating(book);
    } catch {
      book.rating = {
        average: null,
        count: 0,
        source: "Google Books"
      };
    }
  }));

  const data = {
    data: books,
    pagination: {
      page,
      limit,
      total: result.total,
      hasNextPage: page * limit < result.total
    }
  };

  setCached(key, data);
  return data;
}