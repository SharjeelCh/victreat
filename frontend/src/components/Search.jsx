import styles from './Search.module.css'

function Search({ term, onTermChange, onSubmit, tooShort }) {
  return (
    <form className={styles.form} onSubmit={onSubmit}>
      <label className={styles.label} htmlFor="book-search">
        Search the catalogue
      </label>
      <div className={styles.row}>
        <input
          id="book-search"
          className={styles.input}
          type="text"
          value={term}
          onChange={(e) => onTermChange(e.target.value)}
          placeholder="title, author or subject…"
          maxLength={100}
          autoComplete="off"
        />
        <button className={styles.button} type="submit">
          Survey
        </button>
      </div>
      {tooShort && (
        <p className={styles.warning}>
          Entry too short — at least two characters are required.
        </p>
      )}
    </form>
  )
}

export default Search