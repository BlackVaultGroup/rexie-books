import { useEffect, useState, type ReactNode } from 'react';
import { EMPTY, SettingsContext, clean, type SiteSettings } from './settings-context';

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<SiteSettings>(EMPTY);

  useEffect(() => {
    let cancelled = false;
    fetch(`${import.meta.env.BASE_URL}site-settings.json`, { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (!cancelled && json) setSettings(clean(json));
      })
      .catch(() => {
        /* No settings file (e.g. the Claude preview): keep everything switched off. */
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return <SettingsContext.Provider value={settings}>{children}</SettingsContext.Provider>;
}
