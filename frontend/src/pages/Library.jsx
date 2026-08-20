import { useEffect, useState } from 'react'
import { surveyBooks } from '../services/books'
import Search from '../components/Search'
import BookCard from '../components/BookCard'
import Pager from '../components/Pager'
import SurveyNote from '../components/SurveyNote'
import styles from './Library.module.css'

const FAILURES = {
  network: ['Survey interrupted', 'The book service could not be reached. Confirm the catalogue is running, then try again.'],
  'bad-query': ['Invalid entry', 'The terms you entered were rejected by the catalogue.'],
  external: ['External service unavailable', 'A distant book service failed to respond. The survey may be resumed shortly.'],
  server: ['Survey interrupted', 'The book service returned an unexpected error.'],
}

function Library() {
  const [term, setTerm] = useState('')
  const [query, setQuery] = useState('')
  const [page, setPage] = useState(1)
  const [attempt, setAttempt] = useState(0)
  const [books, setBooks] = useState([])
  const [pagination, setPagination] = useState(null)
  const [status, setStatus] = useState('idle')
  const [failure, setFailure] = useState(null)
  const [fetching, setFetching] = useState(false)
  const [tooShort, setTooShort] = useState(false)

  useEffect(() => {
    if (!query) return

    const controller = new AbortController()

    surveyBooks(query, page, controller.signal)
      .then((result) => {
        setBooks(result.data)
        setPagination(result.pagination)
        setStatus(result.data.length ? 'ready' : 'empty')
      })
      .catch((err) => {
        if (err.name === 'AbortError') return
        setFailure(err.message)
        setStatus('error')
      })
      .finally(() => setFetching(false))

    return () => controller.abort()
  }, [query, page, attempt])

  function submit(e) {
    e.preventDefault()
    const cleaned = term.trim()
    if (cleaned.length < 2) {
      setTooShort(true)
      return
    }
    setTooShort(false)
    setBooks([])
    setStatus('loading')
    setFetching(true)
    setQuery(cleaned)
    setPage(1)
    setAttempt((n) => n + 1)
  }

  function retry() {
    setFetching(true)
    setStatus('loading')
    setAttempt((n) => n + 1)
  }

  function toPage(next) {
    const last = pagination ? Math.ceil(pagination.total / pagination.limit) : 1
    if (next < 1 || next > last) return
    setFetching(true)
    setPage(next)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const totalPages = pagination ? Math.ceil(pagination.total / pagination.limit) : 1

  return (
    <main className={styles.main}>
      <header className={styles.cover}>
        <div className={styles.coverTop}>
          <span>Field note Nº 07</span>
          <span>Folio I — General Survey</span>
        </div>

        <h1 className={styles.title}>
          Herbarium <em>of</em> Books
        </h1>
        <p className={styles.subtitle}>A field journal for cataloguing discovered books.</p>

        <div className={styles.ornament}>
          <span className={styles.ornamentLine} />
          <svg className={styles.ornamentLeaf} viewBox="0 0 24 24" aria-hidden="true">
            <path
              d="M3 21 C 4 12 9 5 21 3 C 18 14 12 20 3 21 Z"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.2"
            />
            <path
              d="M7 17 C 11 12 14 8 18 5"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.9"
              strokeDasharray="1.6 1.6"
            />
          </svg>
          <span className={styles.ornamentLine} />
        </div>

        <Search term={term} onTermChange={setTerm} onSubmit={submit} tooShort={tooShort} />
      </header>

      {status === 'idle' && (
        <SurveyNote
          label="Awaiting survey"
          message="Enter a title, author or subject in the ledger above to begin cataloguing."
        />
      )}

      {status === 'loading' && <SurveyNote tone="loading" />}

      {status === 'empty' && (
        <SurveyNote
          tone="empty"
          label="No specimens found"
          message={`This survey of “${query}” produced no matching records. Try another title, author or subject.`}
        />
      )}

      {status === 'error' && (
        <SurveyNote
          tone="error"
          label={FAILURES[failure]?.[0] ?? 'Survey interrupted'}
          message={FAILURES[failure]?.[1] ?? 'The book service returned an unexpected error.'}
          action={{ label: 'Retry survey', onClick: retry }}
        />
      )}

      {status === 'ready' && pagination && (
        <section className={styles.results}>
          <div className={styles.resultsLabel}>
            <span>Survey results</span>
            <span className={styles.resultsCount}>
              {fetching
                ? 'Taking readings…'
                : `${pagination.total.toLocaleString('en-US')} records found`}
            </span>
          </div>
          <div className={`${styles.grid} ${fetching ? styles.busy : ''}`}>
            {books.map((book, index) => (
              <BookCard key={book.id} book={book} index={index} />
            ))}
          </div>
          <Pager
            page={page}
            totalPages={totalPages}
            hasNext={pagination.hasNextPage}
            onPrev={() => toPage(page - 1)}
            onNext={() => toPage(page + 1)}
          />
        </section>
      )}

      <footer className={styles.colophon}>
        <span className={styles.ornamentLine} />
        <p>End of field note. The catalogue grows quiet until the next survey.</p>
        <span className={styles.ornamentLine} />
      </footer>
    </main>
  )
}

export default Library