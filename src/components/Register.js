import React, { useState } from "react";
import axios from "axios";

const Register = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      await axios.post(
        "http://localhost:5000/api/auth/register",
        form
      );

      alert("Registered Successfully");
    } catch {
      alert("Error");
    }
  };

  return (
    <form onSubmit={handleRegister} className="card p-3">
      <h4>Register</h4>

      <input className="form-control mb-2"
        placeholder="Name"
        onChange={e => setForm({...form, name: e.target.value})} />

      <input className="form-control mb-2"
        placeholder="Email"
        onChange={e => setForm({...form, email: e.target.value})} />

      <input type="password" className="form-control mb-2"
        placeholder="Password"
        onChange={e => setForm({...form, password: e.target.value})} />

      <button className="btn btn-success">Register</button>
    </form>
  );
};

export default Register;