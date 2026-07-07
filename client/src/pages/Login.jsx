import { useState } from "react";
import API from "../services/api";
import "../styles/Auth.css";

function Login() {

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });


  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

  };


  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const response = await API.post("/users/login", formData);

      alert(response.data.message);

      localStorage.setItem("token", response.data.token);

      console.log(response.data);


    } catch (error) {

      console.log(error);

      alert(error.response?.data?.message || "Login failed");

    }

  };


  return (

    <div className="auth-container">

      <h1>Login</h1>


      <form 
        className="auth-form"
        onSubmit={handleSubmit}
      >


        <input
          type="email"
          name="email"
          placeholder="Email"
          onChange={handleChange}
        />


        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange}
        />


        <button type="submit">
          Login
        </button>


      </form>


    </div>

  );
}

export default Login;