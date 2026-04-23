import { useState } from "react";
import axios from "axios";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const register = async () => {
    try {
      await axios.post(
        "https://lost-found-app-1-8s9o.onrender.com/api/register",
        { name, email, password }
      );

      alert("Registered Successfully");
      window.location.href = "/";
    } catch {
      alert("Email already exists");
    }
  };

  return (
    <div className="container mt-5">
      <h2>Register</h2>

      <input className="form-control mb-2" placeholder="Name"
        onChange={(e) => setName(e.target.value)} />

      <input className="form-control mb-2" placeholder="Email"
        onChange={(e) => setEmail(e.target.value)} />

      <input type="password" className="form-control mb-2" placeholder="Password"
        onChange={(e) => setPassword(e.target.value)} />

      <button className="btn btn-success" onClick={register}>Register</button>
    </div>
  );
}

export default Register;