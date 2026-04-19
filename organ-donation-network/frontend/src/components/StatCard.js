import React from "react";

function StatCard({ label, value, icon, color = "purple", trend }) {
  return (
    <div className={`stat-card ${color}`}>
      <div
        className="stat-icon"
        style={{
          background:
            color === "purple"
              ? "rgba(108, 99, 255, 0.15)"
              : color === "teal"
              ? "rgba(6, 214, 160, 0.15)"
              : color === "red"
              ? "rgba(239, 68, 68, 0.15)"
              : color === "blue"
              ? "rgba(59, 130, 246, 0.15)"
              : "rgba(16, 185, 129, 0.15)",
        }}
      >
        {icon}
      </div>
      <div className="stat-value">{value}</div>
      <div className="stat-label">{label}</div>
      {trend && (
        <div
          style={{
            marginTop: "8px",
            fontSize: "0.75rem",
            color:
              trend > 0 ? "var(--success)" : trend < 0 ? "var(--danger)" : "var(--text-muted)",
          }}
        >
          {trend > 0 ? "↑" : trend < 0 ? "↓" : "—"} {Math.abs(trend)}% this week
        </div>
      )}
    </div>
  );
}

export default StatCard;
