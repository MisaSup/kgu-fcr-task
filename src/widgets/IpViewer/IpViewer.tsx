import { useState } from 'react';
import { getIpApi } from '../../entities/ip/api/getIpApi';
import { Spinner } from '../../shared/ui/Spinner/Spinner';
import styles from './IpViewer.module.css';

type Status = 'idle' | 'loading' | 'success' | 'error';

export function IpViewer() {
  const [status, setStatus] = useState<Status>('idle');
  const [ip, setIp] = useState('');

  async function handleClick() {
    setStatus('loading');
    try {
      const result = await getIpApi();
      setIp(result);
      setStatus('success');
    } catch {
      setStatus('error');
    }
  }

  return (
    <div className={styles.ipViewer}>
      <button onClick={handleClick}>Показать мой IP</button>
      <div className={styles.result}>
        {status === 'loading' && <Spinner />}
        {status === 'success' && <span>{ip}</span>}
        {status === 'error' && <span>Ошибка: не удалось загрузить IP</span>}
      </div>
    </div>
  );
}