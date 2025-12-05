function Sidebar() {
  return (
    <aside className="sidebar p-3 text-light">
      {/* LOGO APPLE MUSIC */}
      <div className="d-flex align-items-center mb-4">
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="white"
          xmlns="http://www.w3.org/2000/svg"
          className="me-2"
        >
          <path d="M16.365 1.43c0 1.14-.42 2.04-1.26 2.82-.84.78-1.86 1.26-3.06 1.2-.06-1.08.36-1.98 1.2-2.76.84-.78 1.92-1.2 3.12-1.26zM20.445 17.39c-.3.72-.66 1.38-1.14 1.98-.54.72-1.02 1.26-1.44 1.62-.6.54-1.26.84-1.98.9-.48 0-1.08-.12-1.8-.42-.72-.3-1.38-.42-1.92-.42-.6 0-1.26.12-2.04.42-.78.3-1.38.48-1.8.48-.66-.06-1.32-.36-1.98-.9-.42-.36-.9-.9-1.44-1.62-.48-.6-.9-1.32-1.26-2.16-.42-1.02-.66-2.04-.66-3.06 0-1.14.24-2.16.72-3 .42-.84 1.02-1.56 1.8-2.1.78-.54 1.62-.84 2.52-.9.48 0 1.14.12 1.98.42.84.3 1.38.42 1.62.42.18 0 .78-.18 1.8-.54 1.02-.3 1.86-.42 2.52-.36 1.86.12 3.24.9 4.14 2.34-1.62.96-2.4 2.28-2.34 3.96.06 1.32.54 2.46 1.44 3.42.42.48.84.84 1.26 1.14-.12.3-.24.6-.36.9z" />
        </svg>

        <span className="fw-semibold fs-4">Music</span>
      </div>

      {/* SEARCH BAR */}
      <div className="sidebar-search mb-4 ">
        <i className="bi bi-search"></i>
        <input type="text" placeholder="Cerca" />
      </div>

      {/* MENU ITEMS */}
      <div className="sidebar-item">
        <i className="bi bi-house-door"></i>
        <span>Home</span>
      </div>

      <div className="sidebar-item active">
        <i className="bi bi-grid"></i>
        <span>Novità</span>
      </div>

      <div className="sidebar-item">
        <i className="bi bi-broadcast-pin"></i>
        <span>Radio</span>
      </div>
    </aside>
  )
}

export default Sidebar
