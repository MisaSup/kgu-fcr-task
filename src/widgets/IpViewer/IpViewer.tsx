import { useState } from 'react';
import Spinner from '../../shared/ui/Spinner/Spinner';
import { getIpApi } from '../../entities/ip/api/getIpApi';
import styles from './IpViewer.module.css';

type Status = 'idle' | 'loading' | 'success' | 'error';

const ERROR_MESSAGE = 'Не удалось получить IP. Проверьте интернет и попробуйте ещё раз.';

const IpViewer = () => {
    const [status, setStatus] = useState<Status>('idle');
    const [ip, setIp] = useState('');
    const [error, setError] = useState('');

    const handleClick = async (): Promise<void> => {
        setStatus('loading');
        setError('');

        try {
            const value = await getIpApi();

            setIp(value);
            setStatus('success');
        } catch (requestError) {
            console.error(requestError);

            setError(ERROR_MESSAGE);
            setStatus('error');
        }
    };

    return (
        <section className={styles.viewer}>
            <div className={`${styles.result} ${status === 'error' ? styles.resultError : ''}`}>
                {status === 'idle' && <span className={styles.hint}>IP ещё не загружен</span>}
                {status === 'loading' && <Spinner />}
                {status === 'success' && ip}
                {status === 'error' && error}
            </div>
            <button
                className={styles.button}
                type="button"
                onClick={handleClick}
                disabled={status === 'loading'}
            >
                Показать мой IP
            </button>
        </section>
    );
};

export default IpViewer;
