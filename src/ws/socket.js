import { Client } from "@stomp/stompjs";
import SockJS from "sockjs-client";

let client = null;

/**
 *
 * @param {string} token - JWT token for authentication
 * @param {function} onNotification - Callback function to handle incoming noftifications
 * @param {function} onCall - Callback function to handle incoming calls
 */

export function connectSocket(onNotification, onCall) {
  if (client && client.active) {
    return;
  }
  const token = localStorage.getItem("token");
  console.log(token);

  client = new Client({
    webSocketFactory: () => new SockJS(`http://localhost:8080/ws`),
    reconnectDelay: 5000,
    debug: () => {},

    onConnect: () => {
      console.log("WebSocket connected");

      const headers = {
        Authorization: `Bearer ${token}`,
      };

      client.subscribe(
        "/user/queue/notifications",
        (message) => {
          if (onNotification) onNotification(JSON.parse(message.body));
        },
        headers
      );

      client.subscribe(
        "/user/queue/calls",
        (message) => {
          if (onCall) onCall(JSON.parse(message.body));
        },
        headers
      );
    },

    onWebSocketError: (err) => {
      console.error("WebSocket error", err);
    },
    nStompError: (frame) => {
      console.error("STOMP error", frame);
    },
  });

  client.activate();
}

export function disconnectSocket() {
  if (client) {
    client.deactivate();
    client = null;
  }
}
