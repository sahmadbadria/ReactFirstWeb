import React from "react";
import { navLinks, features, feedback } from "./Constants/index.js";

function Navbar() {
  return (
    <nav>
      <div className="flex flext item px-6 py-5 bg-gray-600 text--white">
        <ul className="flex flext item px-6 py-5 text-white gap-5">
          {navigation_constants.map((navigation) => (
            <li key={navigation.id}>
              <a href={`#${navigation.id}`}>{navigation.title}</a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

function Features() {
  return (
    <section>
      <div
        className="p-3 border-1 shadow-sm text-blue-700 bg-gray-200 col-2:md col-3 max-width "
        style={{ width: "400px" }}
      >
        {features.map((f) => (
          <div
            className=" flex  flex-item col-1 text-blue-800 font-bold"
            key={f.id}
            style={{}}
          >
            <span>{f.icon}</span>
            <h3>{f.title}</h3>
            <p>{f.content}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section>
      {feedback.map((f) => (
        <div key={f.id}>
          <img src={f.img} alt={f.name} width="50" />
          <blockquote>"{f.content}"</blockquote>
          <p>
            - {f.name}, {f.title}
          </p>
        </div>
      ))}
    </section>
  );
}

export default function App() {
  return (
    <div>
      <Navbar />
      <Features />
      <Testimonials />
    </div>
  );
}
