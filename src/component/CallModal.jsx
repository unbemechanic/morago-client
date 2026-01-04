import React, { useState } from "react";
import "../style/callModal.css";

const CallModal = ({ user, onClose }) => {
  const [loading, setLoading] = useState(false);
  const token = localStorage.getItem("token");
  if (!user) return null;

  const canCall = user.isVerified && user.isActive && !loading;

  const payload = {
    calleeId: user.id,
    topicId: 1,
  };

  const initiateCall = async () => {
    if (!token) {
      alert("You must be logged in to make a call.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("http://localhost:8080/calls", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const errText = await res.text();
        throw new Error(
          `Failed to create call: ${errText}` || "Call create failed"
        );
      }

      const call = await res.json();
      console.log("Call created:", call);
      onClose();
    } catch (error) {
      console.error("Call initiation failed:", error);
      alert("Failed to initiate call. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <span className="user-name">
            {user.firstName} {user.lastName}
          </span>
          <span className="user-status">{user.status}</span>
        </div>

        <div className="user-info">
          <img src={user.avatar} alt={user.firstName} className="user-avatar" />
          <div className="user-details">
            <p>
              Availability:{" "}
              <strong>{user.isActive ? "ONLINE" : "OFFLINE"}</strong>
            </p>
            <p>
              Status:{" "}
              <strong>{user.isVerified ? "Verified" : "Unverified"}</strong>
            </p>
            <p>
              Coins: <strong>{user.hourlyRate}</strong>
            </p>
          </div>
        </div>

        <div className="actions">
          <button
            className="btn call-btn-modal"
            onClick={initiateCall}
            disabled={loading || !user.isVerified}
          >
            {loading ? "Calling" : "Call"}
          </button>
          <button className="btn message-btn">Message</button>
        </div>

        {!user.isVerified && (
          <button className="not-available-btn">Not available</button>
        )}
      </div>
    </div>
  );
};

export default CallModal;
