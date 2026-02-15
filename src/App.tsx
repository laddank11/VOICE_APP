import { useEffect, useRef, useState } from "react";

function App() {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const recognitionRef = useRef<any>(null);
  const [copied, setCopied] = useState(false);
  
  const copyToClipboard = async () => {
  if (!transcript) return;

  try {
    await navigator.clipboard.writeText(transcript);
    setCopied(true);
  } catch (err) {
    console.error("Failed to copy:", err);
  }
};

  useEffect(() => {
   const SpeechRecognition =
  (window as any).SpeechRecognition ||
  (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Speech Recognition not supported in this browser.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = "en-US";

    recognition.onresult = (event: any) => { 
      let text = "";
      for (let i = 0; i < event.results.length; i++) {  
        text += event.results[i][0].transcript;
      }
      setTranscript(text);
    };

    recognition.onend = () => {
      if (isListening) {
        recognition.start();
      }
    };

    recognitionRef.current = recognition;
  }, [isListening]);

  const startListening = () => {
    setTranscript("");
    setCopied(false);
    recognitionRef.current?.start();
    setIsListening(true);
  };

  const stopListening = () => {
    recognitionRef.current?.stop();
    setIsListening(false);
  };

  return (
    <div style={{ padding: 40, fontFamily: "Arial" }}>
      <h1>Voice to Text (Vite + React)</h1>

      <button onClick={startListening} disabled={isListening}>
        🎤 Start
      </button>

      <button onClick={stopListening} disabled={!isListening}>
        ⏹ Stop
      </button>

      <div
        style={{
          marginTop: 20,
          padding: 20,
          border: "1px solid #ccc",
          minHeight: 100,
        }}
      >
        {transcript}
      </div>

      <button
        onClick={copyToClipboard}
        style={{ marginTop: 10 }}
        disabled={!transcript}
      >
        📋 Copy
      </button>
      {copied && <p>✅ Copied!</p>}

    </div>
  );
}

export default App;
