import React, { useContext } from 'react'
import Navbar from './navbar'
import Sidebar from './sidebar'
import Footer from './footer'
import { Outlet } from 'react-router-dom'
import { ChatContext } from '../globalChanges/contextApi/context'

function Landing() {
    const { theme } = useContext(ChatContext);
    const isDark = theme === "dark";

    return (
        <div 
            className='vh-100 d-flex flex-column p-3'
            style={{ background: isDark ? "#121212" : "#f5f5f5" }}>

            {/* Navbar */}
            <div className='mb-3'>
                <div 
                    className='rounded shadow-sm px-3 py-1'
                    style={{ 
                        background: isDark ? "#1e1e2f" : "#ffffff",
                        color: isDark ? "#fff" : "#000"
                    }}
                >
                    <Navbar />
                </div>
            </div>

            <div className='flex-grow-1 d-flex'>
                <div className='container-fluid d-flex flex-column h-100 contanier-main'  >

                    <div className='row flex-grow-1 g-3' >

                        <div className='col-md-3 d-flex' >
                            <div 
                                className='rounded shadow-sm flex-grow-1 overflow-hidden'
                                style={{ 
                                    background: isDark ? "#1e1e2f" : "#ffffff",
                                    color: isDark ? "#fff" : "#000"
                                }}>
                                <Sidebar />
                            </div>
                        </div>

                        <div className='col-md-9 d-flex' >
                            <div 
                                className='rounded shadow-sm flex-grow-1 overflow-auto'
                                style={{ 
                                    background: isDark ? "#1e1e2f" : "#ffffff",
                                    color: isDark ? "#fff" : "#000"
                                }}>
                                <Outlet />
                            </div>
                        </div>

                    </div>

                </div>
            </div>

            {/* Footer */}
            <div className='mt-3'>
                <div 
                    className='rounded shadow-sm text-center py-2'
                    style={{ 
                        background: isDark ? "#1e1e2f" : "#ffffff",
                        color: isDark ? "#fff" : "#000"
                    }}
                >
                    <Footer />
                </div>
            </div>

        </div>
    )
}

export default Landing