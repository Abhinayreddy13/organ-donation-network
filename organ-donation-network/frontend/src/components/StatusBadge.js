import React from "react";

const STATUS_CONFIG = {
  0: { label: "Pending", className: "badge-pending", icon: "⏳" },
  1: { label: "Approved", className: "badge-approved", icon: "✅" },
  2: { label: "Rejected", className: "badge-rejected", icon: "❌" },
  Pending: { label: "Pending", className: "badge-pending", icon: "⏳" },
  Approved: { label: "Approved", className: "badge-approved", icon: "✅" },
  Rejected: { label: "Rejected", className: "badge-rejected", icon: "❌" },
  PENDING: { label: "Pending", className: "badge-pending", icon: "⏳" },
  VERIFIED: { label: "Verified", className: "badge-approved", icon: "✅" },
};

function StatusBadge({ status }) {
  const config = STATUS_CONFIG[status] ?? {
    label: String(status),
    className: "badge-info",
    icon: "ℹ️",
  };

  return (
    <span className={`badge ${config.className}`}>
      {config.icon} {config.label}
    </span>
  );
}

export default StatusBadge;
