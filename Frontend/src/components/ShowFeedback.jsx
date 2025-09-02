// components/ShowFeedback.js
import React, { useEffect, useState } from "react";

function ShowFeedback() {
  const [feedbacks, setFeedbacks] = useState([]);
  const [search, setSearch] = useState("");

  // Fetch feedbacks from backend

  useEffect(() => {
    fetch(`http://localhost:5000/api/feedback?search=${search}`)
      .then((res) => res.json())
      .then((data) => setFeedbacks(data))
      .catch((error) => {
        console.error("Error fetching feedbacks:", error);
      });
    console.log(feedbacks);
    console.log(search);
  }, [search]);

  return (
    <div className="p-6 bg-white shadow rounded w-96">
      <h1 className="text-2xl font-semibold mb-2 text-center ">
        All Feedbacks
      </h1>
      <input
        type="text"
        placeholder="Search feedback..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full border p-2 rounded mb-3"
      />

      <ul className="space-y-2">
        {feedbacks ? (
          feedbacks.map((fb) => (
            <li key={fb._id} className="border p-2 rounded bg-gray-100">
              {fb.message}
              <div className="text-xs mt-2 text-gray-500">
                {new Date(fb.createdAt).toLocaleString()}
              </div>
            </li>
          ))
        ) : (
          <h1>No Feedbacks</h1>
        )}
      </ul>
    </div>
  );
}

export default ShowFeedback;
