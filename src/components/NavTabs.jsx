function NavTabs({ activeTab, onTabChange, tabs }) {
  return (
    <nav className="nav-tabs" aria-label="Main sections">
      <div className="nav-tabs-inner">
        <button
          type="button"
          className={`nav-tab ${activeTab === tabs.TRACKER ? "active" : ""}`}
          onClick={() => onTabChange(tabs.TRACKER)}
          aria-current={activeTab === tabs.TRACKER ? "page" : undefined}
        >
          <span className="nav-tab-icon" aria-hidden="true">
            📋
          </span>
          Application Tracker
        </button>
        <button
          type="button"
          className={`nav-tab ${activeTab === tabs.AI ? "active" : ""}`}
          onClick={() => onTabChange(tabs.AI)}
          aria-current={activeTab === tabs.AI ? "page" : undefined}
        >
          <span className="nav-tab-icon" aria-hidden="true">
            ✨
          </span>
          AI Career Analyzer
        </button>
      </div>
    </nav>
  );
}

export default NavTabs;