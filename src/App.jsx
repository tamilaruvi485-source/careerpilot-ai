import { useState } from "react";
import Header from "./components/Header.jsx";
import NavTabs from "./components/NavTabs.jsx";
import ApplicationTrackerView from "./components/ApplicationTrackerView.jsx";
import AiAnalyzerView from "./components/AiAnalyzerView.jsx";
import Footer from "./components/Footer.jsx";

const TABS = {
  TRACKER: "tracker",
  AI: "ai",
};

function App() {
  const [activeTab, setActiveTab] = useState(TABS.TRACKER);

  return (
    <div className="app">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Header />

      <NavTabs activeTab={activeTab} onTabChange={setActiveTab} tabs={TABS} />

      <main className="app-main" id="main-content">
        {activeTab === TABS.TRACKER && <ApplicationTrackerView />}
        {activeTab === TABS.AI && <AiAnalyzerView />}
      </main>

      <Footer />
    </div>
  );
}

export default App;