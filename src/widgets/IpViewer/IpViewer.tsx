import { useState } from "react";
import { getIpApi } from "../../entities/ip/api/getIpApi";
import Spinner from "../../shared/ui/Spinner/Spinner";
import styles from "./IpViewer.module.css";

type RequestStatus = "idle" | "loading" | "success" | "error";

const IpViewer = () => {
  const [status, setStatus] = useState<RequestStatus>("idle");
  const [ip, setIp] = useState<string>("");
  const [errorMessage, setErrorMessage] = useState<string>("");

  const handleLoadIp = async () => {
    setStatus("loading");
    setErrorMessage("");

    try {
      const loadedIp = await getIpApi();
      setIp(loadedIp);
      setStatus("success");
    } catch (error) {
      const message =
        error instanceof Error && error.message
          ? `Не удалось загрузить IP: ${error.message}`
          : "Не удалось загрузить IP. Проверьте подключение к интернету.";
      setErrorMessage(message);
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

export default IpViewer;
