import { useState } from 'react';
import { getIpApi } from '../../entities/ip/api/getIpApi';
import Spinner from '../../shared/ui/Spinner/Spinner';
import styles from './IpViewer.module.css';

type IpState =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; ip: string }
  | { status: 'error' };

export default function IpViewer() {
  const [state, setState] = useState<IpState>({ status: 'idle' });

  async function loadIp(): Promise<void> {
    if (state.status === 'loading') return;
    setState({ status: 'loading' });
    try {
      const ip = await getIpApi();
      setState({ status: 'success', ip });
    } catch {
      setState({ status: 'error' });
    }
  }

  return (
    <section className={styles.viewer} aria-label="Загрузка IP-адреса">
      <div className={`${styles.result} ${state.status === 'error' ? styles.error : ''}`}
        aria-live="polite" aria-atomic="true" aria-busy={state.status === 'loading'}>
        {state.status === 'idle' && 'IP ещё не загружен'}
        {state.status === 'loading' && <Spinner />}
        {state.status === 'success' && state.ip}
        {state.status === 'error' && 'Не удалось загрузить IP-адрес. Проверьте соединение и попробуйте ещё раз.'}
      </div>
      <button className={styles.button} type="button" onClick={loadIp} disabled={state.status === 'loading'}>
        Показать мой IP
      </button>
    </section>
  );
}
