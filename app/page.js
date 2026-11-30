 "use client";

import { useEffect, useMemo, useState } from "react";
import { QRCodeSVG } from "qrcode.react";

const sample = [
  {
    id: "DVP-2026-001",
    student: "Aarav Sharma",
    roll: "LPU2201045",
    degree: "B.Tech Computer Science",
    university: "Lovely Professional University",
    year: "2026",
    hash: "0x8d21a9f04b7c...",
    status: "Verified",
    issued: "2026-11-29"
  },
  {
    id: "DVP-2026-002",
    student: "Priya Verma",
    roll: "LPU2201082",
    degree: "B.Tech Electronics",
    university: "Lovely Professional University",
    year: "2026",
    hash: "0x31b4e72c9a6f...",
    status: "Verified",
    issued: "2026-11-29"
  }
];

function makeHash(input) {
  // Demo hash only. Production should use a secure server-side hash and blockchain.
  let value = 2166136261;
  for (let i = 0; i < input.length; i++) {
    value ^= input.charCodeAt(i);
    value = Math.imul(value, 16777619);
  }
  return "0x" + (value >>> 0).toString(16).padStart(8, "0") + "DEMO";
}

export default function Home() {
  const [credentials, setCredentials] = useState(sample);
  const [tab, setTab] = useState("dashboard");
  const [form, setForm] = useState({ student: "", roll: "", degree: "", university: "Lovely Professional University", year: "2026" });
  const [verifyId, setVerifyId] = useState("");
  const [verified, setVerified] = useState(null);
  const [selected, setSelected] = useState(null);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("degreeverify_records");
    if (saved) setCredentials(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("degreeverify_records", JSON.stringify(credentials));
  }, [credentials]);

  const total = credentials.length;
  const verifiedCount = credentials.filter(x => x.status === "Verified").length;

  function issueCredential(e) {
    e.preventDefault();
    const id = `DVP-${form.year}-${String(Date.now()).slice(-5)}`;
    const record = {
      ...form,
      id,
      hash: makeHash(`${form.student}|${form.roll}|${form.degree}|${form.university}|${form.year}`),
      status: "Verified",
      issued: new Date().toISOString().slice(0, 10)
    };
    setCredentials(prev => [record, ...prev]);
    setForm({ student: "", roll: "", degree: "", university: "Lovely Professional University", year: "2026" });
    setNotice("Credential issued successfully!");
    setSelected(record);
    setTab("credentials");
    setTimeout(() => setNotice(""), 3000);
  }

  function verifyCredential(e) {
    e.preventDefault();
    const record = credentials.find(c => c.id.toLowerCase() === verifyId.trim().toLowerCase());
    setVerified(record || { status: "Invalid", id: verifyId });
  }

  function resetDemo() {
    localStorage.removeItem("degreeverify_records");
    setCredentials(sample);
    setNotice("Demo records restored.");
    setTimeout(() => setNotice(""), 2500);
  }

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <div className="brand"><div className="brand-mark">✓</div><div><b>DegreeVerify</b><small>Credential platform</small></div></div>
        <div className="nav-label">WORKSPACE</div>
        <button className={tab === "dashboard" ? "nav active" : "nav"} onClick={() => setTab("dashboard")}><span>▦</span> Dashboard</button>
        <button className={tab === "credentials" ? "nav active" : "nav"} onClick={() => setTab("credentials")}><span>▤</span> Credentials</button>
        <button className={tab === "issue" ? "nav active" : "nav"} onClick={() => setTab("issue")}><span>＋</span> Issue Degree</button>
        <button className={tab === "verify" ? "nav active" : "nav"} onClick={() => setTab("verify")}><span>⌕</span> Verify Credential</button>
        <div className="sidebar-bottom"><div className="avatar">U</div><div><b>University Admin</b><small>Institution account</small></div></div>
      </aside>

      <section className="main-area">
        <header className="topbar">
          <div><span className="eyebrow">INSTITUTION PORTAL</span><h1>{tab === "dashboard" ? "Dashboard" : tab === "credentials" ? "Credentials" : tab === "issue" ? "Issue a Degree" : "Verify Credential"}</h1></div>
          <div className="top-actions"><span className="live-dot"></span><span>Demo mode</span><button className="reset" onClick={resetDemo}>Reset demo</button></div>
        </header>

        {notice && <div className="notice">{notice}</div>}

        {tab === "dashboard" && <>
          <div className="welcome"><div><h2>Welcome back, Admin 👋</h2><p>Manage and verify academic credentials from one place.</p></div><button className="primary" onClick={() => setTab("issue")}>＋ Issue credential</button></div>
          <div className="stats">
            <Stat label="Total credentials" value={total} icon="▤" color="blue"/>
            <Stat label="Verified records" value={verifiedCount} icon="✓" color="green"/>
            <Stat label="Verification rate" value={total ? "100%" : "0%"} icon="↗" color="purple"/>
            <Stat label="Issued this year" value={credentials.filter(x => x.year === "2026").length} icon="◷" color="orange"/>
          </div>
          <div className="content-grid">
            <div className="panel records-panel">
              <div className="panel-head"><div><h3>Recent credentials</h3><p>Latest degree records issued by your institution</p></div><button className="text-button" onClick={() => setTab("credentials")}>View all →</button></div>
              <CredentialTable records={credentials.slice(0,5)} onSelect={setSelected}/>
            </div>
            <div className="panel quick-panel">
              <h3>Quick actions</h3><p>Common tasks for administrators</p>
              <button className="quick-action" onClick={() => setTab("issue")}><div className="quick-icon blue-bg">＋</div><div><b>Issue new degree</b><small>Create a digital credential</small></div><span>→</span></button>
              <button className="quick-action" onClick={() => setTab("verify")}><div className="quick-icon green-bg">⌕</div><div><b>Verify a credential</b><small>Check an issued record</small></div><span>→</span></button>
              <div className="security-note"><b>🔒 Secure records</b><p>Each record has a unique ID and demo hash to help identify changes.</p></div>
            </div>
          </div>
          <div className="how-panel panel"><h3>How the platform works</h3><div className="steps"><Step n="01" title="Issue" text="Authorized institution enters student and degree details."/><Step n="02" title="Generate" text="A unique credential ID and QR code are created."/><Step n="03" title="Verify" text="Employer checks the credential using its ID or QR code."/></div></div>
        </>}

        {tab === "credentials" && <div className="panel records-panel"><div className="panel-head"><div><h3>All credentials</h3><p>Browse issued credentials and open their QR codes.</p></div><button className="primary" onClick={() => setTab("issue")}>＋ Issue credential</button></div><CredentialTable records={credentials} onSelect={setSelected}/></div>}

        {tab === "issue" && <div className="panel form-panel"><div className="panel-head"><div><h3>Issue new credential</h3><p>Enter the student's academic details.</p></div><span className="tag">Institution admin</span></div><form onSubmit={issueCredential} className="form-grid">
          <Field label="Student full name" placeholder="e.g. Aarav Sharma" value={form.student} onChange={v => setForm({...form, student:v})} required/>
          <Field label="Student roll / registration number" placeholder="e.g. LPU2201045" value={form.roll} onChange={v => setForm({...form, roll:v})} required/>
          <Field label="Degree / course" placeholder="e.g. B.Tech Computer Science" value={form.degree} onChange={v => setForm({...form, degree:v})} required/>
          <Field label="Graduation year" placeholder="2026" value={form.year} onChange={v => setForm({...form, year:v})} required/>
          <div className="full"><label>Institution name</label><input value={form.university} onChange={e => setForm({...form, university:e.target.value})} required/></div>
          <div className="full"><div className="form-hint">On submission, a unique credential ID, QR code and demo verification hash will be generated.</div><button className="primary submit" type="submit">Issue credential →</button></div>
        </form></div>}

        {tab === "verify" && <div className="verify-wrap"><div className="panel verify-panel"><div className="verify-icon">⌕</div><h2>Verify academic credential</h2><p>Enter the credential ID provided by the student to validate the record.</p><form onSubmit={verifyCredential}><label>Credential ID</label><input placeholder="e.g. DVP-2026-001" value={verifyId} onChange={e => setVerifyId(e.target.value)} required/><button className="primary submit" type="submit">Verify credential</button></form><div className="example">Try demo ID: <button onClick={() => setVerifyId("DVP-2026-001")}>DVP-2026-001</button></div></div>
          {verified && <div className={`panel result ${verified.status === "Verified" ? "success" : "fail"}`}><div className="result-title"><span>{verified.status === "Verified" ? "✓" : "✕"}</span><div><h3>{verified.status === "Verified" ? "Credential verified" : "Credential not found"}</h3><p>{verified.status === "Verified" ? "This record matches the institution's demo database." : "No matching record was found. Please check the ID."}</p></div></div>{verified.status === "Verified" && <CredentialDetails record={verified}/>}</div>}
        </div>}
      </section>

      {selected && <div className="modal-backdrop" onClick={() => setSelected(null)}><div className="modal panel" onClick={e => e.stopPropagation()}><button className="close" onClick={() => setSelected(null)}>×</button><div className="modal-head"><div className="certificate-logo">✓</div><div><h2>Digital Degree Credential</h2><p>Credential preview · Demo</p></div></div><div className="cert-body"><div className="verified-pill">✓ Verified record</div><h2>{selected.student}</h2><p>has successfully completed</p><h3>{selected.degree}</h3><p>at {selected.university}</p><b>Graduation year: {selected.year}</b></div><div className="qr-box"><QRCodeSVG value={`${typeof window !== "undefined" ? window.location.origin : ""}/?verify=${selected.id}`} size={128}/><div><b>Credential ID</b><p>{selected.id}</p><small>Scan to open verification page</small></div></div><div className="hash"><b>Record fingerprint (demo)</b><code>{selected.hash}</code></div></div></div>}
    </main>
  );
}

