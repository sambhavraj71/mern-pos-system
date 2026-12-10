import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const navigate = useNavigate();

  const { login } = useAuth();

  const [form, setForm] =
    useState({
      email: "",
      password: "",
    });

  const submitHandler = async (
    e
  ) => {
    e.preventDefault();

    try {
      const { data } =
        await API.post(
          "/auth/login",
          form
        );

      login(data);

      navigate("/dashboard");
    } catch (error) {
      alert(
        error.response?.data
          ?.message
      );
    }
  };

  return (
    <div className="h-screen flex justify-center items-center">
          
      <form
        onSubmit={submitHandler}
        className="border p-6 rounded w-96"
      >
        <h2 className="text-2xl font-bold mb-4">
          Login
        </h2>
        <div style={{ padding: "10px", background: "#f8fafc", borderRadius: "8px", fontSize: "13px" }}>
          <h4 style={{ margin: "0 0 8px" }}>Demo Credentials for Review</h4>
          
          <p>Admin (POS): admin@posdemo.com | Admin@12345</p>
          <p style={{ marginBottom: 0, color: "#d97706" }}>
            Note: Backend is hosted on Render's free service, so it may take a little time to start up on the first visit.
          </p>
        </div>

        <input
          type="email"
          placeholder="Email"
          className="border w-full p-2 mb-3"
          onChange={(e) =>
            setForm({
              ...form,
              email:
                e.target.value,
            })
          }
        />

        <input
          type="password"
          placeholder="Password"
          className="border w-full p-2 mb-3"
          onChange={(e) =>
            setForm({
              ...form,
              password:
                e.target.value,
            })
          }
        />

        <button className="bg-black text-white w-full p-2">
          Login
        </button>
      </form>
    </div>


  );
}
