import React, { useState, useRef, useEffect } from "react";
import { FaMicrophone, FaExchangeAlt, FaSpinner } from "react-icons/fa";

const LiveTranslation = () => {
  const [recording, setRecording] = useState(false);
  const [loading, setLoading] = useState(false);
  const [logs, setLogs] = useState([]);
  const [currentText, setCurrentText] = useState("");

  const canvasRef = useRef(null);
  const audioContextRef = useRef(null);
  const analyserRef = useRef(null);
  const animationRef = useRef(null);
  const intervalRef = useRef(null);

  // Start/stop recording
  useEffect(() => {
    if (recording) startRecording();
    else stopRecording();
    // eslint-disable-next-line
  }, [recording]);

  // --- Audio & Canvas Visualizer ---
  const startRecording = async () => {
    setCurrentText("");
    setLogs([]);

    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const analyser = audioContext.createAnalyser();
    const source = audioContext.createMediaStreamSource(stream);
    source.connect(analyser);

    analyser.fftSize = 256;
    audioContextRef.current = audioContext;
    analyserRef.current = analyser;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const bufferLength = analyser.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);

    const draw = () => {
      animationRef.current = requestAnimationFrame(draw);
      analyser.getByteFrequencyData(dataArray);
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const barCount = 60;
      const step = Math.floor(bufferLength / barCount);
      const barWidth = 6;
      const gap = 4;
      const centerX = canvas.width / 2;

      for (let i = 0; i < barCount; i++) {
        const value = dataArray[i * step];
        const percent = value / 255;
        const barHeight = percent * canvas.height * 0.9;

        const xLeft = centerX - i * (barWidth + gap);
        const xRight = centerX + i * (barWidth + gap);

        const gradient = ctx.createLinearGradient(0, canvas.height - barHeight, 0, canvas.height);
        gradient.addColorStop(0, "#60a5fa");
        gradient.addColorStop(1, "#2563eb");

        ctx.fillStyle = gradient;
        ctx.fillRect(xLeft, canvas.height - barHeight, barWidth, barHeight);
        ctx.fillRect(xRight, canvas.height - barHeight, barWidth, barHeight);
      }
    };

    draw();
    simulateLiveTranslation();
  };

  const stopRecording = () => {
    cancelAnimationFrame(animationRef.current);
    if (audioContextRef.current) audioContextRef.current.close();
    clearInterval(intervalRef.current);
    setLoading(false);
  };

  // --- Simulate live transcription and translation ---
  const simulateLiveTranslation = () => {
    const words = ["Hello,", "how", "are", "you?"]; // Example words
    let index = 0;
    setLoading(true);

    intervalRef.current = setInterval(() => {
      if (index >= words.length) {
        clearInterval(intervalRef.current);

        // Push final translation to logs
        const demoTranslated = "你好，你怎么样？"; // English → Chinese
        setLogs(prev => [
          { original: words.join(" "), translated: demoTranslated },
          ...prev,
        ]);

        setLoading(false);
        return;
      }

      // Append next word to currentText
      setCurrentText(prev => (prev ? prev + " " + words[index] : words[index]));
      index++;
    }, 500);
  };

  return (
    <div className="live-container">
      <div className="live-card">
        <h1>Live Translation</h1>
        <p>Speak into your microphone for real-time AI translation</p>

        <div className="language-wrapper">
          <div className="lang-pill">🇬🇧 English</div>
          <FaExchangeAlt className="swap-icon" />
          <div className="lang-pill">🇨🇳 Chinese</div>
        </div>

        <div className="visualizer">
          {recording && (
            <canvas
              ref={canvasRef}
              width={500}
              height={120}
              style={{ width: "100%", height: "120px", borderRadius: "10px", background: "#0f172a" }}
            />
          )}
        </div>

        <button
          className={`mic-btn ${recording ? "active" : ""}`}
          onClick={() => setRecording(!recording)}
        >
          <FaMicrophone />
        </button>

        <p className="mic-text">{recording ? "Listening..." : "Click to Start Recording"}</p>

        {/* Loading / Translating */}
        {loading && (
          <div className="loading">
            <FaSpinner className="spin" /> Translating...
          </div>
        )}

        {/* Current text */}
        {currentText && !loading && (
          <div className="current-text">
            <strong>Original:</strong> {currentText}
          </div>
        )}

        {/* Translation Logs */}
        {logs.length > 0 && (
          <div className="translation-logs">
            <h3>Translation Logs</h3>
            <ul>
              {logs.map((log, idx) => (
                <li key={idx}>
                  <span>🗣 {log.original}</span>
                  <span>🌏 {log.translated}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default LiveTranslation;