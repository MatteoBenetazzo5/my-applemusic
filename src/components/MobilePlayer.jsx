function MobilePlayer() {
  return (
    <div className="mobile-player d-flex align-items-center justify-content-between px-3 py-2">
      <div
        style={{
          width: "42px",
          height: "42px",
          backgroundColor: "rgba(255,255,255,0.15)",
          borderRadius: "10px",
        }}
      >
        <i className="bi bi-music-note text-white d-flex justify-content-center align-items-center h-100 fs-4"></i>
      </div>

      {/* Controlli */}
      <div className="d-flex align-items-center gap-3">
        <i className="bi bi-play-fill text-white fs-2"></i>
        <i className="bi bi-skip-forward-fill text-white fs-2"></i>
      </div>
    </div>
  )
}

export default MobilePlayer
