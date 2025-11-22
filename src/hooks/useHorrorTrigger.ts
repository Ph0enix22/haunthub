import { useState, useCallback } from 'react';

type HorrorType = 'error' | 'warning' | 'breach' | 'malware' | 'phishing' | null;

export function useHorrorTrigger() {
  const [trigger, setTrigger] = useState<HorrorType>(null);
  const [message, setMessage] = useState<string>('');

  const triggerHorror = useCallback((type: HorrorType, msg?: string) => {
    setTrigger(type);
    setMessage(msg || '');
  }, []);

  const clearHorror = useCallback(() => {
    setTrigger(null);
    setMessage('');
  }, []);

  return {
    trigger,
    message,
    triggerHorror,
    clearHorror,
  };
}
