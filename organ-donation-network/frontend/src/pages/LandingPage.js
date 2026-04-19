import React, { useState } from "react";

function LandingPage({ account, onConnect, onRoleSelect }) {
  const [connecting, setConnecting] = useState(false);

  async function handleConnect() {
    setConnecting(true);
    try {
      await onConnect();
    } finally {
      setConnecting(false);
    }
  }

  const roles = [
    {
      id: "admin",
      icon: "🏥",
      title: "Admin / Hospital",
      desc: "Manage and oversee the entire organ donation network",
      color: "var(--primary)",
      features: [
        "Approve donor & recipient registrations",
        "View all network activity",
        "Monitor organ matching statistics",
        "Manage transplant records",
      ],
    },
    {
      id: "donor",
      icon: "❤️",
      title: "Organ Donor",
      desc: "Register to donate life-saving organs and tissues",
      color: "var(--danger)",
      features: [
        "Register as an organ donor",
        "Track registration status",
        "View pledge confirmation",
        "Update donor information",
      ],
    },
    {
      id: "recipient",
      icon: "🩺",
      title: "Organ Recipient",
      desc: "Register your need and find compatible organ donors",
      color: "var(--secondary)",
      features: [
        "Register as organ recipient",
        "Check waitlist position",
        "Find compatible organ donors",
        "Track match notifications",
      ],
    },
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "0 24px",
        paddingTop: "100px",
        paddingBottom: "60px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background glow */}
      <div
        style={{
          position: "absolute",
          top: "20%",
          left: "50%",
          transform: "translateX(-50%)",
          width: "600px",
          height: "600px",
          background:
            "radial-gradient(circle, rgba(108,99,255,0.12) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      {/* Hero */}
      <div style={{ textAlign: "center", maxWidth: "700px", marginBottom: "60px", position: "relative" }}>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            padding: "6px 16px",
            background: "rgba(108,99,255,0.12)",
            border: "1px solid rgba(108,99,255,0.3)",
            borderRadius: "100px",
            fontSize: "0.8rem",
            color: "var(--primary-light)",
            fontWeight: 600,
            marginBottom: "24px",
          }}
        >
          🔗 Blockchain-Powered Organ Matching
        </div>

        <h1
          style={{
            fontSize: "3.5rem",
            fontWeight: 900,
            lineHeight: 1.1,
            marginBottom: "20px",
          }}
        >
          Save Lives with{" "}
          <span className="gradient-text">Transparent</span>
          <br />
          Organ Donation
        </h1>

        <p
          style={{
            fontSize: "1.15rem",
            color: "var(--text-secondary)",
            lineHeight: 1.7,
            marginBottom: "36px",
            maxWidth: "560px",
            margin: "0 auto 36px",
          }}
        >
          A secure, decentralized platform connecting organ donors with recipients
          — powered by Ethereum blockchain for full transparency and immutability.
        </p>

        {!account ? (
          <button
            className="btn btn-primary btn-lg"
            onClick={handleConnect}
            disabled={connecting}
            style={{ fontFamily: "Inter, sans-serif" }}
          >
            {connecting ? (
              <>
                <div className="spinner" />
                Connecting...
              </>
            ) : (
              <>🦊 Connect MetaMask Wallet</>
            )}
          </button>
        ) : (
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "10px",
              padding: "12px 24px",
              background: "rgba(16,185,129,0.12)",
              border: "1px solid rgba(16,185,129,0.3)",
              borderRadius: "var(--radius-md)",
              color: "var(--success)",
              fontWeight: 600,
            }}
          >
            <div
              style={{
                width: "10px",
                height: "10px",
                borderRadius: "50%",
                background: "var(--success)",
                boxShadow: "0 0 10px var(--success)",
                animation: "pulse 2s infinite",
              }}
            />
            Wallet Connected: {account.slice(0, 8)}...{account.slice(-6)}
          </div>
        )}
      </div>

      {/* Stats Bar */}
      <div
        style={{
          display: "flex",
          gap: "48px",
          marginBottom: "60px",
          flexWrap: "wrap",
          justifyContent: "center",
        }}
      >
        {[
          { value: "2,400+", label: "Lives Saved" },
          { value: "10K+", label: "Registered Donors" },
          { value: "98%", label: "Match Accuracy" },
          { value: "24/7", label: "Network Uptime" },
        ].map((s) => (
          <div key={s.label} style={{ textAlign: "center" }}>
            <div
              style={{
                fontSize: "1.75rem",
                fontWeight: 800,
                background: "linear-gradient(135deg, var(--primary-light), var(--secondary))",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              {s.value}
            </div>
            <div style={{ fontSize: "0.8rem", color: "var(--text-muted)", marginTop: "4px" }}>
              {s.label}
            </div>
          </div>
        ))}
      </div>

      {/* Role Selection */}
      {account && (
        <div style={{ width: "100%", maxWidth: "960px" }}>
          <h2
            style={{
              textAlign: "center",
              marginBottom: "8px",
              fontSize: "1.75rem",
            }}
          >
            Select Your Dashboard
          </h2>
          <p
            style={{
              textAlign: "center",
              color: "var(--text-muted)",
              marginBottom: "36px",
              fontSize: "0.9rem",
            }}
          >
            Choose the role that matches your involvement in the network
          </p>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "20px" }}>
            {roles.map((r) => (
              <div
                key={r.id}
                className="role-card"
                onClick={() => onRoleSelect(r.id)}
                style={{ cursor: "pointer" }}
              >
                <span className="role-icon heartbeat">{r.icon}</span>
                <h3>{r.title}</h3>
                <p>{r.desc}</p>
                <ul className="role-features">
                  {r.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
                <button
                  className="btn btn-primary btn-sm"
                  style={{ marginTop: "20px", width: "100%" }}
                >
                  Enter Dashboard →
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* How it works (only before wallet connection) */}
      {!account && (
        <div style={{ width: "100%", maxWidth: "720px", marginTop: "20px" }}>
          <h2
            style={{
              textAlign: "center",
              marginBottom: "32px",
              fontSize: "1.5rem",
              color: "var(--text-secondary)",
              fontWeight: 600,
            }}
          >
            How It Works
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {[
              {
                step: "1",
                title: "Connect Your Wallet",
                desc: "Use MetaMask to securely identify yourself on the blockchain.",
              },
              {
                step: "2",
                title: "Choose Your Role",
                desc: "Register as a donor, recipient, or log in as hospital admin.",
              },
              {
                step: "3",
                title: "Get Verified",
                desc: "The hospital admin reviews and approves your registration.",
              },
              {
                step: "4",
                title: "Match & Save Lives",
                desc: "Algorithm matches compatible donors and recipients automatically.",
              },
            ].map((item) => (
              <div key={item.step} className="step-item">
                <div className="step-number">{item.step}</div>
                <div>
                  <div style={{ fontWeight: 600, color: "var(--text-primary)", marginBottom: "4px" }}>
                    {item.title}
                  </div>
                  <div style={{ fontSize: "0.875rem", color: "var(--text-muted)" }}>{item.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default LandingPage;
