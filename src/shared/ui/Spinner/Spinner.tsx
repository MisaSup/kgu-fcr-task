import styles from "./Spinner.module.css";

export default function Spinner() {
  return (
    <span className={styles.spinner} role="status" aria-label="Загрузка">
      <span className={styles.spinner__circle} />
    </span>
  );
}
