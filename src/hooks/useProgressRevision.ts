import { useEffect, useState } from 'react';

/** 진행도 저장 시 사이드바·잠금 UI가 다시 읽도록 버전 틱 */
export function useProgressRevision(): number {
  const [rev, setRev] = useState(0);

  useEffect(() => {
    const bump = () => setRev((x) => x + 1);
    window.addEventListener('qa-learn-progress', bump);
    window.addEventListener('storage', bump);
    return () => {
      window.removeEventListener('qa-learn-progress', bump);
      window.removeEventListener('storage', bump);
    };
  }, []);

  return rev;
}
