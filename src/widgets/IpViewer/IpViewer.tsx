import { useState } from "react";
import { getIpApi } from "../../entities/ip/api/getIpApi";
import { Spinner } from "../../shared/ui/Spinner/Spinner";
import styles from "./IpViewer.module.css";

type Status = "idle" | "loading" | "success" | "error";

export function IpViewer() {
  const [status, setStatus] = useState<Status>("idle");
  const [ip, setIp] = useState<string>("");
  const [errorMessage, setErrorMessage] = useState<string>("");

  const handleShowIp = async () => {
    setStatus("loading");
    setErrorMessage("");

    try {
      const receivedIp = await getIpApi();
      setIp(receivedIp);
      setStatus("success");
    } catch {
      setErrorMessage("Не удалось получить IP-адрес. Проверьте подключение к сети.");
      setStatus("error");
    }
  };

  const resultClassName =
    status === "error" ? `${styles.result} ${styles.resultError}` : styles.result;

  return (
    <section className={styles.viewer}>
      <div className={resultClassName}>
        {status === "idle" && "IP ещё не загружен"}
        {status === "loading" && <Spinner />}
        {status === "success" && ip}
        {status === "error" && errorMessage}
      </div>
      <button
        className={styles.button}
        type="button"
        onClick={handleShowIp}
        disabled={status === "loading"}
      >
        Показать мой IP
      </button>
    </section>
  );
}
