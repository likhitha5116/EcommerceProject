import { useState } from "react";
import API from "../services/api";
import "../styles/Auth.css";

function Register() {

  const [formData, setFormData] = useState({
    name: "",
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

      const response = await API.post("/users/register", formData);

      alert(response.data.message);

      console.log(response.data);


    } catch (error) {

      console.log(error);

      alert(error.response?.data?.message || "Registration failed");

    }

  };


  return (

    <div className="auth-container">

      <h1>Register</h1>


      <form
        className="auth-form"
        onSubmit={handleSubmit}
      >


        <input
          type="text"
          name="name"
          placeholder="Name"
          onChange={handleChange}
        />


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
          Register
        </button>


      </form>


    </div>

  );
}

export default Register;