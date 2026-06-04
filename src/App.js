import { useState } from "react";

function App() {
  const [jobs, setJobs] = useState([]);
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [status, setStatus] = useState("Applied");

  const addJob = () => {
    if (!company || !role) return;
    setJobs([...jobs, { company, role, status }]);
    setCompany("");
    setRole("");
  };

  return (
    <div style={{ padding: "30px", fontFamily: "Arial" }}>
      <h1>🚀 Job Application Tracker</h1>

      <div style={{ marginBottom: "20px" }}>
        <input
          placeholder="Company (e.g. Amazon)"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          style={{ marginRight: "10px", padding: "8px" }}
        />
        <input
          placeholder="Role (e.g. SDE)"
          value={role}
          onChange={(e) => setRole(e.target.value)}
          style={{ marginRight: "10px", padding: "8px" }}
        />
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          style={{ marginRight: "10px", padding: "8px" }}
        >
          <option>Applied</option>
          <option>Interview</option>
          <option>Offer</option>
          <option>Rejected</option>
        </select>
        <button
          onClick={addJob}
          style={{ padding: "8px 16px", background: "blue", 
                   color: "white", border: "none", cursor: "pointer" }}
        >
          Add Job
        </button>
      </div>

      <table border="1" cellPadding="10" style={{ width: "100%" }}>
        <thead>
          <tr>
            <th>Company</th>
            <th>Role</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {jobs.map((job, i) => (
            <tr key={i}>
              <td>{job.company}</td>
              <td>{job.role}</td>
              <td>{job.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;