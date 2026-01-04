import { useCall } from "../context/CallContext";

const CallNotification = () => {
  const { call } = useCall();

  if (!call) return null;

  return (
    <div className="call-popup">
      <header className="logo">morago</header>
      <div className="user-info">{call.callId}</div>
      <div className="user-info">{call.status}</div>
      <span className="timer">03:00</span>

      {call.status === "RINGING" && (
        <div className="in-call-actions">
          <div>
            <button className="mute-btn">Mute</button>
            <button className="speaker-btn">Speaker</button>
          </div>
          <button className="end-call-btn">End Call</button>
        </div>
      )}
    </div>
  );
};

export default CallNotification;
