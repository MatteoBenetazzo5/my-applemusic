function TopNavbar({ onProfileClick }) {
  return (
    <>
      {/* NAVBAR MOBILE */}
      <header
        className="top-navbar-mobile d-flex d-md-none align-items-center justify-content-between px-3 py-3"
        style={{ backgroundColor: "#1a1a1c" }}
      >
        {/* Icona hamburger */}
        <i className="bi bi-list fs-2" style={{ color: "#ff3b57" }}></i>

        {/* Logo Apple Music */}
        <div className="d-flex align-items-center gap-1">
          <i className="bi bi-apple text-white fs-4"></i>
          <span className="fw-semibold" style={{ fontSize: "1.2rem" }}>
            Music
          </span>
        </div>

        {/* Testo accedi: apre impostazioni */}
        <span
          className="fw-semibold"
          style={{ color: "#ff3b57", cursor: "pointer" }}
          onClick={onProfileClick}
        >
          Accedi
        </span>
      </header>

      {/* NAVBAR DESKTOP */}
      <header
        className="top-navbar d-none d-md-flex align-items-center justify-content-between px-4 py-2"
        style={{ backgroundColor: "#18181a" }}
      >
        {/* SEZIONE SINISTRA */}
        <div className="d-flex align-items-center gap-4 text-secondary">
          <i className="bi bi-shuffle fs-5"></i>
          <i className="bi bi-skip-backward-fill fs-5"></i>
          <i className="bi bi-play-fill fs-5"></i>
          <i className="bi bi-skip-forward-fill fs-5"></i>
          <i className="bi bi-arrow-repeat fs-5"></i>
        </div>

        {/* CARD CENTRALE */}
        <div
          className="d-flex align-items-center justify-content-center"
          style={{
            backgroundColor: "#3a3a3c",
            width: "420px",
            height: "40px",
            borderRadius: "6px",
          }}
        >
          <i className="bi bi-apple text-white fs-4"></i>
        </div>

        {/* SEZIONE DESTRA */}
        <div className="d-flex align-items-center gap-4">
          {/* Slider volume */}
          <div className="d-flex align-items-center text-secondary">
            <i className="bi bi-volume-up me-2"></i>
            <input
              type="range"
              className="form-range"
              style={{ width: "120px" }}
            />
          </div>

          {/* Testo accedi */}
          <span
            className="fw-semibold"
            style={{ color: "#ff3b57", cursor: "pointer" }}
            onClick={onProfileClick}
          >
            Accedi
          </span>
        </div>
      </header>
    </>
  )
}

export default TopNavbar
