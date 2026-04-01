import { useRef, useState } from "react";

export default function VoiceRecorder() {
  const [isRecording, setIsRecording] = useState(false);
  const mediaRecorder = useRef<MediaRecorder | null>(null);
  const audioChunks = useRef<Blob[]>([]);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorder.current = new MediaRecorder(stream);

      mediaRecorder.current.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunks.current.push(event.data);
        }
      };

      mediaRecorder.current.onstop = async () => {
        const blob = new Blob(audioChunks.current, { type: "audio/wav" });
        const formData = new FormData();
        formData.append("audio", blob, "voice.wav");

        try {
          await fetch("http://127.0.0.1:8000/voice-command", {
            method: "POST",
            body: formData
          });
        } catch (error) {
          console.error("Failed to send voice command", error);
        }

        audioChunks.current = [];
      };

      mediaRecorder.current.start();
      setIsRecording(true);
    } catch (error) {
      console.error("Error accessing microphone", error);
    }
  };

  const stopRecording = () => {
    if (mediaRecorder.current && isRecording) {
      mediaRecorder.current.stop();
      mediaRecorder.current.stream.getTracks().forEach(track => track.stop());
      setIsRecording(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
      <button
        onClick={isRecording ? stopRecording : startRecording}
        style={{
          width: '64px',
          height: '64px',
          borderRadius: '50%',
          backgroundColor: isRecording ? 'rgba(248, 81, 73, 0.1)' : 'var(--bg-tertiary)',
          border: `1px solid ${isRecording ? 'var(--danger-color)' : 'var(--border-color)'}`,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          color: isRecording ? 'var(--danger-color)' : 'var(--text-primary)',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          boxShadow: isRecording ? '0 0 20px rgba(248, 81, 73, 0.4)' : 'var(--shadow-md)',
          position: 'relative',
        }}
      >
        {isRecording && (
          <span style={{
            position: 'absolute',
            width: '100%',
            height: '100%',
            borderRadius: '50%',
            border: '2px solid var(--danger-color)',
            animation: 'pulse 1.5s cubic-bezier(0.4, 0, 0.6, 1) infinite',
            opacity: 0.5
          }} />
        )}
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          {isRecording ? (
            <rect x="6" y="6" width="12" height="12" fill="currentColor" />
          ) : (
            <>
              <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z" />
              <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
              <line x1="12" y1="19" x2="12" y2="22" />
            </>
          )}
        </svg>
      </button>
      <span style={{
        fontSize: '13px',
        color: isRecording ? 'var(--danger-color)' : 'var(--text-secondary)',
        fontWeight: 500
      }}>
        {isRecording ? 'Listening...' : 'Voice Command'}
      </span>
      <style>
        {`
          @keyframes pulse {
            0% { transform: scale(1); opacity: 0.8; }
            100% { transform: scale(1.5); opacity: 0; }
          }
        `}
      </style>
    </div>
  );
}