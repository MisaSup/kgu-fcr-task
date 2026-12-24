import type { FC } from "react";
import styles from "./Spinner.module.css";

const Spinner: FC = () => {
  return (
    <span className={styles.spinner} role="status" aria-label="Загрузка">
      <span className={styles.circle}></span>
    </span>
  );
};

export default Spinner;
