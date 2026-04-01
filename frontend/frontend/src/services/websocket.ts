export const connectLogs = (setLogs: any) => {

  const ws = new WebSocket("ws://127.0.0.1:8000/logs");

  ws.onmessage = (event) => {
    setLogs((prev: string[]) => [...prev, event.data]);
  };

  return () => {
    ws.close();
  };

};