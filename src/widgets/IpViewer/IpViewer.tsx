import { useState } from "react";
import styles from "./IpViewer.module.css";
import { Spinner } from "../../shared/ui/Spinner/Spinner";
import { getIpApi } from "../../entities/ip/api/getIpApi";

type Status = "idle" | "loading" | "success" | "error";

export const IpViewer = () => {
  const [status, setStatus] = useState<Status>("idle");
  const [ip, setIp] = useState("");

  const handleClick = async () => {
    setStatus("loading");

    try {
      const value = await getIpApi();
      setIp(value);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  const resultClassName =
    status === "error"
      ? `${styles.result} ${styles.resultError}`
      : styles.result;

  return (
    <section className={styles.ipViewer}>
      <div className={resultClassName} aria-live="polite">
        {status === "idle" && "IP ещё не загружен"}
        {status === "loading" && <Spinner />}
        {status === "success" && ip}
        {status === "error" &&
          "Не удалось получить IP. Проверьте подключение и попробуйте ещё раз."}
      </div>

      <button
        className={styles.button}
        type="button"
        onClick={handleClick}
        disabled={status === "loading"}
      >
        Показать мой IP
      </button>
    </section>
  );
};