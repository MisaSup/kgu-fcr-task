import { useState } from "react";
import { getIpApi } from "../../entities/ip/api/getIpApi";
import Spinner from "../../shared/ui/Spinner/Spinner";
import styles from "./IpViewer.module.css";

type IpState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; ip: string }
  | { status: "error"; message: string };

const IpViewer = () => {
  const [state, setState] = useState<IpState>({ status: "idle" });

  const showIp = async (): Promise<void> => {
    if (state.status === "loading") {
      return;
    }

    setState({ status: "loading" });

    try {
      const ip = await getIpApi();
      setState({ status: "success", ip });
    } catch {
      setState({
        status: "error",
        message: "Не удалось загрузить IP-адрес. Проверьте подключение к интернету и попробуйте ещё раз.",
      });
    }
  };

  const resultClassName = state.status === "error"
    ? `${styles.result} ${styles.error}`
    : styles.result;

  return (
    <section className={styles.viewer}>
      <div className={resultClassName} aria-live="polite" data-ip-result>
        {state.status === "idle" && "IP ещё не загружен"}
        {state.status === "loading" && <Spinner />}
        {state.status === "success" && `Ваш IP-адрес: ${state.ip}`}
        {state.status === "error" && state.message}
      </div>

      <button
        className={styles.button}
        type="button"
        disabled={state.status === "loading"}
        onClick={showIp}
        data-ip-show
      >
        Показать мой IP
      </button>
    </section>
  );
};

export default IpViewer;
