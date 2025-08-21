"use client";
import React from "react";

export default function Navbar() {
  return (
    <div className="w-full bg-gray-100 px-4 pt-16 py-2 text-black flex items-center justify-between shadow-sm">
      <input
        type="text"
        placeholder="Search..."
        className="px-3 py-2 w-64 text-black border rounded-lg outline-none focus:ring-2 focus:ring-green-500"
      />
      <div className="flex gap-3">
        <button className="px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
          Login
        </button>
        <button className="px-3 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700">
          Sign Up
        </button>
      </div>
    </div>
  );
}
