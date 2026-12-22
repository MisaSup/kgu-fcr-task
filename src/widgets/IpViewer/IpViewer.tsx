import { useState } from "react";
import { getIpApi } from "../../entities/ip/api/getIpApi";
import Spinner from "../../shared/ui/Spinner/Spinner";
import styles from "./IpViewer.module.css";

const IpViewer = () => {
  const [ip, setIp] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleShowIp = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const loadedIp = await getIpApi();
      setIp(loadedIp);
    } catch {
      setIp(null);
      setError("Не удалось загрузить IP-адрес. Попробуйте ещё раз.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className={styles.ipViewer}>
      <div
        className={`${styles.result} ${error ? styles.resultError : ""}`}
        data-ip-result
      >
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
        data-ip-show
        disabled={isLoading}
        onClick={handleShowIp}
      >
        Показать мой IP
      </button>
    </section>
  );
};

export default IpViewer;
