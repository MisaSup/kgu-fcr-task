import IpViewer from "./widgets/IpViewer/IpViewer";
import styles from "./App.module.css";

export default function App() {
  return (
    <main className={styles.app}>
      <h1 className={styles.app__title}>Мой IP</h1>
      <IpViewer />
    </main>
  );
}
