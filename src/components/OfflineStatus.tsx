'use client';

import { useEffect, useState } from 'react';

export function OfflineStatus() {
  const [status, setStatus] = useState<'saving' | 'ready' | 'unavailable'>('saving');
  const [online, setOnline] = useState(true);

  useEffect(() => {
    const updateConnection = () => setOnline(navigator.onLine);
    updateConnection();
    window.addEventListener('online', updateConnection);
    window.addEventListener('offline', updateConnection);
    let active = true;
    const worker = navigator.serviceWorker;
    const markReady = () => { if (active && worker?.controller) setStatus('ready'); };
    worker?.addEventListener('controllerchange', markReady);
    async function prepare() {
      if (!worker || process.env.NODE_ENV !== 'production') {
        setStatus('unavailable');
        return;
      }
      if (worker.controller) markReady();
      const registration = await worker.register('/sw.js', { updateViaCache: 'none' });
      const installing = registration.installing;
      function checkInstallation() {
        if (active && installing?.state === 'redundant' && !worker.controller) setStatus('unavailable');
      }
      installing?.addEventListener('statechange', checkInstallation);
      checkInstallation();
      markReady();
    }
    void Promise.resolve().then(prepare).catch(() => {
      if (active && !worker?.controller) setStatus('unavailable');
    });
    return () => {
      active = false;
      worker?.removeEventListener('controllerchange', markReady);
      window.removeEventListener('online', updateConnection);
      window.removeEventListener('offline', updateConnection);
    };
  }, []);

  return <div><p className="offline-status" role="status">
    {!online && status === 'ready' ? 'אין חיבור לאינטרנט. אפשר להמשיך להשתמש במצפן ובכל ההסברים.' :
      status === 'ready' ? 'מצפן מוכן לשימוש גם בלי אינטרנט.' :
      status === 'saving' ? 'מכין את מצפן לשימוש בלי אינטרנט…' :
      'כדי להכין את מצפן לשימוש בלי אינטרנט, פתח אותו בחיבור פעיל ובדפדפן שתומך בשמירת אתרים.'}
  </p><a className="offline-download" href="/matzpen-offline.html" download>הורדת מצפן לשימוש בלי אינטרנט</a></div>;
}
