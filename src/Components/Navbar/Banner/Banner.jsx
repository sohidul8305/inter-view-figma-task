import React from "react";
import Navbar from "../Navbar";

const Banner = () => {
  return (
    <div className="relative w-full bg-[hsl(204,94%,94%)] min-h-screen overflow-hidden">

      {/* Navbar inside Banner */}
      <div className="absolute top-6 left-0 w-full z-50">
        <Navbar />
      </div>

      {/* Banner Content */}
      <div className="min-h-screen flex items-center pt-32">
        <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* Left Content */}
          <div className="space-y-6">
            <div className="inline-block px-4 py-1 rounded-full bg-blue-100 text-blue-700 font-medium">
              Smart Solutions
            </div>

            <h1 className="text-4xl md:text-6xl font-extrabold text-[#0F172A] leading-tight">
              We're The Best Tech Leading <br />
              <span className="text-blue-700">Company In Bangladesh</span>
            </h1>

            <p className="text-gray-600 text-lg max-w-lg">
              We help businesses grow with modern websites, Web3 solutions,
              mobile apps, and result-driven UI/UX design.
            </p>

            <div className="flex gap-4 pt-4">
              <button className="btn btn-primary bg-blue-700 hover:bg-blue-800 border-none rounded-full px-8">
                Start Your Project →
              </button>
              <button className="btn btn-outline bg-white rounded-full px-8">
                View Our Work
              </button>
            </div>
          </div>

          {/* Right Image */}
          <div className="flex justify-center lg:justify-end">
            <img
              src="/src/assets/loan2.jpg"
              alt="Illustration"
              className="max-w-[550px] w-full drop-shadow-2xl"
            />
          </div>

        </div>
      </div>
    </div>
  );
};

export default Banner;
