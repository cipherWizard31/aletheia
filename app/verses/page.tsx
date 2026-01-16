import React from "react";
import "./verses.css";
import verses from "../../data/verses";


const topics = [...new Set(verses.flatMap((v) => v.tags))];

const page = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-6 lg:px-10">
      {topics.map((topic) => (
        <div
          key={topic}
          className="bg-white shadow-md rounded-lg p-6 border border-gray-200 hover:shadow-lg transition-shadow"
        >
          <h3 className="text-lg font-semibold text-gray-800 mb-4 capitalize">
            {topic}
          </h3>
          <a
            href={`/verses/${topic.toLowerCase()}`}
            className="inline-block bg-black text-white text-sm font-medium py-2 px-4 rounded hover:bg-gray-800 transition-colors"
          >
            View Verses →
          </a>
        </div>
      ))}
    </div>
  );
};

export default page;
