import React from "react";

const stats = [
  { value: "3800+", label: "USER ACTIVE" },
  { value: "230+", label: "TRUSTED BY COMPANY" },
  { value: "$230M+", label: "TRANSACTION" },
];

export default function StatsSection() {
  return (
    <section className="w-full bg-gradient-to-b from-gray-900 to-gray-950 py-16 px-6 md:px-16 flex flex-col md:flex-row items-center md:items-start justify-between gap-12">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16 px-6">
        {stats.map((stat, index) => (
          <React.Fragment key={index}>
            <div className="flex gap-2 text-center md:text-left">
              <span className="text-3xl md:text-3xl font-extrabold text-white">
                {stat.value}
              </span>
              <p className="text-teal-300 text-1xl md:text-base tracking-wide mt-1">
                {stat.label}
              </p>
            </div>

            {/* Divider except last item */}
            {index < stats.length - 1 && (
              <div className="hidden md:block h-10 w-px bg-gray-600" />
            )}
          </React.Fragment>
        ))}
      </div>
    </section>
  );
}
