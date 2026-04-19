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
  Pending:  { icon:"⏳", title:"Registration Under Review",  color:"var(--warning)", bg:"rgba(245,158,11,0.08)",  border:"rgba(245,158,11,0.25)",  desc:"Your pledge has been submitted. The admin will review and approve it shortly." },
  Approved: { icon:"✅", title:"Approved & Active",           color:"var(--success)", bg:"rgba(16,185,129,0.08)", border:"rgba(16,185,129,0.25)", desc:"You are now an active donor! Your pledge can save lives." },
  Rejected: { icon:"❌", title:"Registration Rejected",       color:"var(--danger)",  bg:"rgba(239,68,68,0.08)",  border:"rgba(239,68,68,0.25)",  desc:"Your registration was not approved. Please contact the hospital." },
};

export default function DonorDashboard() {
  const { donors, registerDonor, currentUser } = useApp();

  const [form, setForm] = useState({ name:"", bloodGroup:"", organ:"", location:"", phone:"" });
  const [loading, setLoading] = useState(false);
  const [toast, setToast]     = useState(null);

  // Find if current user already registered
  const myDonor = donors.find(d => d.name.trim().toLowerCase() === currentUser?.name?.trim().toLowerCase()
    && d.id === currentUser?.donorId ) || donors.find(d => currentUser?.donorId && d.id === currentUser.donorId);

  function showToast(msg, type="success") {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 4000);
  }

  async function handleRegister(e) {
    e.preventDefault();
    if (!form.name || !form.bloodGroup || !form.organ || !form.location || !form.phone) {
      showToast("Please fill in all fields.", "error"); return;
    }
    setLoading(true);
    // Simulate slight delay for realism
    await new Promise(r => setTimeout(r, 600));
    registerDonor(form);
    showToast("Registered successfully! Awaiting admin approval. ✅");
    setForm({ name:"", bloodGroup:"", organ:"", location:"", phone:"" });
    setLoading(false);
  }

  const f = v => e => setForm(prev => ({ ...prev, [v]: e.target.value }));
  const sm = myDonor ? STATUS_MSG[myDonor.status] : null;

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
              background:"rgba(239,68,68,0.12)", border:"1px solid rgba(239,68,68,0.25)",
              borderRadius:"100px", fontSize:"0.75rem", color:"#fca5a5", fontWeight:600, marginBottom:"8px" }}>
              ❤️ ORGAN DONOR
            </div>
            <h1 style={{fontSize:"2rem"}}>Donor Dashboard</h1>
            <p>Welcome, <strong style={{color:"var(--text-primary)"}}>{currentUser?.name}</strong> — pledge your organs and save up to 8 lives</p>
          </div>

          {/* ── REGISTERED VIEW ── */}
          {myDonor && (
            <>
              {/* Profile card */}
              <div className="profile-card">
                <div className="profile-avatar" style={{background:"linear-gradient(135deg,#ef4444,#dc2626)"}}>❤️</div>
                <div style={{flex:1}}>
                  <div className="profile-name">{myDonor.name}</div>
                  <div className="profile-role">Organ Donor</div>
                  <div style={{display:"flex",gap:"8px",marginTop:"8px",flexWrap:"wrap"}}>
                    <span className="badge badge-info">{myDonor.bloodGroup}</span>
                    <span className="badge badge-info" style={{textTransform:"capitalize"}}>{myDonor.organ}</span>
                    <StatusBadge status={myDonor.status} />
                  </div>
                </div>
                <div style={{textAlign:"right"}}>
                  <div style={{fontSize:"0.75rem",color:"var(--text-muted)",marginBottom:"4px"}}>Registered On</div>
                  <div style={{fontSize:"0.85rem",color:"var(--text-secondary)"}}>
                    {new Date(myDonor.createdAt).toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"})}
                  </div>
                </div>
              </div>

              {/* Status banner */}
              {sm && (
                <div style={{ padding:"20px 24px", borderRadius:"var(--radius-md)",
                  background:sm.bg, border:`1px solid ${sm.border}`,
                  display:"flex", gap:"16px", alignItems:"flex-start" }}>
                  <span style={{fontSize:"1.75rem"}}>{sm.icon}</span>
                  <div>
                    <div style={{fontWeight:700,fontSize:"1rem",color:sm.color,marginBottom:"6px"}}>{sm.title}</div>
                    <div style={{fontSize:"0.875rem",color:"var(--text-secondary)"}}>{sm.desc}</div>
                  </div>
                </div>
              )}

              {/* Details grid */}
              <div className="card">
                <div className="section-header"><div className="section-title">📋 Your Donation Details</div></div>
                <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(190px,1fr))",gap:"14px"}}>
                  {[
                    { label:"Full Name",     value:myDonor.name,        icon:"👤" },
                    { label:"Blood Group",   value:myDonor.bloodGroup,  icon:"🩸" },
                    { label:"Organ Pledged", value:myDonor.organ,       icon:ge(myDonor.organ) },
                    { label:"Location",      value:myDonor.location,    icon:"📍" },
                    { label:"Phone",         value:myDonor.phone||"—",  icon:"📞" },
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
            </>
          )}

          {/* ── REGISTRATION FORM ── */}
          {!myDonor && (
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"24px"}}>
              <div className="card">
                <div className="section-header">
                  <div className="section-title">📝 Register as Donor</div>
                  <div className="section-subtitle">Fill in your details to join the organ donation network</div>
                </div>
                <form onSubmit={handleRegister}>
                  <div className="form-group">
                    <label className="form-label">Full Name *</label>
                    <input className="form-input" placeholder="e.g. Ravi Kumar" value={form.name} onChange={f("name")} />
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
                      <label className="form-label">Organ to Donate *</label>
                      <select className="form-select" value={form.organ} onChange={f("organ")}>
                        <option value="">Select organ</option>
                        {ORGAN_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
                      </select>
                    </div>
                  </div>
                  <div className="form-grid">
                    <div className="form-group">
                      <label className="form-label">City / Location *</label>
                      <input className="form-input" placeholder="e.g. Hyderabad" value={form.location} onChange={f("location")} />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Phone Number *</label>
                      <input className="form-input" placeholder="e.g. 9876543210" value={form.phone} onChange={f("phone")} />
                    </div>
                  </div>
                  <div className="alert alert-info" style={{marginBottom:"16px"}}>
                    <span>ℹ️</span>
                    <span>Your registration will be reviewed by the hospital admin before becoming active.</span>
                  </div>
                  <button className="btn btn-primary w-full" type="submit" disabled={loading}>
                    {loading ? <><div className="spinner"/> Submitting...</> : <>❤️ Submit Donor Registration</>}
                  </button>
                </form>
              </div>

              {/* Why Donate */}
              <div className="card">
                <div className="section-title" style={{marginBottom:"16px"}}>🌟 Why Become a Donor?</div>
                <div style={{display:"flex",flexDirection:"column",gap:"12px"}}>
                  {[
                    { icon:"❤️", title:"Save Up to 8 Lives",       desc:"One donor can save up to 8 lives through organ donation." },
                    { icon:"🌐", title:"Transparent & Traceable",   desc:"All records are traceable through our secure platform." },
                    { icon:"🤝", title:"Community Impact",          desc:"Join thousands of donors already making a difference." },
                    { icon:"🔒", title:"Privacy Protected",         desc:"All personal data is never shared without consent." },
                    { icon:"🏥", title:"Hospital Verified",         desc:"Every registration is reviewed by certified hospital staff." },
                  ].map(item => (
                    <div key={item.title} style={{ display:"flex", gap:"12px", padding:"12px",
                      background:"var(--bg-glass)", borderRadius:"var(--radius-sm)", border:"1px solid var(--border)" }}>
                      <span style={{fontSize:"1.25rem"}}>{item.icon}</span>
                      <div>
                        <div style={{fontWeight:600,fontSize:"0.9rem",color:"var(--text-primary)",marginBottom:"2px"}}>{item.title}</div>
                        <div style={{fontSize:"0.8rem",color:"var(--text-muted)"}}>{item.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Process steps (always shown) */}
          <div className="card">
            <div className="section-header"><div className="section-title">📖 Process Overview</div></div>
            <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:"16px"}}>
              {[
                { icon:"📝", title:"Register",      desc:"Submit your organ donation details through the form" },
                { icon:"⏳", title:"Admin Review",  desc:"Hospital staff verifies and approves your application" },
                { icon:"✅", title:"Get Approved",  desc:"You become an active donor in the network" },
                { icon:"❤️", title:"Save Lives",    desc:"Your donation is matched with a compatible recipient" },
              ].map((s,i) => (
                <div key={i} style={{ textAlign:"center", padding:"16px",
                  background:"var(--bg-glass)", border:"1px solid var(--border)", borderRadius:"var(--radius-md)" }}>
                  <div style={{ width:"48px", height:"48px", borderRadius:"var(--radius-md)",
                    background:"linear-gradient(135deg,rgba(239,68,68,0.2),rgba(239,68,68,0.05))",
                    border:"1px solid rgba(239,68,68,0.2)", display:"flex", alignItems:"center",
                    justifyContent:"center", fontSize:"1.3rem", margin:"0 auto 12px" }}>
                    {s.icon}
                  </div>
                  <div style={{fontWeight:600,color:"var(--text-primary)",marginBottom:"4px",fontSize:"0.9rem"}}>{s.title}</div>
                  <div style={{fontSize:"0.8rem",color:"var(--text-muted)"}}>{s.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
