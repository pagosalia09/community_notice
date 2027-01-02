import React, { useCallback, useEffect, useState } from "react";
import UserForm from "../../components/forms/UserForm";
import UserTable from "../../components/tables/UserTable";
import ConfirmDialog from "../../components/common/ConfirmDialog";
import { addUser, deleteUser, getAllUsers, updateUser } from "../../services/userService";

const ManageUser = () => {
  const [users, setUsers] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const loadUsers = useCallback(async () => {
    try {
      setError("");
      const response = await getAllUsers();
      setUsers(response.data || []);
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Could not load users.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadUsers(); }, [loadUsers]);

  const handleAdd = () => {
    setSelectedUser(null);
    setIsEdit(false);
    setShowForm(true);
  };

  const handleSubmit = async (formData) => {
    setSaving(true);
    setError("");
    try {
      if (isEdit) {
        const response = await updateUser(selectedUser._id, formData);
        setUsers((current) => current.map((user) => user._id === selectedUser._id ? response.data : user));
      } else {
        await addUser(formData);
        await loadUsers();
      }
      setShowForm(false);
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Could not save user.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await deleteUser(deleteId);
      setUsers((current) => current.filter((user) => user._id !== deleteId));
      setDeleteId(null);
      setError("");
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Could not delete user.");
      setDeleteId(null);
    }
  };

  const handleView = (user) => {
    window.alert(`Name: ${user.name}\nEmail: ${user.email}\nMobile: ${user.mobile}\nAddress: ${user.address}\nStatus: ${user.status}`);
  };

  return (
    <div className="manage-user-page">
      <h2>Manage Users</h2>
      {error && <div className="alert alert-danger">{error}</div>}
      {!showForm ? (
        <>
          <button type="button" onClick={handleAdd}>Add User</button>
          {loading ? <p>Loading users…</p> : <UserTable users={users} onView={handleView} onEdit={(user) => { setSelectedUser(user); setIsEdit(true); setShowForm(true); }} onDelete={setDeleteId} />}
        </>
      ) : (
        <>
          {saving && <p>Saving user…</p>}
          <UserForm
            initialData={selectedUser || {}}
            isEdit={isEdit}
            onSubmit={handleSubmit}
            onCancel={() => setShowForm(false)}
            saving={saving}
          />
        </>
      )}
      <ConfirmDialog isOpen={Boolean(deleteId)} title="Delete User" message="Are you sure you want to delete this user?" onConfirm={handleDelete} onCancel={() => setDeleteId(null)} />
    </div>
  );
};

export default ManageUser;
