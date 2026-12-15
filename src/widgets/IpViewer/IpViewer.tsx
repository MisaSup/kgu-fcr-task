import { useState } from "react";
import { getIpApi } from "../../entities/ip/api/getIpApi";
import Spinner from "../../shared/ui/Spinner/Spinner";
import styles from "./IpViewer.module.css";

const IpViewer = () => {
  const [ip, setIp] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleShowIp = async (): Promise<void> => {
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

  const renderContent = () => {
    if (isLoading) {
      return <Spinner />;
    }

    if (error) {
      return error;
    }

    return ip ?? "IP ещё не загружен";
  };

  return (
    <section className={styles.ipViewer}>
      <div
        className={`${styles.result} ${error ? styles.resultError : ""}`.trim()}
      >
        {renderContent()}
      </div>
      <button
        className={styles.button}
        type="button"
        onClick={handleShowIp}
        disabled={isLoading}
      >
        Показать мой IP
      </button>
    </section>
  );
};

export default IpViewer;
