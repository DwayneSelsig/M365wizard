import {useEffect, useState, type ReactNode} from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from './styles.module.css';

const EASTER_EGG_DURATION_MS = 2200;

export default function DwayneEasterEgg(): ReactNode {
  const hat = useBaseUrl('/img/logo.svg');
  const [inlineHat, setInlineHat] = useState<string | null>(null);
  const [hatKey, setHatKey] = useState<number | null>(null);

  useEffect(() => {
    let cancelled = false;

    // Load the original SVG so its shadow ID survives SVG optimization.
    fetch(hat, {cache: 'no-cache'})
      .then((response) => (response.ok ? response.text() : null))
      .then((svg) => {
        if (!cancelled) {
          setInlineHat(svg);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setInlineHat(null);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [hat]);

  useEffect(() => {
    let lastTrigger = 0;
    let hideTimeout: number | undefined;

    const handleSelectionChange = () => {
      if (!window.getSelection()?.toString().includes('Dwayne Selsig')) {
        return;
      }

      const now = Date.now();
      if (now - lastTrigger < EASTER_EGG_DURATION_MS) {
        return;
      }

      lastTrigger = now;
      setHatKey(now);
      window.clearTimeout(hideTimeout);
      hideTimeout = window.setTimeout(() => setHatKey(null), EASTER_EGG_DURATION_MS);
    };

    document.addEventListener('selectionchange', handleSelectionChange);
    return () => {
      document.removeEventListener('selectionchange', handleSelectionChange);
      window.clearTimeout(hideTimeout);
    };
  }, []);

  if (hatKey === null || inlineHat === null) {
    return null;
  }

  return (
    <div
      key={hatKey}
      className={styles.easterEggHat}
      style={{animationDuration: `${EASTER_EGG_DURATION_MS}ms`}}
      aria-hidden="true"
      dangerouslySetInnerHTML={{__html: inlineHat}}
    />
  );
}
