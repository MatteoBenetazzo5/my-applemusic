import "../index.css"

function Settings({ onBack }) {
  return (
    <div className="settings-fullscreen min-vh-100 px-3 py-4">
      <div className="d-flex align-items-center mb-4">
        <i
          className="bi bi-chevron-left fs-4 me-2"
          style={{ cursor: "pointer" }}
          onClick={onBack}
        ></i>
        <h1 className="fw-bold m-0">Impostazioni</h1>
      </div>

      <div className="settings-card-simple">
        <div className="settings-icon">
          <i className="bi bi-gear-fill"></i>
        </div>
        <div className="settings-text">
          <h5 className="mb-1">Generali</h5>
          <p className="m-0">
            Scegli come visualizzare gli elenchi e altro ancora.
          </p>
        </div>
        <i className="bi bi-chevron-right text-secondary"></i>
      </div>

      <div className="settings-card-simple">
        <div className="settings-icon">
          <i className="bi bi-music-note-beamed"></i>
        </div>
        <div className="settings-text">
          <h5 className="mb-1">Riproduzione</h5>
          <p className="m-0">
            Gestisci dissolvenza, qualità audio e altro ancora.
          </p>
        </div>
        <i className="bi bi-chevron-right text-secondary"></i>
      </div>

      <div className="settings-card-simple">
        <div className="settings-icon">
          <i className="bi bi-shield-lock"></i>
        </div>
        <div className="settings-text">
          <h5 className="mb-1">Restrizioni</h5>
          <p className="m-0">Controlla privacy e contenuti consentiti.</p>
        </div>
        <i className="bi bi-chevron-right text-secondary"></i>
      </div>

      <div className="settings-card-simple">
        <div className="settings-icon">
          <i className="bi bi-folder2"></i>
        </div>
        <div className="settings-text">
          <h5 className="mb-1">File</h5>
          <p className="m-0">Organizza la cartella Media.</p>
        </div>
        <i className="bi bi-chevron-right text-secondary"></i>
      </div>

      <div className="settings-card-simple">
        <div className="settings-icon">
          <i className="bi bi-sliders"></i>
        </div>
        <div className="settings-text">
          <h5 className="mb-1">Avanzate</h5>
          <p className="m-0">Gestisci avvisi e Mini Player.</p>
        </div>
        <i className="bi bi-chevron-right text-secondary"></i>
      </div>

      <div className="text-secondary small mt-5">
        <p className="mb-1">Informazioni su questa app</p>
        <p className="m-0">Apple Music 1.6.0.112</p>
        <p className="m-0">Copyright © 2024 Apple Inc.</p>

        <div className="mt-3 d-flex flex-column gap-1">
          <span className="text-danger" style={{ cursor: "pointer" }}>
            Aiuto
          </span>
          <span className="text-danger" style={{ cursor: "pointer" }}>
            Apple Music e privacy
          </span>
          <span className="text-danger" style={{ cursor: "pointer" }}>
            iTunes Store e privacy
          </span>
          <span className="text-danger" style={{ cursor: "pointer" }}>
            Supporto Apple
          </span>
          <span className="text-danger" style={{ cursor: "pointer" }}>
            Note legali
          </span>
        </div>
      </div>
    </div>
  )
}

export default Settings
