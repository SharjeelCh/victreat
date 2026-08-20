import styles from './BookCard.module.css'

function Cover({ coverUrl, title }) {
  if (coverUrl) {
    return (
      <img
        className={styles.coverImage}
        src={coverUrl}
        alt={`Cover of ${title}`}
        loading="lazy"
      />
    )
  }

  return (
    <div className={styles.coverBlank}>
      <svg className={styles.coverLeaf} viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M3 21 C 4 12 9 5 21 3 C 18 14 12 20 3 21 Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.1"
        />
        <path
          d="M7 17 C 11 12 14 8 18 5"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.8"
          strokeDasharray="1.6 1.6"
        />
      </svg>
      <span>Cover unrecorded</span>
    </div>
  )
}

function Rating({ rating }) {
  return (
    <div className={styles.rating}>
      <span className={styles.fieldLabel}>Rating</span>
      {rating.average == null ? (
        <span className={styles.ratingUnrecorded}>Not recorded</span>
      ) : (
        <>
          <span className={styles.ratingValue}>
            <span className={styles.ratingStar} aria-hidden="true">
              ★
            </span>
            {rating.average}
          </span>
          <span className={styles.ratingMeta}>
            {(rating.count ?? 0).toLocaleString('en-US')} observations · {rating.source}
          </span>
        </>
      )}
    </div>
  )
}

function BookCard({ book, index }) {
  const rating = book.rating ?? { average: null, count: 0, source: 'Google Books' }
  const authors = book.authors?.length ? book.authors.join(', ') : 'Author unrecorded'
  const year = book.publishedYear ?? 'N.D.'
  const number = String(index + 1).padStart(3, '0')

  return (
    <article className={styles.card}>
      <div className={styles.cover}>
        <Cover coverUrl={book.coverUrl} title={book.title} />
      </div>
      <div className={styles.body}>
        <p className={styles.specimen}>
          Field specimen <span className={styles.specimenNo}>№ {number}</span>
        </p>
        <h3 className={styles.title}>{book.title}</h3>
        <p className={styles.authors}>{authors}</p>
        <p className={styles.year}>{year}</p>
        <Rating rating={rating} />
      </div>
    </article>
  )
}

export default BookCard