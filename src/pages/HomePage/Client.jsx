import React, { useEffect, useState } from "react";
import "../../main.scss";
import CallModal from "../../component/CallModal";
import { apiRequest } from "../../utils/api";

export const Client = () => {
  const [user, setUser] = useState([]);
  const [interpreters, setInterpreters] = useState([]);
  const [selectedInterpreter, setSelectedInterpreter] = useState(null);
  const [callBtnActive, setCallBtnActive] = useState(false);

  const fetchUser = async () => {
    try {
      const userData = await apiRequest("http://localhost:8080/user-info/me");
      setUser(userData);

      const interpreterData = await apiRequest(
        "http://localhost:8080/user-info/interpreter/list"
      );
      setInterpreters(interpreterData.content);
    } catch (err) {
      console.error("Failed to fetch user data:", err);
    }
  };
  console.log("interpreter list: ", interpreters);
  const authority = user.roles?.[0]?.authority;
  useEffect(() => {
    fetchUser();
  }, []);
  return (
    <div className="home">
      <header className="header client">
        <div className="logo-section">
          <span className="time">{new Date().toLocaleTimeString()}</span>
          <h1 className="logo">morago</h1>
          <span className="bell">🔔</span>
        </div>

        <section className="balance-card">
          <div>
            <p className="label">My balance</p>
            <h2>
              🪙 {user.balance} <span>-10 min</span>
            </h2>
          </div>
          <button className="topup">Top up +</button>
        </section>
        <button className="call-btn">Select a translator and call</button>
      </header>

      <section className="section">
        <h3>Interpreter List</h3>
        {interpreters.map((c, i) => (
          <div
            key={i}
            className="call"
            onClick={() => setSelectedInterpreter(c)}
          >
            <div className="call-info">
              <strong>{c.firstName}</strong>
              <p>{c.lastName}</p>
            </div>
            <span className="time">{c.hourlyRate}</span>
          </div>
        ))}

        {selectedInterpreter && (
          <CallModal
            user={selectedInterpreter}
            onClose={() => setSelectedInterpreter(null)}
          />
        )}
      </section>

      <nav className="bottom-nav">
        <button className="active">🏠</button>
        <button>📞</button>
        <button>💬</button>
        <button>👤</button>
      </nav>
    </div>
  );
};
