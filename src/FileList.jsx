import React, { useEffect, useState } from "react";
import { listFiles, downloadFile, deleteFile } from "./api";
import { useAuth } from "./AuthContext";

export default function FileList() {
  const { token } = useAuth();
  const [files, setFiles] = useState([]);

  const load = async () => {
    const res = await listFiles(token);
    setFiles(res.data);
  };

  useEffect(() => {
    load();
  }, []);

  const handleDownload = async (id, name) => {
    const res = await downloadFile(token, id);
    const url = window.URL.createObjectURL(new Blob([res.data]));
    const a = document.createElement("a");
    a.href = url;
    a.download = name;
    a.click();
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this file?")) return;
    await deleteFile(token, id);
    load();
  };

  return (
    <div>
      <h3>Your Files</h3>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Size (bytes)</th>
            <th>Uploaded</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {files.map((f) => (
            <tr key={f.id}>
              <td>{f.name}</td>
              <td>{f.size}</td>
              <td>{new Date(f.uploadedAt).toLocaleString()}</td>
              <td>
                <button onClick={() => handleDownload(f.id, f.name)}>
                  Download
                </button>
                <button onClick={() => handleDelete(f.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
