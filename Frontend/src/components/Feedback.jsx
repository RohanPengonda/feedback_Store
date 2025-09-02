import React, { useState } from "react";

const Feedback = () => {
  const [message, setMessage] = useState("");

  const handleSubmit = async () => {
    if (!message) return alert("Please enter feedback!");

    await fetch("http://localhost:5000/api/feedback", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message }),
    });

    setMessage(""); // clear textarea
    alert("Feedback submitted!");
  };

  return (
    <div className="">
      <div className="flex flex-col bg-white p-6 gap-2 rounded shadow-md w-96 border border-gray-800">
        <h1 className="text-2xl text-center">Feedback Store</h1>
        <textarea
          rows="5"
          cols="40"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="border p-2 w-full mt-4 rounded size-40"
          placeholder="Write your feedback"
        />
        <button
          onClick={handleSubmit}
          className="border rounded p-2 bg-green-700 hover:bg-green-500 cursor-pointer"
        >
          Submit
        </button>
        <button
          className="border rounded p-2 bg-red-800 hover:bg-red-600 cursor-pointer"
          onClick={() => setMessage("")}
        >
          Clear
        </button>
      </div>
    </div>
  );
};

export default Feedback;
