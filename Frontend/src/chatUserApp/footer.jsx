import React, { useContext } from 'react'
import { ChatContext } from '../globalChanges/contextApi/context'

function Footer() {
  const { theme } = useContext(ChatContext);
  const isDark = theme === "dark";

  return (
    <footer
      className='d-flex justify-content-between align-items-center px-3 py-2 rounded'
      style={{
        background: isDark ? "#1e1e2f" : "#ffffff",
        color: isDark ? "#ffffff" : "#000000",
        borderTop: isDark ? "1px solid #333" : "1px solid #ddd"
      }}>
      <div className='small'>
        © {new Date().getFullYear()} ChatApp
      </div>

      <div className='d-flex gap-3 small'>
        <span style={{ cursor: "pointer" }}>Privacy</span>
        <span style={{ cursor: "pointer" }}>Terms</span>
        <span style={{ cursor: "pointer" }}>Help</span>
      </div>
    </footer>
  )
}

export default Footer