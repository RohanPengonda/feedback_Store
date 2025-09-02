import "./App.css";
import React, { useState } from "react";
import Feedback from "./components/Feedback";
import ShowFeedback from "./components/ShowFeedback";

function App() {
  const [page, setPage] = useState("feedback");

  return (
    <div className="flex flex-col items-center min-h-full bg-blue-200">
      <div className="w-full mb-6">
        <nav className="flex bg-gray-800 p-4 text-white">
          <button
            className=" cursor-pointer "
            onClick={() => setPage("feedback")}
          >
            Feedback
          </button>
          <button
            className="cursor-pointer ml-5"
            onClick={() => setPage("all-feedback")}
          >
            All Feedback
          </button>
        </nav>
      </div>
      {page === "feedback" && <Feedback />}
      {page === "all-feedback" && <ShowFeedback />}
    </div>
  );
}

export default App;
