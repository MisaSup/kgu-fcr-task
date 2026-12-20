import styles from "./IpViewer.module.css";
import { useState } from "react";
import { Spinner } from "../../shared/ui/Spinner/Spinner";
import { getIpApi } from "../../entities/ip/api/getIpApi";
export function IpViewer() {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("Внешний адрес сети");
  async function load() {
    setLoading(true);
    try {
      setMessage(await getIpApi());
    } catch {
      setMessage("Не удалось узнать IP. Попробуйте ещё раз.");
    } finally {
      setLoading(false);
    }
  }
  return (
    <section className={styles.panel}>
      <h1>Мой IP</h1>
      <output>{loading ? <Spinner /> : message}</output>
      <button disabled={loading} onClick={load}>
        Показать мой IP
      </button>
    </section>
  );
}
