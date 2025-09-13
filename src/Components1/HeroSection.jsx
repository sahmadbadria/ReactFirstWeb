import React from "react";
import { ArrowUpRight } from "lucide-react";
import Roboot from "../assets/robot.png"; // replace with your card image

export default function HeroSection() {
  return (
    <section className="w-full bg-gradient-to-br from-gray-900 to-gray-950 text-white px-6 md:px-20 py-20 flex flex-col md:flex-row items-center justify-between">
      {/* Left Side Content */}
      <div className="flex-1 space-y-8">
        {/* Discount Banner */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-gray-800 text-sm text-gray-300">
          <span className="bg-teal-500 w-4 h-4 flex items-center justify-center text-xs rounded">
            ✔
          </span>
          20% DISCOUNT FOR 1 MONTH ACCOUNT
        </div>

        {/* Heading */}
        <h1 className="text-4xl md:text-6xl font-bold leading-tight">
          The Next <span className="text-teal-400">Generation</span>
          <br /> Payment Method.
        </h1>

        {/* Description */}
        <p className="text-gray-400 max-w-md">
          Our team of experts uses a methodology to identify the credit cards
          most likely to fit your needs. We examine annual percentage rates,
          annual fees.
        </p>
        <div className="flex gap-4">
          <button className="mt-4 flex items-center gap-2 px-6 py-2 rounded-full border border-teal-400 text-teal-400 hover:bg-teal-400 hover:text-black transition text-2xl text-white">
            Get Started <ArrowUpRight size={20} />
          </button>
          <button className=" mt-4 flex items-center gap-2 px-6 py-2 rounded-full border border-teal-400 text-teal-400 hover:bg-teal-400 hover:text-black transition text-2xl text-white">
            Get Started <ArrowUpRight size={10} />
          </button>
        </div>

        {/* Button */}
      </div>

      {/* Right Side Images */}
      <div className="flex-1 relative flex justify-center mt-12 md:mt-0">
        <div className="">
          <button className="absolute mt-4 flex items-center gap-2 px-4 py-14 rounded-full border border-teal-400 text-teal-400 hover:bg-teal-400 hover:text-black transition text-1xl text-white">
            Get Started <ArrowUpRight size={20} />
          </button>
        </div>
        {/* Floating Elements */}
        <div className="absolute top-10 right-12 w-10 h-10 bg-cyan-400 rounded-full blur-xlg animate-bounce"></div>
        <div className="absolute top-20 right-22 w-10 h-10 bg-cyan-200 rounded-full blur-lg animate-bounce"></div>
        <div className="absolute bottom-16 left-16 w-6 h-6 bg-cyan-300 rounded-full blur-lg animate-bounce"></div>

        {/* Robot Hand */}
        <img
          src={Roboot}
          alt="Robot Hand"
          className="w-[500px] md:w-[500px] relative z-10 ml-60"
        />

        {/* Card Overlay */}
        {/* <img
          src={cardImg}
          alt="Card"
          className="absolute top-0 w-[300px] md:w-[400px] drop-shadow-2xl"
        /> */}
      </div>
    </section>
  );
}
