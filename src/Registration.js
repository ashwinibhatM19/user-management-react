import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function Registration() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    gender: "",
    dob: "",
    phone: "",
    address: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Password validation
    if (form.password !== form.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    // Save to backend
    axios.post("http://localhost:3001/users", form)
      .then(() => {
        alert("Registration Successful!");

        // Reset form
        setForm({
          name: "",
          email: "",
          password: "",
          confirmPassword: "",
          gender: "",
          dob: "",
          phone: "",
          address: "",
        });

        // Redirect to login
        navigate("/login");
      })
      .catch((error) => {
        console.log("Error:", error);
      });
  };

  return (
    <>
      <h2>Registration Form</h2>

      <form onSubmit={handleSubmit}>
        <label>Name</label><br />
        <input 
          type="text" 
          name="name" 
          value={form.name}
          onChange={handleChange} 
          required
        /><br /><br />

        <label>Email</label><br />
        <input 
          type="email" 
          name="email" 
          value={form.email}
          onChange={handleChange} 
          required
        /><br /><br />

        <label>Password</label><br />
        <input 
          type="password" 
          name="password" 
          value={form.password}
          onChange={handleChange} 
          required
        /><br /><br />

        <label>Confirm Password</label><br />
        <input 
          type="password" 
          name="confirmPassword" 
          value={form.confirmPassword}
          onChange={handleChange} 
          required
        /><br /><br />

        <label>Gender</label><br />
        <input 
          type="radio" 
          name="gender" 
          value="Male" 
          onChange={handleChange} 
          required
        /> Male
        <br />
        <input 
          type="radio" 
          name="gender" 
          value="Female" 
          onChange={handleChange} 
        /> Female
        <br /><br />

        <label>Date of Birth</label><br />
        <input 
          type="date" 
          name="dob" 
          value={form.dob}
          onChange={handleChange} 
          required
        /><br /><br />

        <label>Phone Number</label><br />
        <input 
          type="text" 
          name="phone" 
          value={form.phone}
          onChange={handleChange} 
          required
        /><br /><br />

        <label>Address</label><br />
        <textarea 
          name="address" 
          value={form.address}
          onChange={handleChange}
          required
        ></textarea><br /><br />

        <button type="submit">Register</button>
      </form>

      <p>
        Already registered? <Link to="/login">Login</Link>
      </p>
    </>
  );
}

export default Registration;
