import styles from "./App.module.css";
import { IpViewer } from "./widgets/IpViewer/IpViewer";
export function App() {
  return (
    <main className={styles.app}>
      <IpViewer />
    </main>
  );
}
