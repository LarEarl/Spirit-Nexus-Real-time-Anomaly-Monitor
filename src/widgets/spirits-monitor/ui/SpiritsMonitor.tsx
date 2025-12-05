'use client';

import { useState } from 'react';
import { useSpirits } from '@/entities/spirit';
import { SpiritCard } from '@/entities/spirit/ui/SpiritCard';
import { useCaptureSpirit } from '@/features/capture-spirit';
import { useSpiritUpdates } from '@/features/spirit-updates';
import { Toast } from '@/shared/ui/Toast';
import styles from './SpiritsMonitor.module.scss';

interface ToastData {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info';
}

export function SpiritsMonitor() {
  const { data: spirits, isLoading, error } = useSpirits();
  const captureSpirit = useCaptureSpirit();
  const [toasts, setToasts] = useState<ToastData[]>([]);
  const [capturingId, setCapturingId] = useState<string | null>(null);
  
  useSpiritUpdates();
  
  const handleCapture = async (spiritId: string) => {
    setCapturingId(spiritId);
    
    try {
      await captureSpirit.mutateAsync(spiritId);
      
      addToast({
        message: 'Spirit captured successfully!',
        type: 'success',
      });
    } catch (error: any) {
      addToast({
        message: error.message || 'Failed to capture spirit. Please try again.',
        type: 'error',
      });
    } finally {
      setCapturingId(null);
    }
  };
  
  const addToast = (toast: Omit<ToastData, 'id'>) => {
    const id = Math.random().toString(36).substring(7);
    setToasts((prev) => [...prev, { ...toast, id }]);
  };
  
  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  };
  
  if (isLoading) {
    return (
      <div className={styles.container}>
        <div className={styles.loading}>Loading spirits...</div>
      </div>
    );
  }
  
  if (error) {
    return (
      <div className={styles.container}>
        <div className={styles.error}>Failed to load spirits. Please refresh the page.</div>
      </div>
    );
  }
  
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Spirit Nexus</h1>
        <p className={styles.subtitle}>Real-time Anomaly Monitor</p>
      </header>
      
      <div className={styles.grid}>
        {spirits?.map((spirit) => (
          <SpiritCard
            key={spirit.id}
            spirit={spirit}
            onCapture={handleCapture}
            isCapturing={capturingId === spirit.id}
          />
        ))}
      </div>
      
      <div className={styles.toastContainer}>
        {toasts.map((toast) => (
          <Toast
            key={toast.id}
            message={toast.message}
            type={toast.type}
            onClose={() => removeToast(toast.id)}
            duration={1500}
          />
        ))}
      </div>
    </div>
  );
}
