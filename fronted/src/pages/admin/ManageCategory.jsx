import React, { useCallback, useEffect, useState } from "react";
import CategoryForm from "../../components/forms/CategoryForm";
import CategoryTable from "../../components/tables/CategoryTable";
import ConfirmDialog from "../../components/common/ConfirmDialog";
import {
  addCategory,
  deleteCategory,
  getAllCategories,
  updateCategory,
} from "../../services/categoryService";

const ManageCategory = () => {
  const [categories, setCategories] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const loadCategories = useCallback(async () => {
    try {
      setError("");
      const response = await getAllCategories();
      setCategories(response.data || []);
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Could not load categories.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadCategories(); }, [loadCategories]);

  const handleAdd = () => {
    setSelectedCategory(null);
    setIsEdit(false);
    setShowForm(true);
  };

  const handleSubmit = async (formData) => {
    setSaving(true);
    setError("");
    try {
      if (isEdit) await updateCategory(selectedCategory._id, formData);
      else await addCategory(formData);
      setShowForm(false);
      await loadCategories();
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Could not save category.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await deleteCategory(deleteId);
      setCategories((current) => current.filter((category) => category._id !== deleteId));
      setDeleteId(null);
      setError("");
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Could not delete category.");
      setDeleteId(null);
    }
  };

  const handleView = (category) => {
    window.alert(`Category: ${category.catgName}\nDescription: ${category.description}\nStatus: ${category.status}`);
  };

  return (
    <div className="manage-category-page">
      <h2>Manage Categories</h2>
      {error && <div className="alert alert-danger">{error}</div>}
      {!showForm ? (
        <>
          <button type="button" onClick={handleAdd}>Add Category</button>
          {loading ? <p>Loading categories…</p> : (
            <CategoryTable
              categories={categories}
              onView={handleView}
              onEdit={(category) => { setSelectedCategory(category); setIsEdit(true); setShowForm(true); }}
              onDelete={setDeleteId}
            />
          )}
        </>
      ) : (
        <>
          {saving && <p>Saving category…</p>}
          <CategoryForm
            initialData={selectedCategory || {}}
            isEdit={isEdit}
            onSubmit={handleSubmit}
            onCancel={() => setShowForm(false)}
            saving={saving}
          />
        </>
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
