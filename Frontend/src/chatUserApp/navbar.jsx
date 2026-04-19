import React, { useContext, useState } from 'react'
import { Link } from 'react-router-dom'
import { IoNotifications } from "react-icons/io5";
import { RiMessage2Line } from "react-icons/ri";
import { ChatContext } from '../globalChanges/contextApi/context';
import Notification from '../components/notification';

function Navbar() {
    const { theme, user, handleLogout, toggleTheme } = useContext(ChatContext);
    const [showNotification, setshowNotification] = useState(false);
    const isDark = theme === "dark";


    return (
        <nav
            className='navbar row d-flex justify-content-between align-items-center px-3 py-2 rounded'
            style={{
                background: isDark ? "#1e1e2f" : "#ffffff",
                color: isDark ? "#ffffff" : "#000000",
                position: "relative"
            }}
        >
            <div className='logo col-md-5'>
                <h3 style={{ margin: 0 }}>chatApp</h3>
            </div>

            <div className='col-md-7 d-flex justify-content-end align-items-center gap-4'>

                <form>
                    <input
                        type="text"
                        placeholder='search name...'
                        className='rounded px-2 py-1'
                        style={{
                            width: "300px",
                            border: "none",
                            outline: "none",
                            background: isDark ? "#2a2a3d" : "#f1f1f1",
                            color: isDark ? "#fff" : "#000"
                        }}
                    />
                </form>

                <button
                    onClick={() => setshowNotification(prev => !prev)}
                    style={{
                        background: "none",
                        border: "none",
                        cursor: "pointer"
                    }}
                >
                    <IoNotifications color={isDark ? '#fff' : '#000'} size={25} />
                </button>

                <Link to="#">
                    <RiMessage2Line color={isDark ? '#fff' : '#000'} size={25} />
                </Link>

                <button
                    onClick={toggleTheme}
                    style={{
                        background: isDark ? "#2a2a3d" : "#eaeaea",
                        border: "none",
                        borderRadius: "6px",
                        padding: "5px 10px",
                        cursor: "pointer",
                        color: isDark ? "#fff" : "#000"
                    }}>
                    {isDark ? "🌙" : "☀️"}
                </button>

                {!user ? (
                    <div className="dropdown">
                        <div
                            className="dropdown-toggle d-flex align-items-center"
                            data-bs-toggle="dropdown"
                            role="button"
                            style={{ cursor: "pointer" }}>
                            <img
                                src={user?.profile?.profilePic}
                                alt="user"
                                width="30"
                                height="30"
                                className="rounded-circle border"
                            />
                            <span className="d-none d-lg-inline ms-2 small">
                                {user?.name}
                            </span>
                        </div>
                        <ul
                            className="dropdown-menu dropdown-menu-end shadow border-0 mt-2"
                            style={{
                                background: isDark ? "#2a2a3d" : "#fff",
                                color: isDark ? "#fff" : "#000"
                            }}>
                            <li>
                                <Link className="dropdown-item" to="profile">
                                    Profile
                                </Link>
                            </li>

                            <li>
                                <Link className="dropdown-item" to="settings">
                                    Setting
                                </Link>
                            </li>
                            <li>
                                <hr className="dropdown-divider" />
                            </li>
                            <li>
                                <button
                                    onClick={handleLogout}
                                    className="dropdown-item text-danger">
                                    Logout
                                </button>
                            </li>
                        </ul>
                    </div>
                ) : (
                    <div className='d-flex gap-2'>
                        <Link
                            to="/login"
                            className="btn btn-sm btn-primary fw-bold"
                        >
                            Login
                        </Link>
                        <Link
                            to="/signup"
                            className="btn btn-sm btn-outline-primary fw-bold"
                        >
                            Signup
                        </Link>
                    </div>
                )}
            </div>

            {showNotification && (
                <Notification show={showNotification} />
            )}
        </nav>
    )
}

export default Navbar