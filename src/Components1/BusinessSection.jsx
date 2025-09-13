import React from "react";
import { Star, ShieldCheck, Send } from "lucide-react";

const features = [
  {
    icon: <Star className="w-6 h-6 text-teal-400" />,
    title: "Rewards",
    desc: "The best credit cards offer some tantalizing combinations of promotions and prizes",
  },
  {
    icon: <ShieldCheck className="w-6 h-6 text-teal-400" />,
    title: "100% Secured",
    desc: "We take proactive steps make sure your information and transactions are secure.",
    highlight: true,
  },
  {
    icon: <Send className="w-6 h-6 text-teal-400" />,
    title: "Balance Transfer",
    desc: "A balance transfer credit card can save you a lot of money in interest charges.",
  },
];

export default function BusinessSection() {
  return (
    <section className="w-full bg-gradient-to-b from-gray-900 to-gray-950 py-16 px-6 md:px-16 flex flex-col md:flex-row items-center md:items-start justify-between gap-12">
      {/* Left Side */}
      <div className="flex-1 space-y-6">
        <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight">
          You do the business, <br /> we’ll handle the money.
        </h2>
        <p className="text-gray-400 max-w-md">
          With the right credit card, you can improve your financial life by
          building credit, earning rewards and saving money. But with hundreds
          of credit cards on the market.
        </p>
        <button className="px-6 py-3 rounded-md bg-gradient-to-r from-teal-400 to-cyan-400 text-black font-semibold shadow-md hover:opacity-90 transition">
          Get Started
        </button>
      </div>

      {/* Right Side Features */}
      <div className="flex-1 flex flex-col gap-6">
        {features.map((feature, index) => (
          <div
            key={index}
            className={`flex items-start gap-4 p-4 rounded-xl ${
              feature.highlight ? "bg-gray-800 shadow-lg" : ""
            }`}
          >
            <div className="flex items-center justify-center w-12 h-12 rounded-full bg-gray-900">
              {feature.icon}
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white">
                {feature.title}
              </h3>
              <p className="text-gray-400 text-sm">{feature.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
