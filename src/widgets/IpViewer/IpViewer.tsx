import { useState } from "react";
import { getIpApi } from "../../entities/ip/api/getIpApi";
import Spinner from "../../shared/ui/Spinner/Spinner";
import styles from "./IpViewer.module.css";

const IpViewer = () => {
  const [ip, setIp] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleShowIp = async () => {
    setLoading(true);
    setError("");
    setIp("");

    try {
      const result = await getIpApi();
      setIp(result);
    } catch {
      setError("Не удалось получить IP-адрес. Проверьте подключение к интернету.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className={styles.ipViewer}>
      <div className={styles.result}>
        {loading ? (
          <Spinner />
        ) : error ? (
          <span className={styles.error}>{error}</span>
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
        disabled={loading}
      >
        {loading ? "Загрузка..." : "Показать мой IP"}
      </button>
    </section>
  );
};

export default IpViewer;
