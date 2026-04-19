import React, { useContext } from 'react'
import { ChatContext } from '../globalChanges/contextApi/context'

function Notification({ show, notifications = [] }) {
    const { theme } = useContext(ChatContext);
    const isDark = theme === "dark";

    if (!show) return null;

    return (
        <div
            style={{
                position: "absolute",
                top: "68px",
                right: 0,
                width: "320px",
                height: "400px",
                background: isDark ? "#1e1e2f" : "#ffffff",
                color: isDark ? "#ffffff" : "#000000",
                borderRadius: "10px",
                boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
                zIndex: 1000,
                display: "flex",
                flexDirection: "column",
                border: isDark ? "1px solid #333" : "1px solid #eee"
            }}
        >


            <div
                style={{
                    padding: "10px",
                    borderBottom: isDark ? "1px solid #333" : "1px solid #eee",
                    fontWeight: "bold"
                }}>
                Notifications
            </div>


            <div
                style={{
                    flex: 1,
                    overflowY: "auto",
                    padding: "10px"
                }}>
                {notifications.length > 0 ? (
                    notifications.map((item, index) => (
                        <div
                            key={index}
                            style={{
                                padding: "8px",
                                borderBottom: isDark ? "1px solid #333" : "1px solid #f1f1f1",
                                color: isDark ? "#ddd" : "#333"
                            }}>
                            {item}
                        </div>
                    ))
                ) : (
                    <p style={{ color: isDark ? "#aaa" : "#666" }}>
                        No notifications
                    </p>
                )}
            </div>

        </div>
    )
}

export default Notification