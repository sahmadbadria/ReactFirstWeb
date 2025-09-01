import React from "react";
import { FEEDBACK_STATUS_STYLES } from "../Constants/Styles";
import { feedback_constants } from "../Constants";

export default function FeedBackCard() {
  return (
    <div>
      FeedBackCard
      <section className="p-6">
        <h2 className="text-xl font-bold mb-4">Feedback</h2>
        <div className="space-y-2">
          {feedback_constants.map((f) => (
            <div key={f.id} className="flex items-center gap-4">
              <span className="font-medium capitalize">{f.type}</span>
              <span className={FEEDBACK_STATUS_STYLES[f.status.toUpperCase()]}>
                {f.status}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