function Stat({label,value,icon,color}) {
  return <div className="stat-card"><div className={`stat-icon ${color}`}>{icon}</div><div><small>{label}</small><strong>{value}</strong></div><span className="stat-trend">↗</span></div>
}
function Field({label,placeholder,value,onChange,required}) {
  return <div><label>{label}</label><input placeholder={placeholder} value={value} onChange={e=>onChange(e.target.value)} required={required}/></div>
}
function Step({n,title,text}) {
  return <div className="step"><div className="step-number">{n}</div><b>{title}</b><p>{text}</p></div>
}
function CredentialTable({records,onSelect}) {
  return <div className="table-wrap"><table><thead><tr><th>STUDENT</th><th>DEGREE</th><th>YEAR</th><th>STATUS</th><th></th></tr></thead><tbody>{records.map(r=><tr key={r.id}><td><div className="student-cell"><div className="student-avatar">{r.student.charAt(0)}</div><div><b>{r.student}</b><small>{r.id}</small></div></div></td><td>{r.degree}</td><td>{r.year}</td><td><span className="status"><i/> {r.status}</span></td><td><button className="view" onClick={()=>onSelect(r)}>View QR</button></td></tr>)}</tbody></table>{records.length===0 && <div className="empty">No credentials yet. Issue your first one.</div>}</div>
}
function CredentialDetails({record}) {
  return <div className="details-grid"><div><small>Student</small><b>{record.student}</b></div><div><small>Degree</small><b>{record.degree}</b></div><div><small>Institution</small><b>{record.university}</b></div><div><small>Credential ID</small><b>{record.id}</b></div><div><small>Graduation year</small><b>{record.year}</b></div><div><small>Record hash</small><b>{record.hash}</b></div></div>
}
