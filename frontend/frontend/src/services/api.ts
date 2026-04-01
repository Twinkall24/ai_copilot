export const sendCommand = async (command: string) => {

  await fetch("http://127.0.0.1:8000/command", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ command })
  });

};