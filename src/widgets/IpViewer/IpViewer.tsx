
import { useState } from "react";
import Spinner from "../../shared/ui/Spinner/Spinner";
import getIpApi from "../../entities/ip/api/getIpApi";
import styles from "./IpViewer.module.css";

const IpViewer = () => {
  const [ip, setIp] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleShowIp = async () => {
    setIsLoading(true);
    setError("");
    setIp("");

    try {
      const result = await getIpApi();
      setIp(result);
    } catch {
      setError("Не удалось получить IP-адрес. Попробуйте ещё раз.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className={styles.ipViewer}>
      <div
        className={`${styles.result} ${error ? styles.resultError : ""}`}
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
        onClick={handleShowIp}
        disabled={isLoading}
      >
        {isLoading ? "Загрузка..." : "Показать мой IP"}
      </button>
    </section>
  );
};

export default IpViewer;
