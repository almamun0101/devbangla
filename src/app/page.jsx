"use client";
import React, { useState } from "react";
import Sidebar from "./Component/sidebar";


export default function Home() {
  const [selectedTopic, setSelectedTopic] = useState("Welcome");

  return (
    <div className="flex w-full">
      <Sidebar onSelect={setSelectedTopic} />

      <main className="flex-1 p-6 bg-white">
        {selectedTopic === "Welcome" && (
          <h1 className="text-3xl font-bold">Welcome to DevBangla 🚀</h1>
        )}
        {selectedTopic === "HTML" && (
          <div>
            <h1 className="text-2xl font-bold mb-2">HTML Tutorial</h1>
            <p>HTML is the standard markup language for building web pages...</p>
          </div>
        )}
        {selectedTopic === "CSS" && (
          <div>
            <h1 className="text-2xl font-bold mb-2">CSS Tutorial</h1>
            <p>CSS is used for styling and layouts...</p>
          </div>
        )}
        {selectedTopic === "JavaScript" && (
          <div>
            <h1 className="text-2xl font-bold mb-2">JavaScript Tutorial</h1>
            <p>JavaScript is the programming language of the web...</p>
          </div>
        )}
        {selectedTopic === "React" && (
          <div>
            <h1 className="text-2xl font-bold mb-2">React Tutorial</h1>
            <p>React is a JavaScript library for building UIs...</p>
          </div>
        )}
      </main>
    </div>
  );
}
