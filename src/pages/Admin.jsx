// import { useEffect, useRef, useState, useCallback } from "react";
// import { connectSocket, disconnectSocket } from "../ws/socket";

// /* ===============================
//    API helpers
// ================================ */
// const API_BASE = "http://localhost:8080";

// const fetchAdminNotifications = async (token) => {
//   const res = await fetch(`${API_BASE}/admin/notifications`, {
//     headers: { Authorization: `Bearer ${token}` },
//   });

//   if (!res.ok) {
//     throw new Error("Failed to fetch notifications");
//   }

//   return res.json();
// };

// const markNotificationRead = async (token, notificationId) => {
//   await fetch(`${API_BASE}/admin/notifications/${notificationId}/read`, {
//     method: "PATCH",
//     headers: { Authorization: `Bearer ${token}` },
//   });
// };

// /* ===============================
//    Component
// ================================ */
// const Admin = () => {
//   const [notifications, setNotifications] = useState([]);
//   const stompClientRef = useRef(null);
//   const token = localStorage.getItem("token");

//   /* -------------------------------
//      Initial fetch
//   -------------------------------- */
//   const loadNotifications = useCallback(async () => {
//     try {
//       const data = await fetchAdminNotifications(token);
//       setNotifications(data);
//     } catch (err) {
//       console.error(err);
//     }
//   }, [token]);

//   const handleNotification = (notification) => {
//     setNotifications((prev) => {
//       const exists = prev.some((n) => n.id === notification.id);
//       return exists ? prev : [notification, ...prev];
//     });
//   };

//   const handleCall = (callEvent) => {
//     setCalls((prev) => [callEvent, ...prev]); // add new call to top
//   };

//   /* -------------------------------
//      Mark as read
//   -------------------------------- */
//   const handleMarkAsRead = async (id) => {
//     try {
//       await markNotificationRead(token, id);

//       setNotifications((prev) =>
//         prev.map((n) => (n.id === id ? { ...n, isRead: true } : n))
//       );
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   /* -------------------------------
//      Lifecycle
//   -------------------------------- */
//   useEffect(() => {
//     loadNotifications();
//     connectSocket(handleNotification, handleCall);

//     return () => disconnectSocket();
//   }, [loadNotifications, token]);

//   /* -------------------------------
//      UI
//   -------------------------------- */
//   return (
//     <div style={styles.page}>
//       <h2 style={styles.title}>Admin Dashboard</h2>

//       <div style={styles.panel}>
//         <h3 style={styles.panelTitle}>Notifications</h3>

//         {notifications.length === 0 && (
//           <p style={styles.empty}>No notifications</p>
//         )}

//         <ul style={styles.list}>
//           {notifications.map((n) => (
//             <li
//               key={n.id}
//               style={{
//                 ...styles.item,
//                 backgroundColor: n.isRead ? "#f1f1f1" : "#e7efff",
//               }}
//               onClick={() => !n.isRead && handleMarkAsRead(n.id)}
//             >
//               <div style={styles.message}>{n.message}</div>
//               <div style={styles.status}>
//                 {n.isRead === true ? "Read" : "Unread"}
//               </div>
//             </li>
//           ))}
//         </ul>
//       </div>
//     </div>
//   );
// };

// export default Admin;

// const styles = {
//   page: {
//     background: "#f5f6fa",
//     minHeight: "100vh",
//     padding: "30px",
//     fontFamily: "Arial, sans-serif",
//   },
//   title: {
//     marginBottom: "20px",
//   },
//   notificationPanel: {
//     background: "white",
//     borderRadius: "8px",
//     padding: "20px",
//     maxWidth: "600px",
//     boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
//   },
//   panelTitle: {
//     marginBottom: "15px",
//   },
//   empty: {
//     color: "#777",
//   },
//   list: {
//     listStyle: "none",
//     padding: 0,
//     margin: 0,
//   },
//   notificationItem: {
//     padding: "12px",
//     borderRadius: "6px",
//     marginBottom: "10px",
//     cursor: "pointer",
//     transition: "background 0.2s",
//   },
//   message: {
//     fontWeight: "bold",
//   },
//   meta: {
//     fontSize: "12px",
//     color: "#555",
//   },
// };
