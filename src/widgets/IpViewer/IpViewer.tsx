import { useState } from "react";
import { getIpApi } from "../../entities/ip/api/getIpApi";
import { Spinner } from "../../shared/ui/Spinner/Spinner";
import styles from "./IpViewer.module.css";

type ViewerStatus = "idle" | "loading" | "success" | "error";

export const IpViewer = () => {
  const [status, setStatus] = useState<ViewerStatus>("idle");
  const [ip, setIp] = useState<string>("");
  const [errorMessage, setErrorMessage] = useState<string>("");

  const handleLoadIp = async () => {
    setStatus("loading");
    setErrorMessage("");

    try {
      const value = await getIpApi();
      setIp(value);
      setStatus("success");
    } catch {
      setStatus("error");
      setErrorMessage("Не удалось загрузить IP-адрес. Попробуйте ещё раз.");
    }
  };

  const resultClassName =
    status === "error"
      ? `${styles.result} ${styles.resultError}`
      : styles.result;

  return (
    <section className={styles.viewer}>
      <div className={resultClassName}>
        {status === "loading" && <Spinner />}
        {status === "idle" && "IP ещё не загружен"}
        {status === "success" && ip}
        {status === "error" && errorMessage}
      </div>
      <button
        className={styles.button}
        type="button"
        onClick={handleLoadIp}
        disabled={status === "loading"}
      >
        Показать мой IP
      </button>
    </section>
  );
};
