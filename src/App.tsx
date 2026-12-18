import IpViewer from './widgets/IpViewer/IpViewer';
import styles from './App.module.css';

const App = () => {
    return (
        <main className={styles.app}>
            <h1 className={styles.title}>Мой IP</h1>
            <p className={styles.lead}>Нажмите кнопку — адрес загрузится с api.ipify.org.</p>
            <IpViewer />
        </main>
    );
};

export default App;
