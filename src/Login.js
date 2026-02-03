import { useState } from "react";

const Login = () => {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {   console.log("Changed", e.target.name);
    console.log("Changed", e.target.value);
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <form>
      <label>Email</label>
      <input type="text" name="email" value={form.email} onChange={handleChange} />
      <label>Password</label>
      <input type="password" name="password" value={form.password} onChange={handleChange} />
    </form>
  );
};

export default Login;