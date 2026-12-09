import { useState } from "react";
import { getIpApi } from "../../entities/ip/api/getIpApi";
import Spinner from "../../shared/ui/Spinner/Spinner";
import styles from "./IpViewer.module.css";

const IpViewer = () => {
  const [ip, setIp] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleLoadIp = async (): Promise<void> => {
    setIsLoading(true);
    setError(null);

    try {
      const fetchedIp = await getIpApi();
      setIp(fetchedIp);
    } catch (err: unknown) {
      setError(
        err instanceof Error
          ? `Ошибка загрузки IP: ${err.message}`
          : "Не удалось загрузить IP. Попробуйте позже."
      );
    } finally {
      setIsLoading(false);
    }
  };

  const resultClassName = error
    ? `${styles.result} ${styles.resultError}`
    : styles.result;

  return (
    <section className={styles.ipViewer}>
      <div className={resultClassName}>
        {isLoading ? (
          <Spinner />
        ) : error ? (
          error
        ) : ip ? (
          ip
        ) : (
          "IP ещё не загружен"
        )}
      </div>
      <button
        className={styles.button}
        type="button"
        onClick={handleLoadIp}
        disabled={isLoading}
      >
        Показать мой IP
      </button>
    </section>
  );
};

export default IpViewer;
