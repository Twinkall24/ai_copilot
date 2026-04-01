import { useState } from "react";
import { sendCommand } from "../services/api";

export default function CommandInput() {
  const [command, setCommand] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleRun = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!command.trim() || isSubmitting) return;

    setIsSubmitting(true);
    try {
      await sendCommand(command);
      setCommand("");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleRun} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      <label style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-primary)' }}>Terminal Command</label>
      <div style={{ position: 'relative' }}>
        <span style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}>
          $
        </span>
        <input
          value={command}
          onChange={(e) => setCommand(e.target.value)}
          placeholder="e.g., deploy to staging..."
          style={{
            width: '100%',
            backgroundColor: 'var(--bg-primary)',
            border: '1px solid var(--border-color)',
            color: 'var(--text-primary)',
            padding: '10px 12px 10px 32px',
            borderRadius: '6px',
            fontSize: '14px',
            fontFamily: 'ui-monospace, SFMono-Regular, Consolas, monospace',
            transition: 'border-color 0.2s, box-shadow 0.2s'
          }}
          disabled={isSubmitting}
        />
      </div>
      <button
        type="submit"
        disabled={isSubmitting || !command.trim()}
        style={{
          backgroundColor: 'var(--success-color)',
          color: '#fff',
          border: '1px solid rgba(240, 246, 252, 0.1)',
          padding: '8px 16px',
          borderRadius: '6px',
          fontWeight: 500,
          fontSize: '14px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '8px',
          opacity: (isSubmitting || !command.trim()) ? 0.6 : 1,
          transition: 'background-color 0.2s'
        }}
      >
        {isSubmitting ? 'Executing...' : 'Execute'}
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="22" y1="2" x2="11" y2="13" />
          <polygon points="22 2 15 22 11 13 2 9 22 2" />
        </svg>
      </button>
    </form>
  );
}