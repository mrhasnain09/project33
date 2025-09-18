// src/app/page.tsx
"use client";
import React from "react";

const HomePage: React.FC = () => {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-blue-100 via-white to-blue-200 text-gray-900">
      {/* Welcome Heading */}
      <h2 className="text-5xl font-extrabold text-blue-700 mb-12 drop-shadow-md text-center">
        Welcome
      </h2>

      {/* Content Section */}
      <section className="flex flex-col md:flex-row items-center justify-center gap-12">
        {/* Left Side - Text */}
        <div className="text-center md:text-left max-w-md">
          <h1 className="text-4xl font-bold tracking-tight">
            Muhammad Hasnain
          </h1>
          <p className="mt-3 text-lg text-gray-700">
            AI & Web Development Enthusiast
          </p>
          <button className="mt-6 px-8 py-3 bg-blue-600 text-white hover:bg-blue-700 rounded-lg font-semibold shadow-md transition duration-300">
            Get Started
          </button>
        </div>

        {/* Right Side - Image */}
        <img
          src="/ar.jpg" // apni image public folder main rakho
          alt="Profile"
          className="w-56 h-56 object-cover shadow-2xl border-4 border-white"
        />
      </section>
    </main>
  );
};

export default HomePage;
