
import React, { useState } from "react";
import NoticeForm from "../../components/forms/NoticeForm";
import NoticeTable from "../../components/tables/NoticeTable";
import ConfirmDialog from "../../components/common/ConfirmDialog";

const ManageNotice = () => {
  const [notices, setNotices] = useState([]);
  const [categories] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [selectedNotice, setSelectedNotice] = useState(null);
  const [deleteId, setDeleteId] = useState(null);

  const handleAdd = () => {
    setSelectedNotice(null);
    setIsEdit(false);
    setShowForm(true);
  };

  const handleSubmit = (formData) => {
    if (isEdit) {
      setNotices((prev) =>
        prev.map((notice) =>
          notice._id === selectedNotice._id
            ? { ...notice, ...formData }
            : notice
        )
      );
    } else {
      setNotices((prev) => [
        ...prev,
        {
          ...formData,
          _id: Date.now().toString(),
          approvalStatus: "approved"
        }
      ]);
    }

    setShowForm(false);
  };

  const handleEdit = (notice) => {
    setSelectedNotice(notice);
    setIsEdit(true);
    setShowForm(true);
  };

  const handleDelete = () => {
    setNotices((prev) =>
      prev.filter((notice) => notice._id !== deleteId)
    );

    setDeleteId(null);
  };

  const handleView = (notice) => {
    alert(
      `Title: ${notice.title}\nDescription: ${notice.description}\nStatus: ${notice.approvalStatus}`
    );
  };

  return (
    <div className="manage-notice-page">
      <h2>Manage Notices</h2>

      {!showForm ? (
        <>
          <button onClick={handleAdd}>Add Notice</button>

          <NoticeTable
            notices={notices}
            onView={handleView}
            onEdit={handleEdit}
            onDelete={setDeleteId}
          />
        </>
      ) : (
        <NoticeForm
          initialData={selectedNotice || {}}
          categories={categories}
          isEdit={isEdit}
          onSubmit={handleSubmit}
        />
      )}

      <ConfirmDialog
        isOpen={Boolean(deleteId)}
        title="Delete Notice"
        message="Are you sure you want to delete this notice?"
        onConfirm={handleDelete}
        onCancel={() => setDeleteId(null)}
      />
    </div>
  );
};

export default ManageNotice;
