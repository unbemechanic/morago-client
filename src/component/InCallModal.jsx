import React from "react";

const InCallModal = () => {
  return (
    <div>
      <header className="logo">morago</header>
      <div className="user-info"></div>
      <span className="timer">03:00</span>
      <div className="in-call-actions">
        <div>
          <button className="mute-btn">Mute</button>
          <button className="speaker-btn">Speaker</button>
        </div>
        <button className="end-call-btn">End Call</button>
      </div>
    </div>
  );
};

export default InCallModal;
