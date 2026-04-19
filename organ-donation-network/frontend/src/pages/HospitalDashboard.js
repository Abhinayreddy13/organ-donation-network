import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import StatCard from "../components/StatCard";
import StatusBadge from "../components/StatusBadge";

const ORGAN_EMOJI = { kidney:"🫘", liver:"🫀", heart:"❤️", lungs:"🫁", lung:"🫁", cornea:"👁️", bone:"🦴" };
const ge = o => ORGAN_EMOJI[o?.toLowerCase()] ?? "🫀";

export default function HospitalDashboard() {
  const { donors, recipients, approveDonor, rejectDonor, approveRecipient, rejectRecipient, findMatches, currentUser } = useApp();
  const [activeTab, setActiveTab] = useState("overview");
  const [matchResult, setMatchResult] = useState(null); // { recipientId, matches[] }
  const [toast, setToast] = useState(null);

  function showToast(msg, type = "success") {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  }

  function handleApproveDonor(id)    { approveDonor(id);    showToast("Donor approved ✅"); }
  function handleRejectDonor(id)     { rejectDonor(id);     showToast("Donor rejected", "error"); }
  function handleApproveRecipient(id){ approveRecipient(id);showToast("Recipient approved ✅"); }
  function handleRejectRecipient(id) { rejectRecipient(id); showToast("Recipient rejected", "error"); }

  function handleMatch(rid) {
    const matches = findMatches(rid);
    setMatchResult({ recipientId: rid, matches });
    if (matches.length === 0) showToast("No compatible donors found yet", "error");
    else showToast(`${matches.length} compatible donor(s) found 🎉`);
  }

  const pendingDonors    = donors.filter(d => d.status === "Pending");
  const approvedDonors   = donors.filter(d => d.status === "Approved");
  const pendingRecip     = recipients.filter(r => r.status === "Pending");
  const approvedRecip    = recipients.filter(r => r.status === "Approved");

  const tabs = [
    { id:"overview",   label:"📊 Overview" },
    { id:"donors",     label:"❤️ Donors" },
    { id:"recipients", label:"🩺 Recipients" },
    { id:"matching",   label:"🔗 Matching" },
  ];

  const matchedRecipient = matchResult ? recipients.find(r => r.id === matchResult.recipientId) : null;

  return (
    <div className="page-wrapper">
      <div className="container">

        {/* Toast */}
        {toast && (
          <div style={{ position:"fixed", top:"88px", right:"24px", zIndex:300,
            padding:"14px 20px", borderRadius:"var(--radius-md)", maxWidth:"360px",
            background: toast.type==="error" ? "rgba(239,68,68,0.15)" : "rgba(16,185,129,0.15)",
            border: toast.type==="error" ? "1px solid rgba(239,68,68,0.4)" : "1px solid rgba(16,185,129,0.4)",
            color: toast.type==="error" ? "var(--danger)" : "var(--success)",
            fontWeight:500, fontSize:"0.875rem", boxShadow:"var(--shadow-md)" }}>
            {toast.msg}
          </div>
        )}

        <div className="dashboard-content">

          {/* Header */}
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <div style={{ display:"inline-flex", alignItems:"center", gap:"8px", padding:"4px 12px",
                background:"rgba(108,99,255,0.12)", border:"1px solid rgba(108,99,255,0.25)",
                borderRadius:"100px", fontSize:"0.75rem", color:"var(--primary-light)", fontWeight:600, marginBottom:"8px" }}>
                🏥 HOSPITAL ADMINISTRATOR
              </div>
              <h1 style={{ fontSize:"2rem" }}>Hospital Dashboard</h1>
              <p>Welcome back, <strong style={{color:"var(--text-primary)"}}>{currentUser?.name}</strong> — oversee and manage the organ donation network</p>
            </div>
          </div>

          {/* Stats */}
          <div className="stats-grid">
            <StatCard label="Total Donors"      value={donors.length}    icon="❤️" color="purple" />
            <StatCard label="Total Recipients"  value={recipients.length} icon="🩺" color="blue" />
            <StatCard label="Pending Approvals" value={pendingDonors.length + pendingRecip.length} icon="⏳" color="red" />
            <StatCard label="Approved Donors"   value={approvedDonors.length} icon="✅" color="teal" />
          </div>

          {/* Tabs */}
          <div className="tabs">
            {tabs.map(t => (
              <button key={t.id} className={`tab ${activeTab===t.id?"active":""}`} onClick={() => setActiveTab(t.id)}>
                {t.label}
              </button>
            ))}
          </div>

          {/* ── OVERVIEW ── */}
          {activeTab === "overview" && (
            <div style={{ display:"flex", flexDirection:"column", gap:"20px" }}>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"20px" }}>

                {/* Pending Donors */}
                <div className="card">
                  <div className="section-header">
                    <div className="section-title">⏳ Pending Donors</div>
                    <div className="section-subtitle">{pendingDonors.length} awaiting review</div>
                  </div>
                  {pendingDonors.length === 0 ? (
                    <div className="empty-state"><div className="empty-state-icon">✅</div><h4>All reviewed</h4></div>
                  ) : pendingDonors.map(d => (
                    <div key={d.id} style={{ display:"flex", alignItems:"center", gap:"12px", padding:"12px",
                      background:"var(--bg-glass)", border:"1px solid var(--border)", borderRadius:"var(--radius-sm)", marginBottom:"8px" }}>
                      <span style={{fontSize:"1.5rem"}}>{ge(d.organ)}</span>
                      <div style={{flex:1}}>
                        <div style={{fontWeight:600,color:"var(--text-primary)",fontSize:"0.9rem"}}>{d.name}</div>
                        <div style={{fontSize:"0.775rem",color:"var(--text-muted)"}}>{d.organ} • {d.bloodGroup} • {d.location}</div>
                      </div>
                      <button className="btn btn-secondary btn-sm" onClick={() => handleApproveDonor(d.id)}>Approve</button>
                      <button className="btn btn-danger btn-sm" onClick={() => handleRejectDonor(d.id)}>Reject</button>
                    </div>
                  ))}
                </div>

                {/* Pending Recipients */}
                <div className="card">
                  <div className="section-header">
                    <div className="section-title">⏳ Pending Recipients</div>
                    <div className="section-subtitle">{pendingRecip.length} awaiting review</div>
                  </div>
                  {pendingRecip.length === 0 ? (
                    <div className="empty-state"><div className="empty-state-icon">✅</div><h4>All reviewed</h4></div>
                  ) : pendingRecip.map(r => (
                    <div key={r.id} style={{ display:"flex", alignItems:"center", gap:"12px", padding:"12px",
                      background:"var(--bg-glass)", border:"1px solid var(--border)", borderRadius:"var(--radius-sm)", marginBottom:"8px" }}>
                      <span style={{fontSize:"1.5rem"}}>{ge(r.requiredOrgan)}</span>
                      <div style={{flex:1}}>
                        <div style={{fontWeight:600,color:"var(--text-primary)",fontSize:"0.9rem"}}>{r.name}</div>
                        <div style={{fontSize:"0.775rem",color:"var(--text-muted)"}}>Needs: {r.requiredOrgan} • {r.bloodGroup} • {r.location}</div>
                      </div>
                      <button className="btn btn-secondary btn-sm" onClick={() => handleApproveRecipient(r.id)}>Approve</button>
                      <button className="btn btn-danger btn-sm" onClick={() => handleRejectRecipient(r.id)}>Reject</button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Network summary */}
              <div className="card">
                <div className="section-header"><div className="section-title">🌐 Network Summary</div></div>
                <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:"16px" }}>
                  {[
                    { label:"Donor Approval Rate",    value: donors.length>0 ? Math.round(approvedDonors.length/donors.length*100)+"%" : "—" },
                    { label:"Recipient Approval Rate", value: recipients.length>0 ? Math.round(approvedRecip.length/recipients.length*100)+"%" : "—" },
                    { label:"Total Network Size",       value: donors.length + recipients.length },
                  ].map(s => (
                    <div key={s.label} style={{ padding:"20px", background:"var(--bg-glass)", border:"1px solid var(--border)", borderRadius:"var(--radius-md)", textAlign:"center" }}>
                      <div style={{ fontSize:"1.75rem", fontWeight:800, color:"var(--primary-light)", marginBottom:"6px" }}>{s.value}</div>
                      <div style={{ fontSize:"0.8rem", color:"var(--text-muted)" }}>{s.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ── DONORS TABLE ── */}
          {activeTab === "donors" && (
            <div className="card" style={{padding:0}}>
              <div style={{padding:"20px 24px",borderBottom:"1px solid var(--border)"}}>
                <div className="section-title">❤️ All Donors</div>
                <div className="section-subtitle">{donors.length} registered donors</div>
              </div>
              <div className="table-wrapper" style={{border:"none",borderRadius:0}}>
                <table>
                  <thead><tr>
                    <th>#</th><th>Name</th><th>Blood</th><th>Organ</th><th>Location</th><th>Phone</th><th>Status</th><th>Actions</th>
                  </tr></thead>
                  <tbody>
                    {donors.length === 0
                      ? <tr><td colSpan="8" style={{textAlign:"center",padding:"40px",color:"var(--text-muted)"}}>No donors yet</td></tr>
                      : donors.map((d,i) => (
                        <tr key={d.id}>
                          <td style={{color:"var(--text-muted)"}}>{i+1}</td>
                          <td style={{fontWeight:600,color:"var(--text-primary)"}}>{ge(d.organ)} {d.name}</td>
                          <td><span className="badge badge-info">{d.bloodGroup}</span></td>
                          <td style={{textTransform:"capitalize"}}>{d.organ}</td>
                          <td>📍 {d.location}</td>
                          <td>📞 {d.phone || "—"}</td>
                          <td><StatusBadge status={d.status} /></td>
                          <td>
                            {d.status === "Pending" ? (
                              <div style={{display:"flex",gap:"6px"}}>
                                <button className="btn btn-secondary btn-sm" onClick={() => handleApproveDonor(d.id)}>✅</button>
                                <button className="btn btn-danger btn-sm" onClick={() => handleRejectDonor(d.id)}>❌</button>
                              </div>
                            ) : <span style={{color:"var(--text-muted)",fontSize:"0.8rem"}}>—</span>}
                          </td>
                        </tr>
                      ))
                    }
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ── RECIPIENTS TABLE ── */}
          {activeTab === "recipients" && (
            <div className="card" style={{padding:0}}>
              <div style={{padding:"20px 24px",borderBottom:"1px solid var(--border)"}}>
                <div className="section-title">🩺 All Recipients</div>
                <div className="section-subtitle">{recipients.length} registered recipients</div>
              </div>
              <div className="table-wrapper" style={{border:"none",borderRadius:0}}>
                <table>
                  <thead><tr>
                    <th>#</th><th>Name</th><th>Blood</th><th>Organ Needed</th><th>Location</th><th>Phone</th><th>Status</th><th>Actions</th>
                  </tr></thead>
                  <tbody>
                    {recipients.length === 0
                      ? <tr><td colSpan="8" style={{textAlign:"center",padding:"40px",color:"var(--text-muted)"}}>No recipients yet</td></tr>
                      : recipients.map((r,i) => (
                        <tr key={r.id}>
                          <td style={{color:"var(--text-muted)"}}>{i+1}</td>
                          <td style={{fontWeight:600,color:"var(--text-primary)"}}>{ge(r.requiredOrgan)} {r.name}</td>
                          <td><span className="badge badge-info">{r.bloodGroup}</span></td>
                          <td style={{textTransform:"capitalize"}}>{r.requiredOrgan}</td>
                          <td>📍 {r.location}</td>
                          <td>📞 {r.phone || "—"}</td>
                          <td><StatusBadge status={r.status} /></td>
                          <td>
                            {r.status === "Pending" ? (
                              <div style={{display:"flex",gap:"6px"}}>
                                <button className="btn btn-secondary btn-sm" onClick={() => handleApproveRecipient(r.id)}>✅</button>
                                <button className="btn btn-danger btn-sm" onClick={() => handleRejectRecipient(r.id)}>❌</button>
                              </div>
                            ) : <span style={{color:"var(--text-muted)",fontSize:"0.8rem"}}>—</span>}
                          </td>
                        </tr>
                      ))
                    }
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ── MATCHING ── */}
          {activeTab === "matching" && (
            <div style={{display:"flex",flexDirection:"column",gap:"20px"}}>
              <div className="card" style={{padding:0}}>
                <div style={{padding:"20px 24px",borderBottom:"1px solid var(--border)"}}>
                  <div className="section-title">🔗 Organ Matching Engine</div>
                  <div className="section-subtitle">Find compatible donors for approved recipients</div>
                </div>
                <div className="table-wrapper" style={{border:"none",borderRadius:0}}>
                  <table>
                    <thead><tr><th>Recipient</th><th>Blood</th><th>Organ Needed</th><th>Location</th><th>Status</th><th>Action</th></tr></thead>
                    <tbody>
                      {recipients.length === 0
                        ? <tr><td colSpan="6" style={{textAlign:"center",padding:"32px",color:"var(--text-muted)"}}>No recipients yet</td></tr>
                        : recipients.map(r => (
                          <tr key={r.id}>
                            <td style={{fontWeight:600,color:"var(--text-primary)"}}>{r.name}</td>
                            <td><span className="badge badge-info">{r.bloodGroup}</span></td>
                            <td>{ge(r.requiredOrgan)} {r.requiredOrgan}</td>
                            <td>📍 {r.location}</td>
                            <td><StatusBadge status={r.status} /></td>
                            <td>
                              {r.status === "Approved"
                                ? <button className="btn btn-primary btn-sm" onClick={() => handleMatch(r.id)}>🔍 Find Matches</button>
                                : <span style={{fontSize:"0.8rem",color:"var(--text-muted)"}}>Approve first</span>}
                            </td>
                          </tr>
                        ))
                      }
                    </tbody>
                  </table>
                </div>
              </div>

              {matchResult && (
                <div className="card">
                  <div className="section-header">
                    <div className="section-title">
                      {matchResult.matches.length > 0 ? "✅ Compatible Donors Found" : "❌ No Matches Yet"}
                    </div>
                    <div className="section-subtitle">
                      {matchedRecipient ? `Results for ${matchedRecipient.name} (needs ${matchedRecipient.requiredOrgan} • ${matchedRecipient.bloodGroup})` : ""}
                    </div>
                  </div>
                  {matchResult.matches.length === 0 ? (
                    <div className="empty-state">
                      <div className="empty-state-icon">🔍</div>
                      <h4>No approved donors match this recipient's blood group and organ type yet.</h4>
                    </div>
                  ) : (
                    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(260px,1fr))",gap:"16px"}}>
                      {matchResult.matches.map(d => (
                        <div key={d.id} style={{ padding:"20px", background:"rgba(6,214,160,0.06)",
                          border:"1px solid rgba(6,214,160,0.2)", borderRadius:"var(--radius-md)" }}>
                          <div style={{display:"flex",alignItems:"center",gap:"12px",marginBottom:"12px"}}>
                            <span style={{fontSize:"2rem"}}>{ge(d.organ)}</span>
                            <div>
                              <div style={{fontWeight:700,color:"var(--text-primary)"}}>{d.name}</div>
                              <div style={{fontSize:"0.775rem",color:"var(--secondary)"}}>✅ Compatible</div>
                            </div>
                          </div>
                          <div style={{display:"flex",flexDirection:"column",gap:"4px",fontSize:"0.82rem",color:"var(--text-muted)"}}>
                            <span>🩸 {d.bloodGroup}</span>
                            <span>{ge(d.organ)} {d.organ}</span>
                            <span>📍 {d.location}</span>
                            {d.phone && <span>📞 {d.phone}</span>}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
