import React, { useState } from "react";
import UserList from "./compo/UserList";
import UserForm from "./compo/UserForm";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  const [selectedUser, setSelectedUser] = useState(null);
  const [refresh, setRefresh] = useState(false);

  const handleEdit = (user) => {
    setSelectedUser(user);
  };

  const handleSuccess = () => {
    setSelectedUser(null);
    setRefresh(!refresh); // trigger refresh
  };

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">User Management</h2>

      {/* Add / Edit Form */}
      <UserForm
        selectedUser={selectedUser}
        onSuccess={handleSuccess}
      />

      <hr />

      {/* User List */}
      <UserList
        onEdit={handleEdit}
        refresh={refresh}
      />
    </div>
  );
}

export default App;
