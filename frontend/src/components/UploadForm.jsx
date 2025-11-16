import React, { useState } from "react";

export default function UploadForm() {
  const [file, setFile] = useState(null);
  const [meta, setMeta] = useState({
    project: "",
    department: "",
    type: ""
  });
  const [message, setMessage] = useState("");

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) return setMessage("Please choose a file");

    const formData = new FormData();
    formData.append("file", file);
    formData.append("project", meta.project);
    formData.append("department", meta.department);
    formData.append("type", meta.type);

    console.log("Uploading to:", "/api/upload");
    const res = await fetch("/api/upload", {
      method: "POST",
      body: formData
    });

    const data = await res.json();
    if (data.ok) setMessage("Upload successful!");
    else setMessage("Upload failed: " + data.error);
  };

  return (
    <div className="card">
      <h2>Upload Document</h2>
      <form onSubmit={handleUpload}>
        <input type="file" onChange={(e) => setFile(e.target.files[0])} />

        <input
          type="text"
          placeholder="Project"
          value={meta.project}
          onChange={(e) => setMeta({ ...meta, project: e.target.value })}
        />

        <input
          type="text"
          placeholder="Department"
          value={meta.department}
          onChange={(e) => setMeta({ ...meta, department: e.target.value })}
        />

        <input
          type="text"
          placeholder="Type"
          value={meta.type}
          onChange={(e) => setMeta({ ...meta, type: e.target.value })}
        />

        <button type="submit">Upload</button>
      </form>
      <p>{message}</p>
    </div>
  );
}
