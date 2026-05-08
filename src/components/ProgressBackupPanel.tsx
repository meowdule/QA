import { useState } from 'react';
import { useProgressRevision } from '../hooks/useProgressRevision.ts';
import { PROGRESS_STORAGE_KEY } from '../progress/constants.ts';
import {
  clearProgress,
  exportProgressJson,
  importProgressJson,
} from '../progress/storage.ts';

export function ProgressBackupPanel() {
  useProgressRevision();
  const [message, setMessage] = useState<string | null>(null);

  function handleExport() {
    const blob = new Blob([exportProgressJson()], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'qa-learn-progress.json';
    a.click();
    URL.revokeObjectURL(url);
    setMessage('파일로 내려받았습니다.');
  }

  function handleImport(file: File) {
    const reader = new FileReader();
    reader.onload = () => {
      const text = typeof reader.result === 'string' ? reader.result : '';
      const res = importProgressJson(text);
      setMessage(res.ok ? '가져오기 완료.' : res.error);
    };
    reader.readAsText(file);
  }

  function handleClear() {
    if (
      !window.confirm(
        '이 브라우저에 저장된 진행도를 모두 지울까요? 되돌릴 수 없습니다.',
      )
    ) {
      return;
    }
    clearProgress();
    setMessage('진행도를 초기화했습니다.');
  }

  return (
    <section
      className="progress-backup"
      aria-labelledby="progress-backup-heading"
    >
      <h2 id="progress-backup-heading">진행도 백업</h2>
      <p className="lead">
        진행도는 이 브라우저 <code>{PROGRESS_STORAGE_KEY}</code> 에만 저장됩니다.
      </p>
      <div className="progress-backup-actions">
        <button type="button" className="quiz-submit" onClick={handleExport}>
          JSON 내보내기
        </button>
        <label className="progress-import-label">
          <span className="quiz-retry progress-import-btn">JSON 가져오기</span>
          <input
            type="file"
            accept="application/json,.json"
            className="progress-import-input"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) handleImport(file);
              e.target.value = '';
            }}
          />
        </label>
        <button type="button" className="progress-clear" onClick={handleClear}>
          진행도 초기화
        </button>
      </div>
      {message ? (
        <p className="progress-backup-msg" role="status">
          {message}
        </p>
      ) : null}
    </section>
  );
}
