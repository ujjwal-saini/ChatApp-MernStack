import React, { useContext } from 'react'
import { ChatContext } from '../globalChanges/contextApi/context'
import { IoCall, IoVideocam } from "react-icons/io5";

function ChatContainer({ selectedChat }) {
    const { theme } = useContext(ChatContext);
    const isDark = theme === "dark";

    const messages = [
        { text: "Hey 👋", sender: "other" },
        { text: "Hello! How are you?", sender: "me" },
        { text: "I’m good, what about you?", sender: "other" },
        { text: "All good here 😄", sender: "me" },
        { text: "Hey 👋", sender: "other" },
        { text: "Hello! How are you?", sender: "me" },
        { text: "I’m good, what about you?", sender: "other" },
        { text: "All good here 😄", sender: "me" },
        { text: "Hey 👋", sender: "other" },
        { text: "Hello! How are you?", sender: "me" },
        { text: "I’m good, what about you?", sender: "other" },
        { text: "All good here 😄", sender: "me" },
    ];

    return (
        <div className='d-flex flex-column h-100'
            style={{
                background: isDark ? "#121212" : "#ece5dd"
            }}
        >

            {/* Header */}
            <div
                className='d-flex justify-content-between align-items-center px-3 py-2'
                style={{
                    background: isDark ? "#1e1e2f" : "#f0f2f5",
                    borderBottom: isDark ? "1px solid #333" : "1px solid #ddd"
                }}
            >
                <div className='d-flex align-items-center gap-2'>
                    <img
                        src={selectedChat?.profilePic || "https://i.pravatar.cc/40"}
                        alt=""
                        className='rounded-circle'
                        width="40"
                        height="40"
                    />
                    <div>
                        <div style={{ color: isDark ? "#fff" : "#000" }}>
                            {selectedChat?.name || "User"}
                        </div>
                        <div className='small' style={{ color: isDark ? "#aaa" : "#666" }}>
                            online
                        </div>
                    </div>
                </div>

                <div className='d-flex gap-3'>
                    <IoCall size={22} color={isDark ? "#fff" : "#000"} style={{ cursor: "pointer" }} />
                    <IoVideocam size={24} color={isDark ? "#fff" : "#000"} style={{ cursor: "pointer" }} />
                </div>
            </div>

            {/* Chat Body */}
            <div
                className='flex-grow-1 p-3 overflow-auto'
                style={{
                    backgroundImage: isDark
                        ? "none"
                        : "url('https://www.transparenttextures.com/patterns/cubes.png')",
                        maxHeight:"60vh",
                        minHeight:"60vh"
                }}
            >
                {messages.map((msg, index) => (
                    <div
                        key={index}
                        className={`d-flex mb-2 ${msg.sender === "me" ? "justify-content-end" : "justify-content-start"}`}
                    >
                        <div
                            style={{
                                maxWidth: "60%",
                                padding: "8px 12px",
                                borderRadius: "10px",
                                background: msg.sender === "me"
                                    ? "#dcf8c6"
                                    : (isDark ? "#444457" : "#fff"),
                                color: isDark ? "#000000" : "#000000"
                            }}
                        >
                            {msg.text}
                        </div>
                    </div>
                ))}
            </div>

            {/* Input */}
            <div
                className='d-flex align-items-center gap-2 p-2'
                style={{
                    background: isDark ? "#1e1e2f" : "#f0f2f5",
                    borderTop: isDark ? "1px solid #333" : "1px solid #ddd"
                }}
            >
                <input
                    type="text"
                    placeholder='Type a message...'
                    className='form-control'
                    style={{
                        background: isDark ? "#2a2a3d" : "#fff",
                        color: isDark ? "#fff" : "#000",
                        border: "none"
                    }}
                />

                <button
                    className='btn'
                    style={{
                        background: "#25d366",
                        color: "#fff",
                        borderRadius: "50%",
                        width: "40px",
                        height: "40px"
                    }}
                >
                    ➤
                </button>
            </div>

        </div>
    )
}

export default ChatContainer