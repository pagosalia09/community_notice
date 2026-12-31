
import React, { useState } from "react";
import UserForm from "../../components/forms/UserForm";
import UserTable from "../../components/tables/UserTable";
import ConfirmDialog from "../../components/common/ConfirmDialog";

const ManageUser = () => {
  const [users, setUsers] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [deleteId, setDeleteId] = useState(null);

  const handleAdd = () => {
    setSelectedUser(null);
    setIsEdit(false);
    setShowForm(true);
  };

  const handleSubmit = (formData) => {
    if (isEdit) {
      setUsers((prev) =>
        prev.map((user) =>
          user._id === selectedUser._id
            ? { ...user, ...formData }
            : user
        )
      );
    } else {
      setUsers((prev) => [
        ...prev,
        { ...formData, _id: Date.now().toString() }
      ]);
    }

    setShowForm(false);
  };

  const handleEdit = (user) => {
    setSelectedUser(user);
    setIsEdit(true);
    setShowForm(true);
  };

  const handleDelete = () => {
    setUsers((prev) =>
      prev.filter((user) => user._id !== deleteId)
    );

    setDeleteId(null);
  };

  const handleView = (user) => {
    alert(
      `Name: ${user.name}\nEmail: ${user.email}\nMobile: ${user.mobile}`
    );
  };

  return (
    <div className="manage-user-page">
      <h2>Manage Users</h2>

      {!showForm ? (
        <>
          <button onClick={handleAdd}>Add User</button>

          <UserTable
            users={users}
            onView={handleView}
            onEdit={handleEdit}
            onDelete={setDeleteId}
          />
        </>
      ) : (
        <UserForm
          initialData={selectedUser || {}}
          isEdit={isEdit}
          onSubmit={handleSubmit}
        />
      )}

      <ConfirmDialog
        isOpen={Boolean(deleteId)}
        title="Delete User"
        message="Are you sure you want to delete this user?"
        onConfirm={handleDelete}
        onCancel={() => setDeleteId(null)}
      />
    </div>
  );
};

export default ManageUser;
