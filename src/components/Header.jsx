function Header() {
  return (
    <header className="app-header">
      <div className="app-header-inner">
        <div className="brand">
          <span className="brand-mark" aria-hidden="true">
            <svg
              width="26"
              height="26"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.6" />
              <path d="M15.5 8.5L13 13L8.5 15.5L11 11L15.5 8.5Z" fill="currentColor" />
            </svg>
          </span>
          <h1 className="brand-name">CareerPilot AI</h1>
        </div>
        <p className="brand-tagline">
          Navigate your job search with confidence — track applications and
          prepare for interviews with AI-powered insight.
        </p>
      </div>
    </header>
  );
}

export default Header;