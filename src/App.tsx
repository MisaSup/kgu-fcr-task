import { IpViewer } from "./widgets/IpViewer/IpViewer";
import styles from "./App.module.css";

interface AppProps {
  title?: string;
}

export const App = ({ title = "Мой IP" }: AppProps) => {
  return (
    <main className={styles.app}>
      <h1 className={styles.title}>{title}</h1>
      <IpViewer />
    </main>
  );
};
