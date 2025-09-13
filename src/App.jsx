import React from "react";
import {
  NAVIGATION_STYLES,
  FEATURE_STYLES,
  FEEDBACK_STATUS_STYLES,
} from "./Style1";
import { Navbar, Features, FeedBackCard } from "./Components1";
// import PaymentMethodSection from "./Components1/PaymentMethodSection";
import HeroSection from "./Components1/HeroSection";
import StatsSection from "./Components1/StatusSection";
import BusinessSection from "./Components1/BusinessSection";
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
        <div className="bg-primary w-full overflow-hidden"></div>
        <HeroSection />
        {/* <PaymentMethodSection /> */}
        <StatsSection />
        <BusinessSection />
      </div>
    </div>
  );
}

export default App;
