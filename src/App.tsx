import { IpViewer } from "./widgets/IpViewer/IpViewer";
import styles from "./App.module.css";

export function App() {
  return (
    <main className={styles.page}>
      <IpViewer title="Мой IP">
        Узнайте, какой IP-адрес видят сайты при вашем подключении.
      </IpViewer>
    </main>
  );
}
