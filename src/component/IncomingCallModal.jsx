import "../style/incomingCallModal.css";
import { useCall } from "../context/CallContext";

const IncomingCallModal = ({}) => {
  return (
    <div className="incoming-overlay">
      <div className="incoming-modal">
        {/* Header */}
        <div className="incoming-header">
          <span className="incoming-brand">morago</span>
        </div>

        {/* Content */}
        <div className="incoming-content">
          <h2 className="incoming-title">Incoming Call</h2>
          {/* <p className="incoming-subject">Subject: {call.callId}</p> */}

          <div className="caller-card">
            {/* <img
              src={}
              alt={}
              className="caller-avatar"
            /> */}
            <div className="caller-info">
              <strong>{}</strong>
              <span className="caller-meta">First Call</span>
            </div>
          </div>

          <div className="call-stats">
            <div>
              <p className="stat-label">Status</p>
              <p className="stat-value">{} coins</p>
            </div>
            <div>
              <p className="stat-label">Time</p>
              <p className="stat-value">{}</p>
            </div>
          </div>

          <div className="reminder">
            <h4>Reminder</h4>
            <ol>
              {/* {reminders.map((r, i) => (
                <li key={i}>{r}</li>
              ))} */}
            </ol>
          </div>
        </div>

        {/* Actions */}
        <div className="incoming-actions">
          <button className="accept-btn">Accept Call</button>
          <button className="decline-btn">Decline</button>
        </div>
      </div>
    </div>
  );
};

export default IncomingCallModal;
