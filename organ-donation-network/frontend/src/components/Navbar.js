import React from "react";
import { useApp } from "../context/AppContext";

const ROLE_CONFIG = {
  hospital:  { emoji:"🏥", label:"Hospital",  color:"var(--primary-light)", bg:"rgba(108,99,255,0.12)", border:"rgba(108,99,255,0.3)" },
  donor:     { emoji:"❤️", label:"Donor",     color:"#fca5a5",              bg:"rgba(239,68,68,0.12)",  border:"rgba(239,68,68,0.3)" },
  recipient: { emoji:"🩺", label:"Recipient", color:"var(--secondary)",     bg:"rgba(6,214,160,0.12)",  border:"rgba(6,214,160,0.3)" },
};

export default function Navbar() {
  const { currentUser, logout } = useApp();
  const rc = currentUser ? ROLE_CONFIG[currentUser.role] : null;

  return (
    <nav className="navbar">
      <div className="container flex items-center justify-between w-full">
        {/* Brand */}
        <div className="nav-brand">
          <div className="nav-logo-icon"><span style={{fontSize:"1.1rem"}}>🫀</span></div>
          <span>Organ<span style={{color:"var(--primary-light)"}}>Chain</span></span>
        </div>

        {/* Right side */}
        {currentUser && rc && (
          <div className="flex items-center gap-4">
            {/* Role pill */}
            <div style={{ display:"flex", alignItems:"center", gap:"6px", padding:"6px 14px",
              background:rc.bg, border:`1px solid ${rc.border}`,
              borderRadius:"var(--radius-sm)", fontSize:"0.8rem", fontWeight:600, color:rc.color }}>
              {rc.emoji} {rc.label} Dashboard
            </div>

            {/* User name */}
            <div className="wallet-badge">
              <div className="wallet-dot" />
              <span style={{color:"var(--text-secondary)",fontSize:"0.8rem"}}>{currentUser.name}</span>
            </div>

            {/* Logout */}
            <button className="btn btn-ghost btn-sm" onClick={logout} style={{gap:"6px"}}>
              ⇄ Switch Role
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}
