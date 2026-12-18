import { useState } from "react";

import { getIpApi } from "../../entities/ip/api/getIpApi";
import Spinner from "../../shared/ui/Spinner/Spinner";
import styles from "./IpViewer.module.css";

type Status = "idle" | "loading" | "success" | "error";

function IpViewer() {
  const [status, setStatus] = useState<Status>("idle");
  const [ip, setIp] = useState("");

  const handleShowIp = async (): Promise<void> => {
    setStatus("loading");

    try {
      const loadedIp = await getIpApi();
      setIp(loadedIp);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section className={styles.viewer}>
      <div
        className={`${styles.result} ${status === "error" ? styles.error : ""}`}
        aria-live="polite"
      >
        {status === "idle" && "IP ещё не загружен"}
        {status === "loading" && <Spinner />}
        {status === "success" && `Ваш IP-адрес: ${ip}`}
        {status === "error" &&
          "Не удалось загрузить IP-адрес. Проверьте подключение к интернету."}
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

export default IpViewer;