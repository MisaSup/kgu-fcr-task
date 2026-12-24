import { useState } from "react";
import type { FC } from "react";
import Spinner from "../../shared/ui/Spinner/Spinner";
import { getIpApi } from "../../entities/ip/api/getIpApi";
import styles from "./IpViewer.module.css";

const IpViewer: FC = () => {
  const [result, setResult] = useState("IP ещё не загружен");
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);

  const handleShowIp = async () => {
    setIsLoading(true);
    setIsError(false);

    try {
      const ip = await getIpApi();
      setResult(ip);
    } catch {
      setResult("Не удалось получить IP-адрес. Попробуйте ещё раз.");
      setIsError(true);
    } finally {
      setIsLoading(false);
    }
  };

  const resultClassName = [
    styles.result,
    isLoading ? styles.loading : "",
    isError ? styles.error : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <section className={styles.viewer}>
      <div className={resultClassName}>
        {isLoading ? <Spinner /> : result}
      </div>
      <button
        className={styles.button}
        type="button"
        onClick={handleShowIp}
        disabled={isLoading}
      >
        Показать мой IP
      </button>
    </section>
  );
};

export default IpViewer;
