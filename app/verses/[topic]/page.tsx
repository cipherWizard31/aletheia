"use client";


import verses  from "../../../data/verses";
import { useParams } from "next/navigation";

const TopicPage = () => {
  const { topic } = useParams(); // Get the topic from the URL params

  // Filter verses based on the topic
  const filteredVerses = verses.filter((verse) => verse.tags.includes(topic));

  return (
    <div>
      <h1 className="w-full text-center">Verses about {topic}</h1>
      {filteredVerses.length > 0 ? (
        <ul>
          {filteredVerses.map((verse) => (
            <li key={verse.id}>
              <strong>{verse.reference}</strong>: {verse.text}
            </li>
          ))}
        </ul>
      ) : (
        <p>No verses found for this topic.</p>
      )}
    </div>
  );
};

export default TopicPage;
