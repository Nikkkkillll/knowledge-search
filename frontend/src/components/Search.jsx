import React, { useState } from "react";

export default function Search() {
  const [q, setQ] = useState("");
  const [filters, setFilters] = useState({
    project: "",
    department: "",
    type: ""
  });
  const [results, setResults] = useState([]);

  const searchDocs = async () => {
    const params = new URLSearchParams({
      q,
      project: filters.project,
      department: filters.department,
      type: filters.type
    });

    const res = await fetch("/api/search?" + params.toString());
    const data = await res.json();
    setResults(data.hits || []);
  };

  return (
    <div className="card">
      <h2>Search Documents</h2>

      <input
        type="text"
        placeholder="Search..."
        value={q}
        onChange={(e) => setQ(e.target.value)}
      />

      <input
        type="text"
        placeholder="Project"
        value={filters.project}
        onChange={(e) => setFilters({ ...filters, project: e.target.value })}
      />

      <input
        type="text"
        placeholder="Department"
        value={filters.department}
        onChange={(e) => setFilters({ ...filters, department: e.target.value })}
      />

      <input
        type="text"
        placeholder="Type"
        value={filters.type}
        onChange={(e) => setFilters({ ...filters, type: e.target.value })}
      />

      <button onClick={searchDocs}>Search</button>

      <div className="results">
        {results.map((doc) => (
          <div key={doc.id} className="result-item">

            <h3>{doc.filename}</h3>

            <p>
              <b>Project:</b> {doc.project} |{" "}
              <b>Department:</b> {doc.department} |{" "}
              <b>Type:</b> {doc.type}
            </p>

            {/* 🔥 Correct console.log */}
            {console.log("STORED PATH:", doc.storedPath)}

            {doc._formatted?.text && (
              <p
                dangerouslySetInnerHTML={{ __html: doc._formatted.text }}
              ></p>
            )}

            {/* 🔥 ENCODE URL TO FIX about:blank#blocked */}
            <a
              href={encodeURI(`http://localhost:4000${doc.storedPath}`)}
              download
              target="_blank"
              rel="noopener noreferrer"
            >
              Download
            </a>

          </div>
        ))}
      </div>
    </div>
  );
}
