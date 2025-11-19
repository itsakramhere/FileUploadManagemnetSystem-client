import React, { useState } from "react";
import { register as apiRegister } from "./api";

export default function Register() {
  const [username, setUser] = useState("");
  const [password, setPass] = useState("");
  const [msg, setMsg] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setMsg("");
    await apiRegister(username, password);
    setMsg("Registered! Now login.");
  };

  return (
    <form onSubmit={submit} style={{ maxWidth: 300, margin: "20px auto" }}>
      <h3>Register</h3>
      <input
        placeholder="Username"
        value={username}
        onChange={(e) => setUser(e.target.value)}
      />
      <input
        placeholder="Password"
        type="password"
        value={password}
        onChange={(e) => setPass(e.target.value)}
      />
      <button type="submit">Register</button>
      {msg && <p>{msg}</p>}
    </form>
  );
}
