"use client";
import React from "react";

export default function Sidebar({ onSelect }) {
  const topics = ["HTML", "CSS", "JavaScript", "React", "Next.js", "Node.js"];

  return (
    <div className="w-64 bg-gray-200 h-screen p-4 overflow-y-auto shadow-md text-black">
      <h2 className="text-xl font-semibold mb-4">Tutorials</h2>
      <ul className="space-y-2">
        {topics.map((topic) => (
          <li key={topic}>
            <button
              onClick={() => onSelect(topic)}
              className="w-full text-left px-2 py-1 rounded hover:bg-gray-300"
            >
              {topic}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
