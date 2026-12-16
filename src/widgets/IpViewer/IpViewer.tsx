import { useState } from "react";
import { getIpApi } from "../../entities/ip/api/getIpApi";
import { Spinner } from "../../shared/ui/Spinner/Spinner";
import styles from "./IpViewer.module.css";

type Status = "idle" | "loading" | "success" | "error";

interface IpViewerProps {
  initialText?: string;
  buttonText?: string;
}

export const IpViewer = ({
  initialText = "IP ещё не загружен",
  buttonText = "Показать мой IP",
}: IpViewerProps) => {
  const [status, setStatus] = useState<Status>("idle");
  const [ip, setIp] = useState<string>("");
  const [error, setError] = useState<string>("");

  const handleShowIp = async () => {
    setStatus("loading");
    setError("");

    try {
      const loadedIp = await getIpApi();
      setIp(loadedIp);
      setStatus("success");
    } catch {
      setError("Не удалось загрузить IP-адрес. Попробуйте ещё раз.");
      setStatus("error");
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
        {status === "idle" && initialText}
        {status === "success" && ip}
        {status === "error" && error}
      </div>
      <button
        className={styles.button}
        type="button"
        onClick={handleShowIp}
        disabled={status === "loading"}
      >
        {buttonText}
      </button>
    </section>
  );
};
