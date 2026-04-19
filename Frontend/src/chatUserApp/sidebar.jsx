import React, { useContext, useState } from 'react'
import { CiSearch } from "react-icons/ci";
import { ChatContext } from '../globalChanges/contextApi/context';
import { Link } from 'react-router-dom';

function Sidebar() {
    const { theme } = useContext(ChatContext);
    const [searchBtn, setSearchBtn] = useState(false);
    const [activeIndex, setActiveIndex] = useState(null);

    const isDark = theme === "dark";

    const users = [
        { id: "1", name: "Anna Johnson", msg: "Hey! How is it going today?", time: "09:15 AM", count: 4 },
        { id: "2", name: "Brian Carter", msg: "Can you help me figure this out?", time: "09:22 AM", count: 0 },
        { id: "3", name: "Clara Smith", msg: "OMG, you won’t believe...", time: "09:30 AM", count: 0 },
        { id: "4", name: "David Brown", msg: "Do you have a minute to talk?", time: "09:45 AM", count: 1 },
        { id: "5", name: "Henry Moore", msg: "Just checking in...", time: "10:35 AM", count: 5 },
         { id: "6", name: "Anna Johnson", msg: "Hey! How is it going today?", time: "09:15 AM", count: 4 },
        { id: "7", name: "Brian Carter", msg: "Can you help me figure this out?", time: "09:22 AM", count: 0 },
        { id: "8", name: "Clara Smith", msg: "OMG, you won’t believe...", time: "09:30 AM", count: 0 },
        { id: "9", name: "David Brown", msg: "Do you have a minute to talk?", time: "09:45 AM", count: 1 },
        { id: "10", name: "Henry Moore", msg: "Just checking in...", time: "10:35 AM", count: 5 },
    ];

    return (
        <div className='d-flex flex-column h-100'
            style={{
                background: isDark ? "#1e1e2f" : "#ffffff",
                color: isDark ? "#ffffff" : "#000000"
            }}>

            {/* Top */}
            <div className='d-flex justify-content-between align-items-center p-2 border-bottom'
                style={{ borderColor: isDark ? "#333" : "#ddd" }}>
                <h5 className='m-0 p-2'>Messages</h5>

                {searchBtn ? (
                    <input
                        type="text"
                        className='form-control w-75'
                        placeholder='Search...'
                        onBlur={() => setSearchBtn(false)}
                        style={{
                            background: isDark ? "#2a2a3d" : "#f1f1f1",
                            color: isDark ? "#fff" : "#000",
                            border: "none"
                        }} />
                ) : (
                    <CiSearch
                        size={22}
                        style={{ cursor: "pointer" }}
                        color={isDark ? 'white' : 'black'}
                        onClick={() => setSearchBtn(true)}
                    />
                )}
            </div>

            <div className='flex-grow-1 overflow-auto px-2' style={{ maxHeight:"70vh" ,minHeight:"60vh" }}>
                {users.map((user, index) => (
                    <Link to={`${user.id}`}
                        key={index}
                        onClick={() => setActiveIndex(index)}
                        className='d-flex align-items-center justify-content-between p-2 rounded mb-2 text-decoration-none'
                        style={{
                            cursor: "pointer",
                            background:activeIndex === index
                                    ? (isDark ? "#2a2a3d" : "#e9ecef")
                                    : "transparent",
                            color: isDark ? "#fff" : "#000"
                        }}>

                        <div className='d-flex align-items-center gap-2'>
                            <img
                                src={`https://i.pravatar.cc/40?img=${index + 1}`}
                                alt=""
                                className='rounded-circle'
                                width="40"
                                height="40"
                            />
                            <div>
                                <div className='fw-bold small'>{user.name}</div>
                                <div style={{ color: isDark ? "#bbb" : "#666" }} className='small'>
                                    {user.msg}
                                </div>
                            </div>
                        </div>

                        <div className='text-end'>
                            <div style={{ color: isDark ? "#aaa" : "#777" }} className='small'>
                                {user.time}
                            </div>
                            {user.count > 0 && (
                                <span className='badge bg-warning text-dark rounded-pill'>
                                    {user.count}
                                </span>
                            )}
                        </div>

                    </Link>
                ))}
            </div>

        </div>
    )
}

export default Sidebar