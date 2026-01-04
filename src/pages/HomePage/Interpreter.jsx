import React, { useState } from "react";
import "../../main.scss";
import IncomingCallModal from "../../component/IncomingCallModal";

const callHistorySample = [
  {
    id: 1,
    name: "K. Dmitry",
    detail: "Bank",
    time: "04.25",
    avatar: "/avatar1.png",
  },
  {
    id: 2,
    name: "P. Natalia",
    detail: "Mail",
    time: "03.14",
    avatar: "/avatar2.png",
  },
  {
    id: 3,
    name: "L. Min Ho",
    detail: "Pudonsan",
    time: "03.10",
    avatar: "/avatar3.png",
  },
];

const Interpreter = () => {
  const [available, setAvailable] = useState(true);
  const [callHistory, setCallHistory] = useState(callHistorySample);

  return (
    <div className="home">
      <header className="header interpreter">
        <div className="logo-section">
          <div></div>
          <h1 className="logo">morago</h1>
          <div className="notification">🔔</div>
        </div>
        <section className="balance-card">
          <div className="balance-info">
            <p>My balance</p>
            <h2>🪙 300,000 won </h2>
          </div>
        </section>
        <div className="availability-toggle">
          <button
            className={`toggle-btn ${available ? "active" : ""}`}
            onClick={() => setAvailable(true)}
          >
            Available
          </button>
          <button
            className={`toggle-btn ${!available ? "inactive" : ""}`}
            onClick={() => setAvailable(false)}
          >
            Not available
          </button>
        </div>
      </header>

      {/* Call history */}
      <section className="call-history">
        <h3>Call history</h3>
        {callHistory.length === 0 ? (
          <div className="empty">No call history</div>
        ) : (
          <div className="history-list">
            {callHistory.map((call) => (
              <div key={call.id} className="call-item">
                <img src={call.avatar} alt={call.name} className="avatar" />
                <div className="call-info">
                  <strong>{call.name}</strong>
                  <p>{call.detail}</p>
                </div>
                <span className="time">{call.time}</span>
              </div>
            ))}
          </div>
        )}
      </section>
      <IncomingCallModal />

      {/* Bottom navigation */}
      <nav className="bottom-nav">
        <button className="active">🏠</button>
        <button>📞</button>
        <button>💬</button>
        <button>👤</button>
      </nav>
    </div>
  );
};

export default Interpreter;
