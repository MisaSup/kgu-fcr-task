import styles from "./Spinner.module.css";

interface SpinnerProps {
  label?: string;
}

export const Spinner = ({ label = "Загрузка" }: SpinnerProps) => {
  return (
    <span className={styles.spinner} role="status" aria-label={label}>
      <span className={styles.circle} />
    </span>
  );
};
