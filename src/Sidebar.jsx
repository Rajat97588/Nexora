function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand">
        <span className="brand-logo">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 6c-2-1.5-5-2-9-1v13c4-1 7-.5 9 1 2-1.5 5-2 9-1V5c-4-1-7-.5-9 1zm0 0v13" />
          </svg>
        </span>
        <div>
          <p className="brand-name">NEXORA</p>
          <p className="brand-tag">PDF Book Segmentation Platform</p>
        </div>
      </div>

      <nav>
        <a className="nav-item" href="/" aria-current="page">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6" />
          </svg>
          Book Processing
        </a>
      </nav>
    </aside>
  )
}

export default Sidebar