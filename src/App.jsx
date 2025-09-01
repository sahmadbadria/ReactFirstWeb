import React from "react";
import {
  NAVIGATION_STYLES,
  FEATURE_STYLES,
  FEEDBACK_STATUS_STYLES,
} from "./Style1";
import { Navbar, Features, FeedBackCard } from "./Components1";

function App() {
  return (
    <div className="bg-primary w-full overflow-hidden">
      <div
        className={`${NAVIGATION_STYLES.ACTIVE} ${NAVIGATION_STYLES.INACTIVE}`}
      >
        <Navbar />
      </div>
      <div className="inline-block bg-indigo-600 text-white px-3 py-1 rounded-full text-xs mx-1">
        <Features />
      </div>
      <div className="bg-primary w-full overflow-hidden">
        <div
          className={`${FEEDBACK_STATUS_STYLES.NEW} ${FEEDBACK_STATUS_STYLES.IN_PROGRESS} ${FEEDBACK_STATUS_STYLES.RESOLVED}`}
        >
          <h2>This is your FeedBack Card</h2>
        </div>
        <FeedBackCard />
      </div>
    </div>
  );
}

export default App;
