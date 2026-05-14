import React from "react";


const Conversations = () => {
  const logs = [
    {
      id: 1,
      from: "EN",
      to: "ZH",
      time: "2.3s",
      original: "Hello, how are you?",
      translated: "你好，你好吗？",
      date: "Jan 14, 10:30 AM",
    },
    {
      id: 2,
      from: "EN",
      to: "ZH",
      time: "1.8s",
      original: "Thank you for your help",
      translated: "谢谢你的帮助",
      date: "Jan 14, 10:25 AM",
    },
  ];

  return (
    <div className="logs-container">
      <div className="logs-header">
        <div>
          <h2>Conversation Logs</h2>
          <p>Real-Time Translation System</p>
        </div>
        <div className="system-status">● System Online</div>
      </div>

      <div className="translation-section">
        <div className="section-header">
          <h3>Translation History</h3>
          <span className="records-count">{logs.length} records</span>
        </div>

        {logs.map((log) => (
          <div key={log.id} className="log-card">
            <div className="language-row">
              <span className="badge">{log.from}</span>
              <span className="arrow">→</span>
              <span className="badge secondary">{log.to}</span>
              <span className="time">{log.time}</span>
            </div>

            <div className="message-row">
              <div className="message-box original">
                <p className="label">Original</p>
                <p>{log.original}</p>
              </div>

              <div className="message-box translated">
                <p className="label">AI Translation</p>
                <p>{log.translated}</p>
              </div>
            </div>

            <div className="timestamp">{log.date}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Conversations;