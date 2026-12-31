import React, { useState } from "react";
import { Link } from "react-router-dom";
import SearchBar from "../../components/common/SearchBar";

const NoticeBoard = () => {
  const [search, setSearch] = useState("");

  // Temporary data - Backend API પછી connect કરીશું.
  const [notices] = useState([
    {
      _id: "1",
      title: "Water Supply Notice",
      description: "Water supply will remain closed tomorrow.",
      category: "Water Supply",
      publishDate: "2026-12-30",
    },
    {
      _id: "2",
      title: "Electricity Notice",
      description: "Electricity maintenance work is scheduled.",
      category: "Electricity",
      publishDate: "2026-12-29",
    },
  ]);

  const filteredNotices = notices.filter((notice) =>
    notice.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h2 className="page-title">Notice Board</h2>

      <SearchBar
        value={search}
        onChange={setSearch}
        placeholder="Search notices..."
      />

      <div className="notice-list">
        {filteredNotices.length > 0 ? (
          filteredNotices.map((notice) => (
            <div className="card" key={notice._id}>
              <h3>{notice.title}</h3>

              <p>{notice.description}</p>

              <p>
                <strong>Category:</strong> {notice.category}
              </p>

              <p>
                <strong>Publish Date:</strong> {notice.publishDate}
              </p>

              <Link to={`/user/notice/${notice._id}`}>
                View Details
              </Link>
            </div>
          ))
        ) : (
          <p>No notices found.</p>
        )}
      </div>
    </div>
  );
};

export default NoticeBoard;