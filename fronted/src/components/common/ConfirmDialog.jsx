
import React from "react";

const ConfirmDialog = ({
  isOpen,
  title = "Confirm Action",
  message = "Are you sure?",
  onConfirm,
  onCancel
}) => {
  if (!isOpen) {
    return null;
  }

  return (
    <div className="confirm-overlay">
      <div className="confirm-dialog">
        <h3>{title}</h3>

        <p>{message}</p>

        <div className="confirm-actions">
          <button onClick={onCancel} className="cancel-btn">
            Cancel
          </button>

          <button onClick={onConfirm} className="confirm-btn">
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmDialog;
