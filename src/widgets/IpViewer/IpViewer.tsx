import { useState } from 'react';
import { Spinner } from '../../shared/ui/Spinner/Spinner';
import { getIpApi } from '../../entities/ip/api/getIpApi';
import styles from './IpViewer.module.css';

export function IpViewer() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [address, setAddress] = useState('Адрес ещё не запрошен');

  async function loadIp() {
    setLoading(true);
    setError(false);
    try {
      setAddress(await getIpApi());
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <output className={error ? styles.result + ' ' + styles.error : styles.result}>
        {loading ? <Spinner /> : error ? 'Не удалось получить IP. Попробуйте ещё раз.' : address}
      </output>
      <button disabled={loading} onClick={loadIp}>Показать мой IP</button>
    </>
  );
}
