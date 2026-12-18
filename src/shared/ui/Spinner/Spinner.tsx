import styles from "./Spinner.module.css";

function Spinner() {
  return (
    <span className={styles.spinner} role="status" aria-label="Загрузка">
      <span className={styles.circle} />
    </span>
  );
}

export default Spinner;