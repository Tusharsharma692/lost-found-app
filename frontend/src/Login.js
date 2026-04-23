import { useState } from "react";
import axios from "axios";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const login = async () => {
    try {
      const res = await axios.post(
        "https://lost-found-app-1-8s9o.onrender.com/api/login",
        { email, password }
      );

      localStorage.setItem("token", res.data.token);
      window.location.href = "/dashboard";
    } catch {
      alert("Invalid credentials");
    }
  };

  return (
    <div className="container mt-5">
      <h2>Login</h2>

      <input className="form-control mb-2" placeholder="Email"
        onChange={(e) => setEmail(e.target.value)} />

      <input type="password" className="form-control mb-2" placeholder="Password"
        onChange={(e) => setPassword(e.target.value)} />

      <button className="btn btn-primary" onClick={login}>Login</button>

      <p className="mt-3">
        No account? <a href="/register">Register</a>
      </p>
    </div>
  );
}

export default Login;