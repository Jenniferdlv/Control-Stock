import { useCallback, useEffect, useState } from 'react';
import { getHealth } from '../services/api.js';

export default function useHealth() {
  const [status, setStatus] = useState('loading');
  const [reloadKey, setReloadKey] = useState(0);
  const refresh = useCallback(() => setReloadKey((key) => key + 1), []);

  useEffect(() => {
    let active = true;
    setStatus('loading');

    getHealth()
      .then((health) => {
        if (active) {
          setStatus(health.db === 'connected' ? 'connected' : 'disconnected');
        }
      })
      .catch(() => {
        if (active) {
          setStatus('unavailable');
        }
      });

    return () => {
      active = false;
    };
  }, [reloadKey]);

  return { status, refresh };
}
