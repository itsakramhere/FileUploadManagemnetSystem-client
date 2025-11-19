import React from "react";
import { useAuth, AuthProvider } from "./AuthContext";
import Login from "./Login";
import Register from "./Register";
import FileUpload from "./FileUpload";
import FileList from "./FileList";

const InnerApp = () => {
  const { token, logout } = useAuth();

  if (!token) {
    return (
      <>
        <Register />
        <Login />
      </>
    );
  }

  return (
    <div style={{ maxWidth: 800, margin: "20px auto" }}>
      <h2>Secure File Upload & Management</h2>
      <button onClick={logout}>Logout</button>
      <FileUpload onUploaded={() => window.location.reload()} />
      <FileList />
    </div>
  );
};

export default function App() {
  return (
    <AuthProvider>
      <InnerApp />
    </AuthProvider>
  );
}
