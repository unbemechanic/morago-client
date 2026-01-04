import { Client } from "@stomp/stompjs";
import { createContext, useContext, useEffect, useRef, useState } from "react";

const WebSocketContext = createContext();

export const WebSocketProvider = ({ children }) => {
  const clientRef = useRef(null);
  const [connected, setConnected] = useState(false);

  const connect = () => {
    if (clientRef.current?.active) return;

    const token = localStorage.getItem("token");
    if (!token) {
      console.error("No token found for WebSocket connection");
      return;
    }

    const client = new Client({
      brokerURL: `ws://localhost:8080/ws?token=${token}`,
      reconnectDelay: 5000,
      heartbeatIncoming: 10000,
      heartbeatOutgoing: 10000,

      onConnect: () => {
        console.log("WebSocket connected");
        setConnected(true);

        //Notification subscription
        client.subscribe("/user/queue/notifications", (message) => {
          const payload = JSON.parse(message.body);
          console.log("Nofification received: ", payload);

          window.dispatchEvent(
            new CustomEvent("notification", { detail: payload })
          );
        });

        // //Call subscription
        // client.subscribe("/user/queue/calls", (message) => {
        //   const payload = JSON.parse(message.body);
        //   console.log("Call event received: ", payload);
        //   window.dispatchEvent(new CustomEvent("call", { detail: payload }));
        // });
      },

      onDisconnect: () => {
        console.log("WebSocket disconnected");
        setConnected(false);
      },

      onStompError: (frame) => {
        console.error("STOMP error", frame.headers["message"], frame.body);
      },

      onWebSocketError: (error) => {
        console.error("WebSocket error", error);
      },
    });
    client.activate();
    clientRef.current = client;
  };

  const disconnect = () => {
    if (clientRef.current) {
      clientRef.current.deactivate();
      clientRef.current = null;
      setConnected(false);
    }
  };

  const send = (destination, body) => {
    if (!clientRef.current || !connected) {
      console.warn("WebSocket is not connected");
      return;
    }

    clientRef.current.publish({ destination, body: JSON.stringify(body) });
  };

  useEffect(() => {
    connect();
    return () => disconnect();
  }, []);
  return (
    <WebSocketContext.Provider value={{ connected, connect, disconnect, send }}>
      {children}
    </WebSocketContext.Provider>
  );
};

export const useWebSocket = () => useContext(WebSocketContext);
