import { useState } from "react";
import { getIpApi } from "../../entities/ip/api/getIpApi";
import Spinner from "../../shared/ui/Spinner/Spinner";
import styles from "./IpViewer.module.css";

type IpResult = { status: "idle" | "loading" | "error" } |
  { status: "success"; ip: string };

export default function IpViewer() {
  const [result, setResult] = useState<IpResult>({ status: "idle" });

  async function showIp() {
    setResult({ status: "loading" });
    try {
      setResult({ status: "success", ip: await getIpApi() });
    } catch {
      setResult({ status: "error" });
    }
  }

  const resultClass = result.status === "error"
    ? styles["ip-viewer__result"] + " " + styles["ip-viewer__result_error"]
    : styles["ip-viewer__result"];

  return (
    <section className={styles["ip-viewer"]}>
      <div className={resultClass} aria-live="polite">
        {result.status === "idle" && "IP ещё не загружен"}
        {result.status === "loading" && <Spinner />}
        {result.status === "success" && result.ip}
        {result.status === "error" && "Не удалось получить IP. Попробуйте ещё раз."}
      </div>
      <button className={styles["ip-viewer__button"]} type="button"
        disabled={result.status === "loading"} onClick={showIp}>
        Показать мой IP
      </button>
    </section>
  );
}
