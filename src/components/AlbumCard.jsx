function AlbumCard(props) {
  const { image, title, subtitle, badge, small } = props

  return (
    <div className="album-card">
      <div className="ratio ratio-1x1 mb-2">
        <img
          src={image}
          alt={title}
          className="img-fluid"
          style={{ objectFit: "cover" }}
        />
      </div>
      {badge && (
        <div className="text-uppercase text-secondary small mb-1">{badge}</div>
      )}
      <div className={small ? "small fw-semibold" : "fw-semibold"}>{title}</div>
      {subtitle && (
        <div className="text-secondary small text-truncate">{subtitle}</div>
      )}
    </div>
  )
}

export default AlbumCard
