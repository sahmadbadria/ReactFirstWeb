import React from "react";

export default function Business() {
  return (
    <div>
      Business
      <div className="bg-white shadow-lg rounded-2xl p-6 flex flex-col items-start gap-4 hover:shadow-xl transition">
        <Briefcase className="w-10 h-10 text-indigo-600" />
        <h3 className="text-lg font-semibold text-gray-900">Business Growth</h3>
        <p className="text-gray-600 text-sm">
          Empower your business with smart solutions designed to scale.
        </p>
        <button className="mt-2 bg-indigo-600 text-white px-4 py-2 rounded-xl hover:bg-indigo-700 transition">
          Learn More
        </button>
      </div>
    </div>
  );
}
