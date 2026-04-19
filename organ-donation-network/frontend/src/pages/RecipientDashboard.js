import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import StatusBadge from "../components/StatusBadge";

const ORGAN_EMOJI = { kidney:"🫘", liver:"🫀", heart:"❤️", lungs:"🫁", lung:"🫁", cornea:"👁️", bone:"🦴" };
const ge = o => ORGAN_EMOJI[o?.toLowerCase()] ?? "🫀";

const ORGAN_OPTIONS = [
  { value:"kidney", label:"🫘 Kidney" },
  { value:"liver",  label:"🫀 Liver"  },
  { value:"heart",  label:"❤️ Heart"  },
  { value:"lungs",  label:"🫁 Lungs"  },
  { value:"cornea", label:"👁️ Cornea" },
  { value:"bone",   label:"🦴 Bone Marrow" },
];
const BLOOD_GROUPS = ["A+","A-","B+","B-","AB+","AB-","O+","O-"];

const STATUS_MSG = {
  Pending:  { icon:"⏳", title:"Application Under Review",      color:"var(--warning)", bg:"rgba(245,158,11,0.08)",  border:"rgba(245,158,11,0.25)",  desc:"Your request has been submitted. The admin will review it shortly.", showFind:false },
  Approved: { icon:"✅", title:"Approved — Search for Donors",   color:"var(--success)", bg:"rgba(16,185,129,0.08)", border:"rgba(16,185,129,0.25)", desc:"Great news! Your registration is approved. Click below to find compatible donors.", showFind:true  },
  Rejected: { icon:"❌", title:"Application Rejected",           color:"var(--danger)",  bg:"rgba(239,68,68,0.08)",  border:"rgba(239,68,68,0.25)",  desc:"Your application was not approved at this time. Please contact the hospital for more details.", showFind:false },
};

