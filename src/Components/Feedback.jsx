import React from "react";
import lady1 from "../assets/laddy1.jpg";
import lady2 from "../assets/ladyy.jpg";
import { RiDoubleQuotesL } from "react-icons/ri";

const Subscribe = () => {
  
  return (
    <section className="py-12 bg-gradient-to-r from-gray-900 to-black text-center text-white">
      <h2 className="text-2xl font-bold mb-4">
        Subscribe to Loccus today, you don’t want to miss out
      </h2>
      <div className="flex justify-center gap-2">
        <input
          type="email"
          placeholder="Enter your email"
          className="px-30 py-4 rounded-lg text-white border border-gray-600"
        />
        <button className="bg-blue-600 px-6 py-3 rounded-lg hover:bg-blue-700">
          Subscribe
        </button>
      </div>
    </section>
  );
};


export default Subscribe;
