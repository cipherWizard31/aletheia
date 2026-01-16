"use client";


import { Button } from "@/components/ui/button";
import verses  from "../../../data/verses";
import { useParams } from "next/navigation";
import Link from "next/link";

const TopicPage = () => {
  const { topic } = useParams(); // Get the topic from the URL params

  // Filter verses based on the topic
  const filteredVerses = verses.filter((verse) => verse.tags.includes(topic));

  return (
    <div>
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0,0&icon_names=arrow_back" />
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
      <div className="w-full text-center mt-10">
      <Link href={"/verses"}><Button> <span className="material-symbols-outlined">
arrow_back
</span> Back</Button></Link>
      </div>
    </div>
  );
};

export default TopicPage;
