import Library from './pages/Library'
import Sprig from './components/Sprig'
import styles from './App.module.css'

function App() {
  return (
    <div className={styles.page}>
      <Sprig className={`${styles.sprig} ${styles.spigTopLeft}`} />
      <Sprig className={`${styles.sprig} ${styles.spigBottomRight}`} rotate={180} mirrored />
      <Library />
    </div>
  )
}

export default App