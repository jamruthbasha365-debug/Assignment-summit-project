import React, { useState } from "react";
import ReactDOM from "react-dom/client";

function App() {
  const [assignments, setAssignments] = useState([]);
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [filter, setFilter] = useState("All");

  const addAssignment = () => {
    if (!title || !subject || !dueDate) {
      alert("Please fill all fields");
      return;
    }

    const newAssignment = {
      id: Date.now(),
      title,
      subject,
      dueDate,
      status: "Pending",
    };

    setAssignments([...assignments, newAssignment]);
    setTitle("");
    setSubject("");
    setDueDate("");
  };

  const updateStatus = (id, status) => {
    setAssignments(
      assignments.map((item) =>
        item.id === id ? { ...item, status } : item
      )
    );
  };

  const filteredAssignments =
    filter === "All"
      ? assignments
      : assignments.filter((item) => item.subject === filter);

  const submittedCount = assignments.filter(
    (a) => a.status === "Submitted"
  ).length;

  const pendingCount = assignments.filter(
    (a) => a.status === "Pending"
  ).length;

  const lateCount = assignments.filter(
    (a) => a.status === "Late"
  ).length;

  const subjects = [...new Set(assignments.map((a) => a.subject))];

  const styles = {
    container: {
      minHeight: "100vh",
      padding: "20px",
      fontFamily: "Arial, sans-serif",
      background: "linear-gradient(135deg,#0f172a,#1e293b)",
      color: "white",
    },

    title: {
      textAlign: "center",
      marginBottom: "20px",
    },

    form: {
      display: "flex",
      gap: "10px",
      padding: "20px",
      background: "#1f2937",
      borderRadius: "15px",
      marginBottom: "20px",
      flexWrap: "wrap",
    },

    input: {
      flex: "1",
      padding: "10px",
      borderRadius: "8px",
      border: "none",
    },

    button: {
      padding: "10px 20px",
      background: "#22c55e",
      color: "white",
      border: "none",
      borderRadius: "8px",
      cursor: "pointer",
    },

    dashboard: {
      display: "flex",
      gap: "15px",
      marginBottom: "20px",
    },

    card: {
      flex: "1",
      padding: "20px",
      borderRadius: "15px",
      textAlign: "center",
      fontWeight: "bold",
      fontSize: "20px",
    },

    submitted: {
      background: "linear-gradient(45deg,#22c55e,#34d399)",
    },

    pending: {
      background: "linear-gradient(45deg,#f59e0b,#fbbf24)",
    },

    late: {
      background: "linear-gradient(45deg,#ef4444,#f87171)",
    },

    filterBox: {
      marginBottom: "20px",
      background: "#1f2937",
      padding: "15px",
      borderRadius: "10px",
    },

    table: {
      width: "100%",
      borderCollapse: "collapse",
      background: "#1f2937",
      borderRadius: "10px",
      overflow: "hidden",
    },

    th: {
      background: "#2563eb",
      color: "white",
      padding: "12px",
    },

    td: {
      padding: "12px",
      textAlign: "center",
      borderBottom: "1px solid #374151",
    },
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>
        📚 College Assignment Submission Tracker
      </h1>

      <div style={styles.form}>
        <input
          style={styles.input}
          type="text"
          placeholder="Assignment Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          style={styles.input}
          type="text"
          placeholder="Subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
        />

        <input
          style={styles.input}
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
        />

        <button style={styles.button} onClick={addAssignment}>
          Add Assignment
        </button>
      </div>

      <div style={styles.dashboard}>
        <div style={{ ...styles.card, ...styles.submitted }}>
          <h3>Submitted</h3>
          <p>{submittedCount}</p>
        </div>

        <div style={{ ...styles.card, ...styles.pending }}>
          <h3>Pending</h3>
          <p>{pendingCount}</p>
        </div>

        <div style={{ ...styles.card, ...styles.late }}>
          <h3>Late</h3>
          <p>{lateCount}</p>
        </div>
      </div>

      <div style={styles.filterBox}>
        <label>Filter by Subject : </label>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="All">All</option>
          {subjects.map((sub, index) => (
            <option key={index} value={sub}>
              {sub}
            </option>
          ))}
        </select>
      </div>

      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.th}>Title</th>
            <th style={styles.th}>Subject</th>
            <th style={styles.th}>Due Date</th>
            <th style={styles.th}>Status</th>
          </tr>
        </thead>

        <tbody>
          {filteredAssignments.map((item) => (
            <tr key={item.id}>
              <td style={styles.td}>{item.title}</td>
              <td style={styles.td}>{item.subject}</td>
              <td style={styles.td}>{item.dueDate}</td>
              <td style={styles.td}>
                <select
                  value={item.status}
                  onChange={(e) =>
                    updateStatus(item.id, e.target.value)
                  }
                >
                  <option>Pending</option>
                  <option>Submitted</option>
                  <option>Late</option>
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const root = ReactDOM.createRoot(
  document.getElementById("root")
);

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);