import IpViewer from './widgets/IpViewer/IpViewer';
import styles from './App.module.css';

export default function App() {
  return (
    <main className={styles.app}>
      <h1>Мой IP</h1>
      <p>Узнайте свой публичный IP-адрес через сервис ipify.</p>
      <IpViewer />
    </main>
  );
}
