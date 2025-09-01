import React from "react";
import { FEATURE_STYLES } from "../Constants/Styles";
import { feature_constants } from "../Constants";

export default function Features() {
  return (
    <section className="p-6">
      <h2 className="text-xl font-bold mb-4">Features</h2>
      <div className="flex flex-wrap gap-2">
        {feature_constants.map((feature) => (
          <span key={feature.id} className={FEATURE_STYLES}>
            {feature.label}
          </span>
        ))}
      </div>
    </section>
  );
}
