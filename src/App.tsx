import { IpViewer } from "./widgets/IpViewer/IpViewer";
import styles from "./App.module.css";

export function App() {
  return (
    <main className={styles.page}>
      <IpViewer />
    </main>
  );
}
