"use client";
import React from "react";

export default function Topbar() {
  return (
    <div className="w-full fixed mb-20 bg-green-600 text-white px-4 py-3 flex items-center justify-between shadow">
      <h1 className="text-2xl font-bold">DevBangla</h1>

      <nav className="flex gap-4 text-sm font-medium">
        <a href="#" className="hover:underline">HTML</a>
        <a href="#" className="hover:underline">CSS</a>
        <a href="#" className="hover:underline">JavaScript</a>
        <a href="#" className="hover:underline">React</a>
        <a href="#" className="hover:underline">Next.js</a>
        <a href="#" className="hover:underline">More ▾</a>
      </nav>
    </div>
  );
}
