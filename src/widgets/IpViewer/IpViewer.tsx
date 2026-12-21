import { useState } from "react";
import { getIpApi } from "../../entities/ip/api/getIpApi";
import { Spinner } from "../../shared/ui/Spinner/Spinner";
import styles from "./IpViewer.module.css";

type ViewerState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; ip: string }
  | { status: "error"; message: string };

interface IpViewerProps {
  title?: string;
  buttonText?: string;
}

export function IpViewer({
  title = "Узнать мой IP",
  buttonText = "Показать мой IP",
}: IpViewerProps) {
  const [state, setState] = useState<ViewerState>({ status: "idle" });

  const handleLoadIp = async () => {
    setState({ status: "loading" });

    try {
      const ip = await getIpApi();
      setState({ status: "success", ip });
    } catch {
      setState({
        status: "error",
        message: "Не удалось получить IP-адрес. Проверьте подключение и попробуйте снова.",
      });
    }
  };

  const resultClassName = [
    styles.result,
    state.status === "loading" ? styles.loading : "",
    state.status === "success" ? styles.success : "",
    state.status === "error" ? styles.error : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <section className={styles.card}>
      <h1 className={styles.title}>{title}</h1>
      <p className={styles.subtitle}>
        Нажмите на кнопку, чтобы получить текущий внешний IP-адрес
      </p>
      <button
        type="button"
        className={styles.button}
        disabled={state.status === "loading"}
        onClick={handleLoadIp}
      >
        {buttonText}
      </button>
      <div className={resultClassName} aria-live="polite">
        {state.status === "idle" && "IP ещё не запрошен"}
        {state.status === "loading" && <Spinner label="Получаем IP-адрес..." />}
        {state.status === "success" && state.ip}
        {state.status === "error" && state.message}
      </div>
    </section>
  );
}
