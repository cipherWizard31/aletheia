import React from "react";
import "./verses.css";
import verses from "./verses";
import { Button } from "@/components/ui/button";

const topics = [...new Set(verses.flatMap((v) => v.tags))];

const page = () => {
  return (
    <div>
      <div>
        {topics.map((topic) => (
          <div key={topic} className="topic-section">
            <Button variant="default" className="bg-blue-600 hover:bg-blue-700">
              {topic}
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default page;
