import { useEffect, useRef } from 'react';

export default function LogConsole({ logs }: { logs: string[] }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [logs]);

  return (
    <div
      className="glass-panel"
      style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        boxShadow: 'var(--shadow-lg)',
      }}
    >
      <div style={{
        display: 'flex',
        gap: '8px',
        padding: '12px 16px',
        borderBottom: '1px solid var(--border-color)',
        backgroundColor: 'rgba(1, 4, 9, 0.5)'
      }}>
        <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#ff5f56' }} />
        <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#ffbd2e' }} />
        <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#27c93f' }} />
        <div style={{ marginLeft: 'auto', fontSize: '12px', color: 'var(--text-muted)', fontFamily: 'ui-monospace, monospace' }}>
          bash -- 80x24
        </div>
      </div>
      <div
        ref={containerRef}
        style={{
          flex: 1,
          padding: '16px',
          fontFamily: 'ui-monospace, SFMono-Regular, Consolas, "Liberation Mono", Menlo, monospace',
          fontSize: '13px',
          lineHeight: 1.6,
          color: '#e5e5e5',
          overflowY: 'auto',
          backgroundColor: '#0a0a0a',
        }}
      >
        {logs.length === 0 ? (
          <div style={{ color: 'var(--text-muted)' }}>Waiting for incoming deployment logs...</div>
        ) : (
          logs.map((log, i) => {
            const isError = log.toLowerCase().includes('error') || log.toLowerCase().includes('fail');
            const isSuccess = log.toLowerCase().includes('success') || log.toLowerCase().includes('done');

            return (
              <div
                key={i}
                style={{
                  marginBottom: '4px',
                  color: isError ? 'var(--danger-color)' : isSuccess ? 'var(--success-color)' : 'inherit',
                  display: 'flex',
                  gap: '12px'
                }}
              >
                <span style={{ color: 'var(--text-muted)', userSelect: 'none' }}>
                  {new Date().toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                </span>
                <span style={{ flex: 1, wordBreak: 'break-all' }}>
                  <span style={{ color: 'var(--accent-color)', marginRight: '8px' }}>❯</span>
                  {log}
                </span>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}