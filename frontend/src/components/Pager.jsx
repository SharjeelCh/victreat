import styles from './Pager.module.css'

function Pager({ page, totalPages, hasNext, onPrev, onNext }) {
  const pagePad = String(page).padStart(2, '0')
  const totalPad = String(totalPages).padStart(2, '0')

  return (
    <nav className={styles.pager} aria-label="Survey pages">
      <button
        className={styles.button}
        type="button"
        onClick={onPrev}
        disabled={page <= 1}
      >
        ← Previous
      </button>
      <span className={styles.position}>
        Page {pagePad} / {totalPad}
      </span>
      <button
        className={styles.button}
        type="button"
        onClick={onNext}
        disabled={!hasNext}
      >
        Next →
      </button>
    </nav>
  )
}

export default Pager