import { useState } from "react";
import type { ReactNode } from "react";
import { getIpApi } from "../../entities/ip/api/getIpApi";
import { Spinner } from "../../shared/ui/Spinner/Spinner";
import styles from "./IpViewer.module.css";

type IpViewerProps = { title: string; children?: ReactNode };
type RequestState =
  | { status: "idle" | "loading" | "error" }
  | { status: "success"; ip: string };

const buttonLabels = {
  idle: "Показать мой IP",
  loading: "Загрузка…",
  success: "Обновить IP",
  error: "Повторить запрос",
};

export function IpViewer({ title, children }: IpViewerProps) {
  const [state, setState] = useState<RequestState>({ status: "idle" });

  async function showIp(): Promise<void> {
    setState({ status: "loading" });
    try {
      const ip = await getIpApi();
      setState({ status: "success", ip });
    } catch {
      setState({ status: "error" });
    }
  }

  return (
    <section className={styles.viewer} aria-labelledby="title">
      <header className={styles.heading}>
        <h1 id="title">{title}</h1>
        <svg viewBox="0 0 128 110" fill="none" aria-hidden="true" width="128" height="110">
          <g transform="rotate(20 64 55)" stroke="#2958db" strokeWidth="2.5">
            <circle cx="64" cy="55" r="42" fill="#dbe8ff" />
            <ellipse cx="64" cy="55" rx="21" ry="42" />
            <path d="M22 55h84M64 13v84M28 33q36 14 72 0M28 77q36-14 72 0" />
          </g>
          <path d="M22 55C-20 105 145 42 116 24l-11-1" stroke="#173585" strokeWidth="3" strokeLinecap="round" />
          <circle cx="93" cy="56" r="7" fill="#8df1ca" stroke="#173585" strokeWidth="2.5" />
          <path d="M15 20h12M21 14v12m84 59h10m-5-5v10" stroke="#2958db" strokeWidth="3" strokeLinecap="round" />
        </svg>
      </header>
      <p className={styles.intro}>{children}</p>
      <output className={styles.result} data-status={state.status} aria-live="polite">
        {state.status === "idle" && "Адрес ещё не получен"}
        {state.status === "loading" && <Spinner />}
        {state.status === "success" && state.ip}
        {state.status === "error" && "Не удалось получить IP. Проверьте подключение и повторите попытку."}
      </output>
      <button
        className={styles.show}
        type="button"
        disabled={state.status === "loading"}
        onClick={showIp}
      >
        {buttonLabels[state.status]}
      </button>
      <p className={styles.note}>Запрос к ipify отправляется только по нажатию кнопки.</p>
    </section>
  );
}