export default function RecipientDashboard() {
  const { recipients, registerRecipient, findMatches, currentUser } = useApp();

  const [form, setForm]     = useState({ name:"", bloodGroup:"", requiredOrgan:"", location:"", phone:"" });
  const [loading, setLoading] = useState(false);
  const [matches, setMatches] = useState(null); // null = not searched yet
  const [toast, setToast]   = useState(null);

  // Find if current user already registered
  const myRecipient = recipients.find(r => currentUser?.recipientId && r.id === currentUser.recipientId);

  function showToast(msg, type="success") {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 4000);
  }

  async function handleRegister(e) {
    e.preventDefault();
    if (!form.name || !form.bloodGroup || !form.requiredOrgan || !form.location || !form.phone) {
      showToast("Please fill in all fields.", "error"); return;
    }
    setLoading(true);
    await new Promise(r => setTimeout(r, 600));
    registerRecipient(form);
    showToast("Application submitted! Awaiting admin approval. ✅");
    setForm({ name:"", bloodGroup:"", requiredOrgan:"", location:"", phone:"" });
    setLoading(false);
  }

  function handleFindDonors() {
    if (!myRecipient) return;
    const results = findMatches(myRecipient.id);
    setMatches(results);
    if (results.length === 0) showToast("No compatible donors found yet. Check back later.", "error");
    else showToast(`Found ${results.length} compatible donor(s)! 🎉`);
  }

  const f = v => e => setForm(prev => ({ ...prev, [v]: e.target.value }));
  const sm = myRecipient ? STATUS_MSG[myRecipient.status] : null;

  return (
    <div className="page-wrapper">
      <div className="container">

        {toast && (
          <div style={{ position:"fixed", top:"88px", right:"24px", zIndex:300, padding:"14px 20px",
            borderRadius:"var(--radius-md)", maxWidth:"360px",
            background: toast.type==="error"?"rgba(239,68,68,0.15)":"rgba(16,185,129,0.15)",
            border: toast.type==="error"?"1px solid rgba(239,68,68,0.4)":"1px solid rgba(16,185,129,0.4)",
            color: toast.type==="error"?"var(--danger)":"var(--success)",
            fontWeight:500, fontSize:"0.875rem", boxShadow:"var(--shadow-md)" }}>
            {toast.msg}
          </div>
        )}

        <div className="dashboard-content">

          {/* Header */}
          <div>
            <div style={{ display:"inline-flex", alignItems:"center", gap:"8px", padding:"4px 12px",
              background:"rgba(6,214,160,0.12)", border:"1px solid rgba(6,214,160,0.25)",
              borderRadius:"100px", fontSize:"0.75rem", color:"var(--secondary)", fontWeight:600, marginBottom:"8px" }}>
              🩺 ORGAN RECIPIENT
            </div>
            <h1 style={{fontSize:"2rem"}}>Recipient Dashboard</h1>
            <p>Welcome, <strong style={{color:"var(--text-primary)"}}>{currentUser?.name}</strong> — register your need and find a compatible organ donor</p>
          </div>

          {/* ── REGISTERED VIEW ── */}
          {myRecipient && (
            <>
              {/* Profile card */}
              <div className="profile-card">
                <div className="profile-avatar" style={{background:"linear-gradient(135deg,var(--secondary),var(--info))"}}>🩺</div>
                <div style={{flex:1}}>
                  <div className="profile-name">{myRecipient.name}</div>
                  <div className="profile-role">Organ Recipient</div>
                  <div style={{display:"flex",gap:"8px",marginTop:"8px",flexWrap:"wrap"}}>
                    <span className="badge badge-info">{myRecipient.bloodGroup}</span>
                    <span className="badge badge-info" style={{textTransform:"capitalize"}}>Needs: {myRecipient.requiredOrgan}</span>
                    <StatusBadge status={myRecipient.status} />
                  </div>
                </div>
                <div style={{textAlign:"right"}}>
                  <div style={{fontSize:"0.75rem",color:"var(--text-muted)",marginBottom:"4px"}}>Registered On</div>
                  <div style={{fontSize:"0.85rem",color:"var(--text-secondary)"}}>
                    {new Date(myRecipient.createdAt).toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"})}
                  </div>
                </div>
              </div>

              {/* Status banner */}
              {sm && (
                <div style={{ padding:"20px 24px", borderRadius:"var(--radius-md)",
                  background:sm.bg, border:`1px solid ${sm.border}`,
                  display:"flex", gap:"16px", alignItems:"flex-start" }}>
                  <span style={{fontSize:"1.75rem"}}>{sm.icon}</span>
                  <div style={{flex:1}}>
                    <div style={{fontWeight:700,fontSize:"1rem",color:sm.color,marginBottom:"6px"}}>{sm.title}</div>
                    <div style={{fontSize:"0.875rem",color:"var(--text-secondary)"}}>{sm.desc}</div>
                  </div>
                  {sm.showFind && (
                    <button className="btn btn-primary" onClick={handleFindDonors}>🔍 Find Donors</button>
                  )}
                </div>
              )}

              {/* Details grid */}
              <div className="card">
                <div className="section-header"><div className="section-title">📋 Your Application Details</div></div>
                <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(190px,1fr))",gap:"14px"}}>
                  {[
                    { label:"Full Name",      value:myRecipient.name,            icon:"👤" },
                    { label:"Blood Group",    value:myRecipient.bloodGroup,      icon:"🩸" },
                    { label:"Organ Required", value:myRecipient.requiredOrgan,   icon:ge(myRecipient.requiredOrgan) },
                    { label:"Location",       value:myRecipient.location,        icon:"📍" },
                    { label:"Phone",          value:myRecipient.phone || "—",    icon:"📞" },
                  ].map(item => (
                    <div key={item.label} style={{ padding:"16px", background:"var(--bg-glass)",
                      border:"1px solid var(--border)", borderRadius:"var(--radius-md)" }}>
                      <div style={{fontSize:"1.25rem",marginBottom:"8px"}}>{item.icon}</div>
                      <div style={{fontSize:"0.75rem",color:"var(--text-muted)",marginBottom:"4px"}}>{item.label}</div>
                      <div style={{fontWeight:600,color:"var(--text-primary)",textTransform:"capitalize"}}>{item.value}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Match results */}
              {matches !== null && (
                <div className="card">
                  <div className="section-header">
                    <div className="section-title">{matches.length>0?"🎉 Compatible Donors Found":"❌ No Matches Yet"}</div>
                    <div className="section-subtitle">
                      {matches.length>0 ? `${matches.length} donor(s) match your blood group (${myRecipient.bloodGroup}) and organ (${myRecipient.requiredOrgan})`
                        : "No approved donors with matching organ and compatible blood group yet."}
                    </div>
                  </div>
                  {matches.length === 0 ? (
                    <div className="empty-state">
                      <div className="empty-state-icon">🔍</div>
                      <h4>Check back after more donors register</h4>
                    </div>
                  ) : (
                    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(270px,1fr))",gap:"16px"}}>
                      {matches.map(d => (
                        <div key={d.id} style={{ padding:"20px", background:"rgba(6,214,160,0.06)",
                          border:"1px solid rgba(6,214,160,0.25)", borderRadius:"var(--radius-md)" }}>
                          <div style={{display:"flex",alignItems:"center",gap:"12px",marginBottom:"14px"}}>
                            <span style={{fontSize:"2.2rem"}}>{ge(d.organ)}</span>
                            <div>
                              <div style={{fontWeight:700,color:"var(--text-primary)",fontSize:"1rem"}}>{d.name}</div>
                              <div style={{fontSize:"0.775rem",color:"var(--secondary)",fontWeight:600}}>✅ Compatible Match</div>
                            </div>
                          </div>
                          <div style={{display:"flex",flexDirection:"column",gap:"6px",fontSize:"0.825rem"}}>
                            <div style={{display:"flex",justifyContent:"space-between"}}>
                              <span style={{color:"var(--text-muted)"}}>Blood Group</span>
                              <span className="badge badge-info" style={{fontSize:"0.7rem"}}>{d.bloodGroup}</span>
                            </div>
                            <div style={{display:"flex",justifyContent:"space-between"}}>
                              <span style={{color:"var(--text-muted)"}}>Organ</span>
                              <span style={{color:"var(--text-secondary)",textTransform:"capitalize"}}>{d.organ}</span>
                            </div>
                            <div style={{display:"flex",justifyContent:"space-between"}}>
                              <span style={{color:"var(--text-muted)"}}>Location</span>
                              <span style={{color:"var(--text-secondary)"}}>📍 {d.location}</span>
                            </div>
                            {d.phone && (
                              <div style={{display:"flex",justifyContent:"space-between"}}>
                                <span style={{color:"var(--text-muted)"}}>Phone</span>
                                <span style={{color:"var(--text-secondary)"}}>📞 {d.phone}</span>
                              </div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </>
          )}

          {/* ── REGISTRATION FORM ── */}
          {!myRecipient && (
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"24px"}}>
              <div className="card">
                <div className="section-header">
                  <div className="section-title">📝 Apply as Recipient</div>
                  <div className="section-subtitle">Register your organ transplant need</div>
                </div>
                <form onSubmit={handleRegister}>
                  <div className="form-group">
                    <label className="form-label">Full Name *</label>
                    <input className="form-input" placeholder="e.g. Ananya Iyer" value={form.name} onChange={f("name")} />
                  </div>
                  <div className="form-grid">
                    <div className="form-group">
                      <label className="form-label">Blood Group *</label>
                      <select className="form-select" value={form.bloodGroup} onChange={f("bloodGroup")}>
                        <option value="">Select</option>
                        {BLOOD_GROUPS.map(b => <option key={b} value={b}>{b}</option>)}
                      </select>
                    </div>
                    <div className="form-group">
                      <label className="form-label">Organ Required *</label>
                      <select className="form-select" value={form.requiredOrgan} onChange={f("requiredOrgan")}>
                        <option value="">Select organ</option>
                        {ORGAN_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
                      </select>
                    </div>
                  </div>
                  <div className="form-grid">
                    <div className="form-group">
                      <label className="form-label">City / Location *</label>
                      <input className="form-input" placeholder="e.g. Chennai" value={form.location} onChange={f("location")} />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Phone Number *</label>
                      <input className="form-input" placeholder="e.g. 9988776655" value={form.phone} onChange={f("phone")} />
                    </div>
                  </div>
                  <div className="alert alert-warning" style={{marginBottom:"16px"}}>
                    <span>⚠️</span>
                    <span>Please ensure all information is accurate. It helps us find the best match for you.</span>
                  </div>
                  <button className="btn btn-secondary w-full" type="submit" disabled={loading}>
                    {loading ? <><div className="spinner"/> Submitting...</> : <>🩺 Submit Application</>}
                  </button>
                </form>
              </div>

              {/* Steps */}
              <div className="card">
                <div className="section-title" style={{marginBottom:"20px"}}>🗺️ What Happens Next?</div>
                <div style={{display:"flex",flexDirection:"column",gap:"14px"}}>
                  {[
                    { n:"1", icon:"📝", title:"Submit Application",       desc:"Your need is recorded in our secure platform." },
                    { n:"2", icon:"🏥", title:"Admin Review",             desc:"Hospital staff verifies your medical need and approves." },
                    { n:"3", icon:"🔍", title:"Automated Matching",        desc:"System finds donors with compatible blood group and organ." },
                    { n:"4", icon:"🤝", title:"Transplant Coordination",  desc:"Hospital arranges the transplant with the matched donor." },
                  ].map(s => (
                    <div key={s.n} className="step-item">
                      <div className="step-number" style={{background:"linear-gradient(135deg,var(--secondary),var(--secondary-dark))"}}>
                        {s.n}
                      </div>
                      <div>
                        <div style={{fontWeight:600,color:"var(--text-primary)",marginBottom:"3px",fontSize:"0.9rem"}}>{s.icon} {s.title}</div>
                        <div style={{fontSize:"0.8rem",color:"var(--text-muted)"}}>{s.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Blood compatibility guide */}
          <div className="card">
            <div className="section-header">
              <div className="section-title">🩸 Blood Compatibility Guide</div>
              <div className="section-subtitle">Donors can give to these recipient blood types</div>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:"12px"}}>
              {[
                { type:"O−", can:"All Types (Universal)", color:"#ef4444" },
                { type:"O+", can:"O+, A+, B+, AB+",     color:"#f97316" },
                { type:"A",  can:"A, AB",                 color:"#f59e0b" },
                { type:"B",  can:"B, AB",                 color:"#3b82f6" },
                { type:"AB", can:"AB only (Universal Rcp)", color:"#8b5cf6" },
              ].map(bg => (
                <div key={bg.type} style={{ padding:"16px", textAlign:"center",
                  background:`${bg.color}12`, border:`1px solid ${bg.color}30`, borderRadius:"var(--radius-md)" }}>
                  <div style={{fontSize:"1.5rem",fontWeight:800,color:bg.color,marginBottom:"4px"}}>{bg.type}</div>
                  <div style={{fontSize:"0.75rem",color:"var(--text-muted)",marginBottom:"6px"}}>Can donate to</div>
                  <div style={{fontSize:"0.78rem",color:"var(--text-secondary)",fontWeight:500}}>{bg.can}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
