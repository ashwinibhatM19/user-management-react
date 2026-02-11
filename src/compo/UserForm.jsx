import { useState, useEffect } from "react";
import { createUser, updateUser } from "./UserService";

function UserForm({ selectedUser, onSave, onCancel }) {
  const [user, setUser] = useState({
    name: "",
    username: "",
    email: "",
    phone: "",
    city: "",
    company: "",
  });

  useEffect(() => {
    if (selectedUser) {
      setUser(selectedUser);
    }
  }, [selectedUser]);

  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (user.id) {
      updateUser(user.id, user).then(onSave);
    } else {
      createUser(user).then(onSave);
    }
  };

  return (
    <div>
      <h2>{user.id ? "Edit User" : "Add New User"}</h2>

      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Name" value={user.name} onChange={handleChange} />
        <input name="username" placeholder="Username" value={user.username} onChange={handleChange} />
        <input name="email" placeholder="Email" value={user.email} onChange={handleChange} />
        <input name="phone" placeholder="Phone" value={user.phone} onChange={handleChange} />
        <input name="city" placeholder="City" value={user.city} onChange={handleChange} />
        <input name="company" placeholder="Company" value={user.company} onChange={handleChange} />

        <button type="submit">Save</button>
        <button type="button" onClick={onCancel}>Cancel</button>
      </form>
    </div>
  );
}

export default UserForm;
