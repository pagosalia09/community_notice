import React, { useCallback, useEffect, useState } from "react";
import NoticeForm from "../../components/forms/NoticeForm";
import NoticeTable from "../../components/tables/NoticeTable";
import ConfirmDialog from "../../components/common/ConfirmDialog";
import { getAllCategories } from "../../services/categoryService";
import {
  addNotice,
  deleteManagedNotice,
  getManagedNotices,
  updateManagedNotice,
} from "../../services/noticeService";

const ManageNotice = () => {
  const [notices, setNotices] = useState([]);
  const [categories, setCategories] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [selectedNotice, setSelectedNotice] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const loadData = useCallback(async () => {
    try {
      setError("");
      const [noticeResponse, categoryResponse] = await Promise.all([
        getManagedNotices(),
        getAllCategories(),
      ]);
      setNotices(noticeResponse.data || []);
      setCategories((categoryResponse.data || []).filter((category) => category.status === "active"));
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Could not load notices.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadData(); }, [loadData]);

  const handleAdd = () => {
    setSelectedNotice(null);
    setIsEdit(false);
    setShowForm(true);
  };

  const handleSubmit = async (formData) => {
    setSaving(true);
    setError("");
    try {
      if (isEdit) await updateManagedNotice(selectedNotice._id, formData);
      else await addNotice(formData);
      setShowForm(false);
      await loadData();
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Could not save notice.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await deleteManagedNotice(deleteId);
      setNotices((current) => current.filter((notice) => notice._id !== deleteId));
      setDeleteId(null);
      setError("");
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Could not delete notice.");
      setDeleteId(null);
    }
  };

  const handleView = (notice) => {
    window.alert(`Title: ${notice.title}\nDescription: ${notice.description}\nCategory: ${notice.catId?.catgName || "—"}\nStatus: ${notice.approvalStatus}`);
  };

  return (
    <div className="manage-notice-page">
      <h2>Manage Notices</h2>
      {error && <div className="alert alert-danger">{error}</div>}
      {!showForm ? (
        <>
          <button type="button" onClick={handleAdd} disabled={categories.length === 0}>Add Notice</button>
          {loading ? <p>Loading notices…</p> : <NoticeTable notices={notices} onView={handleView} onEdit={(notice) => { setSelectedNotice(notice); setIsEdit(true); setShowForm(true); }} onDelete={setDeleteId} />}
          {!loading && categories.length === 0 && <p>Add an active category before creating a notice.</p>}
        </>
      ) : (
        <>
          {saving && <p>Saving notice…</p>}
          <NoticeForm initialData={selectedNotice || {}} categories={categories} isEdit={isEdit} onSubmit={handleSubmit} />
          <button type="button" onClick={() => setShowForm(false)} disabled={saving}>Cancel</button>
        </>
      )}
      <ConfirmDialog isOpen={Boolean(deleteId)} title="Delete Notice" message="Are you sure you want to delete this notice?" onConfirm={handleDelete} onCancel={() => setDeleteId(null)} />
    </div>
  );
};

export default ManageNotice;
