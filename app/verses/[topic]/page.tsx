"use client";


import verses  from "../../../data/verses";
import { useParams } from "next/navigation";

const TopicPage = () => {
  const { topic } = useParams(); // Get the topic from the URL params

  // Filter verses based on the topic
  const filteredVerses = verses.filter((verse) => verse.tags.includes(topic));

  return (
    <div>
      <h1 className="w-full text-center text-5xl py-7">Verses about <span className="font-bold capitalize italic">{topic}</span></h1>
      {filteredVerses.length > 0 ? (
        <div className="w-full text-center mb-5">
          {filteredVerses.map((verse) => (
            <div key={verse.id} className="border-b border-gray-300 py-4 w-[70%] mx-auto">
              {verse.text}
              <br /> 
              <strong className="italic">{verse.reference}</strong> 
            </div>
          ))}
        </div>
      ) : (
        <p>No verses found for this topic.</p>
      )}
    </div>
  );
};

export default TopicPage;
