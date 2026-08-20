function getIsbn(doc) {
  const isbns = doc.isbn || [];
  return isbns.find(isbn => isbn.length === 13) || isbns[0] || null;
}

export default function normalizeBook(doc) {
  const authors = [...new Set(doc.author_name || [])];

  return {
    id: doc.key,
    title: doc.title || "Untitled",
    authors,
    publishedYear: doc.first_publish_year || null,
    coverUrl: doc.cover_i
      ? `https://covers.openlibrary.org/b/id/${doc.cover_i}-M.jpg`
      : null,
    isbn: getIsbn(doc),
    rating: {
      average: null,
      count: 0,
      source: "Google Books"
    }
  };
}