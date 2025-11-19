import React, { useState } from "react";
import { uploadFile } from "./api";
import { useAuth } from "./AuthContext";

export default function FileUpload({ onUploaded }) {
  const { token } = useAuth();
  const [progress, setProgress] = useState(0);

  const onChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const fd = new FormData();
    fd.append("file", file);

    setProgress(0);
    await uploadFile(token, fd, (evt) => {
      const p = Math.round((evt.loaded * 100) / evt.total);
      setProgress(p);
    });
    onUploaded();
  };

  return (
    <div>
      <input type="file" onChange={onChange} />
      {progress > 0 && <p>Uploading: {progress}%</p>}
    </div>
  );
}
