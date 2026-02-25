import styles from './CardAtivo.module.css'

export function CardAtivo({ titulo, children }) {
  return (
    <div className={styles.card}>
      <h3 className={styles.titulo}>{titulo}</h3>
      {children}
    </div>
  )
}