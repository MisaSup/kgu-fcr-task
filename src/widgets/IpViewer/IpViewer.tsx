import { useState } from "react";
import { Spinner } from "../../shared/ui/Spinner/Spinner";
import styles from "./IpViewer.module.css";

type IpResponse = { ip: string };

export function IpViewer() {
  const [ip, setIp] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleFetchIp() {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch("https://api.ipify.org?format=json");
      if (!response.ok) {
        throw new Error(`HTTP `);
      }
      const data = (await response.json()) as IpResponse;
      setIp(data.ip);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Ошибка загрузки IP");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className={styles.viewer}>
      <button className={styles.button} type="button" onClick={handleFetchIp} disabled={loading}>
        Показать IP
      </button>

      {loading && (
        <div className={styles.status}>
          <Spinner />
          <span>Загрузка...</span>
        </div>
      )}

      {error && <p className={styles.error}>Ошибка: {error}</p>}
      {ip && !loading && <p>Ваш IP: <strong>{ip}</strong></p>}
    </section>
  );
}