import { useState } from "react";
import { getIpApi } from "../../entities/ip/api/getIpApi";
import Spinner from "../../shared/ui/Spinner/Spinner";
import styles from "./IpViewer.module.css";

const IpViewer = () => {
  const [ip, setIp] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLoadIp = async () => {
    setLoading(true);
    setError(null);

    try {
      const value = await getIpApi();
      setIp(value);
    } catch {
      setIp(null);
      setError("Не удалось загрузить IP. Проверьте интернет и попробуйте снова.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className={styles.viewer}>
      <div className={`${styles.result} ${error ? styles.error : ""}`}>
        {loading ? (
          <Spinner />
        ) : error ? (
          error
        ) : ip ? (
          ip
        ) : (
          "Нажмите кнопку, чтобы узнать IP"
        )}
      </div>

      <button
        className={styles.button}
        type="button"
        onClick={handleLoadIp}
        disabled={loading}
      >
        Показать мой IP
      </button>
    </section>
  );
};

export default IpViewer;
