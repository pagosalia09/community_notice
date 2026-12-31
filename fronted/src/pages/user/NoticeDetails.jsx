import React from "react";
import { useParams, Link } from "react-router-dom";

const NoticeDetails = () => {
  const { id } = useParams();

  // Temporary data - Backend API પછી connect કરીશું.
  const notices = [
    {
      _id: "1",
      title: "Water Supply Notice",
      description:
        "Water supply will remain closed tomorrow due to maintenance work. Please store sufficient water.",
      category: "Water Supply",
      publishDate: "2026-12-30",
      expiryDate: "2027-01-02",
    },
    {
      _id: "2",
      title: "Electricity Notice",
      description:
        "Electricity maintenance work is scheduled. Please plan accordingly.",
      category: "Electricity",
      publishDate: "2026-12-29",
      expiryDate: "2027-01-03",
    },
  ];

  const notice = notices.find((item) => item._id === id);

  if (!notice) {
    return (
      <div className="container">
        <h2>Notice Not Found</h2>
        <Link to="/user/notices">Back to Notice Board</Link>
      </div>
    );
  }

  return (
    <div className="container">
      <h2 className="page-title">Notice Details</h2>

      <div className="card">
        <h3>{notice.title}</h3>

        <p>
          <strong>Category:</strong> {notice.category}
        </p>

        <p>
          <strong>Description:</strong>
        </p>
        <p>{notice.description}</p>

        <p>
          <strong>Publish Date:</strong> {notice.publishDate}
        </p>

        <p>
          <strong>Expiry Date:</strong> {notice.expiryDate}
        </p>

        <Link to="/user/notices">Back to Notice Board</Link>
      </div>
    </div>
  );
};

export default NoticeDetails;