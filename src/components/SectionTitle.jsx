function SectionTitle(props) {
  const { label, title, showArrow } = props

  return (
    <div className="d-flex align-items-baseline justify-content-between mb-2 mt-4 text-light">
      <div>
        {label && (
          <div className="text-uppercase text-secondary small text-light">{label}</div>
        )}
        {title && <h2 className="h5 mb-0">{title}</h2>}
      </div>
      {showArrow && <i className="bi bi-chevron-right"></i>}
    </div>
  )
}

export default SectionTitle
