import React, { useState } from "react";
import { useApp } from "../context/AppContext";

export default function LoginPage() {
  const { login, VALID_HOSPITALS } = useApp();
  const [step, setStep]       = useState("role");   // "role" | "name"
  const [selectedRole, setSelectedRole] = useState(null);
  const [name, setName]       = useState("");
  const [hospitalId, setHospitalId] = useState("");
  const [error, setError]     = useState("");

  const roles = [
    {
      id: "hospital",
      icon: "🏥",
      title: "Hospital",
      desc: "Manage the network, approve registrations & match organs",
      color: "#6c63ff",
      bg: "rgba(108,99,255,0.1)",
      border: "rgba(108,99,255,0.3)",
      features: ["Approve / reject donor & recipient applications","View all registered users","Run the organ-matching engine","Monitor live network statistics"],
    },
    {
      id: "donor",
      icon: "❤️",
      title: "Organ Donor",
      desc: "Pledge your organs and potentially save multiple lives",
      color: "#ef4444",
      bg: "rgba(239,68,68,0.1)",
      border: "rgba(239,68,68,0.3)",
      features: ["Register as an organ donor","Choose which organ to pledge","Track your application status","View your approved donor profile"],
    },
    {
      id: "recipient",
      icon: "🩺",
      title: "Organ Recipient",
      desc: "Register your need and search for a compatible donor",
      color: "#06d6a0",
      bg: "rgba(6,214,160,0.1)",
      border: "rgba(6,214,160,0.3)",
      features: ["Apply for an organ transplant","Track your application status","Find compatible matched donors","View blood-compatibility guide"],
    },
  ];

  function handleRoleSelect(role) {
    setSelectedRole(role);
    setStep("name");
    setError("");
  }

  function handleLogin(e) {
    e.preventDefault();
    if (selectedRole === "hospital") {
      if (!hospitalId.trim()) { setError("Please enter your Hospital ID."); return; }
      if (!VALID_HOSPITALS[hospitalId.trim()]) {
        setError("Invalid Hospital ID. Please check your credentials.");
        return;
      }
      login("hospital", "", { hospitalId: hospitalId.trim() });
    } else {
      if (!name.trim()) { setError("Please enter your name."); return; }
      login(selectedRole, name.trim());
    }
  }

  const chosenRole = roles.find(r => r.id === selectedRole);

  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      padding: "0 24px 60px",
      paddingTop: step === "role" ? "80px" : "100px",
      position: "relative",
      overflow: "hidden",
    }}>

      {/* Background glow blobs */}
      <div style={{ position:"absolute", top:"15%", left:"20%", width:"500px", height:"500px",
        background:"radial-gradient(circle, rgba(108,99,255,0.08) 0%, transparent 70%)", pointerEvents:"none" }} />
      <div style={{ position:"absolute", bottom:"10%", right:"15%", width:"400px", height:"400px",
        background:"radial-gradient(circle, rgba(6,214,160,0.06) 0%, transparent 70%)", pointerEvents:"none" }} />

      {/* ————— HERO ————— */}
      <div style={{ textAlign:"center", maxWidth:"680px", marginBottom:"56px", position:"relative" }}>
        <div style={{ display:"inline-block", fontSize:"3.5rem", marginBottom:"16px" }} className="heartbeat">🫀</div>

        <div style={{ display:"inline-flex", alignItems:"center", gap:"8px", padding:"5px 14px",
          background:"rgba(108,99,255,0.12)", border:"1px solid rgba(108,99,255,0.3)",
          borderRadius:"100px", fontSize:"0.78rem", color:"var(--primary-light)", fontWeight:600,
          marginBottom:"20px" }}>
          🔗 Decentralised Organ Donation Network
        </div>

        <h1 style={{ fontSize:"3rem", fontWeight:900, lineHeight:1.1, marginBottom:"16px" }}>
          Save Lives with{" "}
          <span className="gradient-text">Transparent</span>
          <br />Organ Donation
        </h1>
        <p style={{ fontSize:"1.05rem", lineHeight:1.7, color:"var(--text-secondary)", maxWidth:"520px", margin:"0 auto" }}>
          A secure platform connecting organ donors with recipients —
          fully transparent, traceable, and managed by verified hospitals.
        </p>
      </div>

      {/* ————— STEP 1: ROLE SELECTION ————— */}
      {step === "role" && (
        <>
          {/* Stats strip */}
          <div style={{ display:"flex", gap:"48px", marginBottom:"48px", flexWrap:"wrap", justifyContent:"center" }}>
            {[["2,400+","Lives Saved"],["10K+","Registered Donors"],["98%","Match Accuracy"],["24/7","Platform Uptime"]].map(([v,l])=>(
              <div key={l} style={{textAlign:"center"}}>
                <div style={{fontSize:"1.6rem",fontWeight:800,background:"linear-gradient(135deg,var(--primary-light),var(--secondary))",
                  WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>{v}</div>
                <div style={{fontSize:"0.78rem",color:"var(--text-muted)",marginTop:"4px"}}>{l}</div>
              </div>
            ))}
          </div>

          <h2 style={{ fontSize:"1.5rem", fontWeight:700, marginBottom:"8px" }}>Select Your Role</h2>
          <p style={{ color:"var(--text-muted)", marginBottom:"36px", fontSize:"0.88rem" }}>
            Click the dashboard that matches your involvement
          </p>

          <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:"20px", width:"100%", maxWidth:"960px" }}>
            {roles.map(r => (
              <div key={r.id} onClick={() => handleRoleSelect(r.id)}
                style={{ background:"var(--bg-card)", border:`2px solid var(--border)`,
                  borderRadius:"var(--radius-xl)", padding:"32px", cursor:"pointer",
                  transition:"all 0.3s", textAlign:"center", position:"relative", overflow:"hidden" }}
                onMouseEnter={e => { e.currentTarget.style.borderColor=r.color; e.currentTarget.style.transform="translateY(-8px)"; e.currentTarget.style.boxShadow=`0 20px 60px ${r.bg}`; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor="var(--border)"; e.currentTarget.style.transform=""; e.currentTarget.style.boxShadow=""; }}
              >
                <span style={{ fontSize:"2.8rem", display:"block", marginBottom:"14px" }} className="heartbeat">{r.icon}</span>
                <h3 style={{ fontSize:"1.2rem", marginBottom:"8px" }}>{r.title}</h3>
                <p style={{ fontSize:"0.82rem", color:"var(--text-muted)", marginBottom:"16px", lineHeight:1.6 }}>{r.desc}</p>
                <ul style={{ listStyle:"none", textAlign:"left", display:"flex", flexDirection:"column", gap:"6px", marginBottom:"20px" }}>
                  {r.features.map(f => (
                    <li key={f} style={{ fontSize:"0.79rem", color:"var(--text-muted)", display:"flex", alignItems:"flex-start", gap:"7px" }}>
                      <span style={{ color:"var(--secondary)", fontWeight:700, flexShrink:0 }}>✓</span>{f}
                    </li>
                  ))}
                </ul>
                <button className="btn btn-primary btn-sm" style={{ width:"100%", background:`linear-gradient(135deg, ${r.color}, ${r.color}cc)`, boxShadow:`0 4px 14px ${r.bg}` }}>
                  Enter Dashboard →
                </button>
              </div>
            ))}
          </div>
        </>
      )}

      {/* ————— STEP 2: NAME / ID ENTRY ————— */}
      {step === "name" && chosenRole && (
        <div className="card" style={{ maxWidth:"460px", width:"100%", textAlign:"center" }}>
          <div style={{ fontSize:"3rem", marginBottom:"12px" }}>{chosenRole.icon}</div>
          <h2 style={{ fontSize:"1.5rem", marginBottom:"6px" }}>{chosenRole.title}</h2>
          <p style={{ color:"var(--text-muted)", fontSize:"0.875rem", marginBottom:"28px" }}>
            {selectedRole === "hospital" ? "Enter your registered Hospital ID to access the dashboard" : "Enter your name to continue to the dashboard"}
          </p>

          <form onSubmit={handleLogin}>
            {selectedRole === "hospital" ? (
              <div className="form-group" style={{ textAlign:"left" }}>
                <label className="form-label">Hospital ID (e.g. HOSP-001)</label>
                <input
                  className="form-input"
                  placeholder="Enter your unique Hospital ID"
                  value={hospitalId}
                  onChange={e => { setHospitalId(e.target.value); setError(""); }}
                  autoFocus
                />
                {error && <span style={{ fontSize:"0.8rem", color:"var(--danger)", marginTop:"4px", display:"block" }}>{error}</span>}
              </div>
            ) : (
              <div className="form-group" style={{ textAlign:"left" }}>
                <label className="form-label">Your Name</label>
                <input
                  className="form-input"
                  placeholder="e.g. Dr. Ravi Kumar"
                  value={name}
                  onChange={e => { setName(e.target.value); setError(""); }}
                  autoFocus
                />
                {error && <span style={{ fontSize:"0.8rem", color:"var(--danger)", marginTop:"4px", display:"block" }}>{error}</span>}
              </div>
            )}

            <div style={{ display:"flex", gap:"10px", marginTop:"4px" }}>
              <button type="button" className="btn btn-ghost" style={{ flex:1 }} onClick={() => setStep("role")}>
                ← Back
              </button>
              <button type="submit" className="btn btn-primary" style={{ flex:2 }}>
                Enter Dashboard →
              </button>
            </div>
          </form>
        </div>
      )}

      {/* ————— HOW IT WORKS (only on role step) ————— */}
      {step === "role" && (
        <div style={{ width:"100%", maxWidth:"760px", marginTop:"60px" }}>
          <h2 style={{ textAlign:"center", fontSize:"1.35rem", fontWeight:700, marginBottom:"24px", color:"var(--text-secondary)" }}>
            How It Works
          </h2>
          <div style={{ display:"flex", flexDirection:"column", gap:"12px" }}>
            {[
              { n:"1", title:"Choose Your Role", desc:"Select Admin, Donor, or Recipient to access your personalised dashboard." },
              { n:"2", title:"Register or Log In", desc:"Donors and recipients register their details. Admin manages the platform." },
              { n:"3", title:"Get Verified", desc:"Admin reviews each application and approves or rejects it." },
              { n:"4", title:"Match & Save Lives", desc:"Compatible donors and recipients are matched automatically by blood group and organ type." },
            ].map(s => (
              <div key={s.n} className="step-item">
                <div className="step-number">{s.n}</div>
                <div>
                  <div style={{ fontWeight:600, color:"var(--text-primary)", marginBottom:"3px" }}>{s.title}</div>
                  <div style={{ fontSize:"0.85rem", color:"var(--text-muted)" }}>{s.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
