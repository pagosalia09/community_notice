
import React, { useState } from "react";
import CategoryForm from "../../components/forms/CategoryForm";
import CategoryTable from "../../components/tables/CategoryTable";
import ConfirmDialog from "../../components/common/ConfirmDialog";

const ManageCategory = () => {
  const [categories, setCategories] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [deleteId, setDeleteId] = useState(null);

  const handleAdd = () => {
    setSelectedCategory(null);
    setIsEdit(false);
    setShowForm(true);
  };

  const handleSubmit = (formData) => {
    if (isEdit) {
      setCategories((prev) =>
        prev.map((category) =>
          category._id === selectedCategory._id
            ? { ...category, ...formData }
            : category
        )
      );
    } else {
      setCategories((prev) => [
        ...prev,
        { ...formData, _id: Date.now().toString() }
      ]);
    }

    setShowForm(false);
  };

  const handleEdit = (category) => {
    setSelectedCategory(category);
    setIsEdit(true);
    setShowForm(true);
  };

  const handleDelete = () => {
    setCategories((prev) =>
      prev.filter((category) => category._id !== deleteId)
    );

    setDeleteId(null);
  };

  const handleView = (category) => {
    alert(
      `Category: ${category.catgName}\nDescription: ${category.description}\nStatus: ${category.status}`
    );
  };

  return (
    <div className="manage-category-page">
      <h2>Manage Categories</h2>

      {!showForm ? (
        <>
          <button onClick={handleAdd}>Add Category</button>

          <CategoryTable
            categories={categories}
            onView={handleView}
            onEdit={handleEdit}
            onDelete={setDeleteId}
          />
        </>
      ) : (
        <CategoryForm
          initialData={selectedCategory || {}}
          isEdit={isEdit}
          onSubmit={handleSubmit}
        />
      )}

      <ConfirmDialog
        isOpen={Boolean(deleteId)}
        title="Delete Category"
        message="Are you sure you want to delete this category?"
        onConfirm={handleDelete}
        onCancel={() => setDeleteId(null)}
      />
    </div>
  );
};

export default ManageCategory;
