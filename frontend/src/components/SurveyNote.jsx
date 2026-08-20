import styles from './SurveyNote.module.css'

const LOADING = {
  label: 'Observation in progress',
  message: 'Surveying the catalogue…',
}

function Emblem({ tone }) {
  const kind = tone ? `emblem${tone[0].toUpperCase()}${tone.slice(1)}` : 'emblemIdle'

  return (
    <svg className={styles[kind]} viewBox="0 0 24 24" aria-hidden="true">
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
  )
}

function SurveyNote({ tone, label, message, action }) {
  const body = tone === 'loading' ? LOADING : { label, message }
  const toneClass = tone ?? 'idle'

  return (
    <section className={`${styles.note} ${styles[toneClass]}`}>
      <Emblem tone={tone} />
      <p className={styles.label}>{body.label}</p>
      <p className={styles.message}>{body.message}</p>
      {tone === 'loading' && (
        <span className={styles.dots} aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
      )}
      {tone === 'error' && action && (
        <button className={styles.retry} type="button" onClick={action.onClick}>
          {action.label}
        </button>
      )}
    </section>
  )
}

export default SurveyNote