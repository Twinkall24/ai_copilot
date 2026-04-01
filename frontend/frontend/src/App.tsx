import { useEffect, useState } from "react";
import CommandInput from "./components/CommandInput";
import LogConsole from "./components/LogConsole";
import { connectLogs } from "./services/websocket";
import VoiceRecorder from "./components/VoiceRecorder";
import "./App.css";

function App() {
  const [logs, setLogs] = useState<string[]>([]);

  useEffect(() => {
    const cleanup = connectLogs(setLogs);
    return cleanup;
  }, []);

  return (
    <div className="app-container">
      <aside className="sidebar">
        <div className="header">
          <div className="brand-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
            </svg>
          </div>
          <h1>AI Copilot</h1>
        </div>

        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <CommandInput />
          <div style={{ marginTop: 'auto', marginBottom: '24px' }}>
            <VoiceRecorder />
          </div>
        </div>
      </aside>

      <main className="main-content">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h2 style={{ fontSize: '16px', fontWeight: 500, color: 'var(--text-secondary)' }}>Live Deployment Logs</h2>
          <div style={{ display: 'flex', gap: '8px' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: 'var(--success-color)', background: 'rgba(63, 185, 80, 0.1)', padding: '4px 8px', borderRadius: '12px' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'currentColor' }}></span>
              Connected
            </span>
          </div>
        </div>

        <LogConsole logs={logs} />
      </main>
    </div>
  );
}

export default App;