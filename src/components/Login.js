import React, { useState } from "react";
import axios from "axios";

const Login = () => {
  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        form
      );

      // ✅ Store token
      localStorage.setItem("token", res.data.token);

      alert("Login Successful");
    } catch (err) {
      alert("Login Failed");
    }
  };

  return (
    <form onSubmit={handleLogin} className="card p-3">
      <h4>Login</h4>

      <input
        className="form-control mb-2"
        placeholder="Email"
        onChange={(e) =>
          setForm({ ...form, email: e.target.value })
        }
      />

      <input
        type="password"
        className="form-control mb-2"
        placeholder="Password"
        onChange={(e) =>
          setForm({ ...form, password: e.target.value })
        }
      />

      <button className="btn btn-primary">Login</button>
    </form>
  );
};

export default Login;