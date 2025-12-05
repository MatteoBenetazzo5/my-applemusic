import { useRef } from "react"

function HeroCarousel({ items }) {
  const carouselRef = useRef(null)

  const scrollLeft = () => {
    carouselRef.current?.scrollBy({ left: -500, behavior: "smooth" })
  }

  const scrollRight = () => {
    carouselRef.current?.scrollBy({ left: 500, behavior: "smooth" })
  }

  return (
    <div className="position-relative mb-4">

      {/* Freccia sinistra */}
      <button
        onClick={scrollLeft}
        className="btn btn-dark position-absolute top-50 start-0 translate-middle-y d-none d-md-block"
        style={{ zIndex: 10 }}
      >
        <i className="bi bi-chevron-left fs-3"></i>
      </button>

      {/* Container scorrevole */}
      <div
        ref={carouselRef}
        className="d-flex overflow-x-scroll"
        style={{
          gap: "20px",
          paddingBottom: "10px",
          scrollbarWidth: "none", 
          msOverflowStyle: "none", 
        }}
      >
        {/* Nascondere la scrollbar */}
        <style>
          {`
            div::-webkit-scrollbar {
              display: none;
            }
          `}
        </style>

        {items.map((item, index) => (
          <div
            key={index}
            className="flex-shrink-0"
            style={{
              width: "100%",
              maxWidth: "700px", 
            }}
          >
            {/* CARD */}
            <div
              className="ratio ratio-16x9 mb-2"
              style={{
                backgroundColor: "#222",
                borderRadius: "12px",
                overflow: "hidden",
              }}
            >
              <img
                src={item.image}
                alt={item.title}
                className="img-fluid"
                style={{ objectFit: "cover" }}
              />
            </div>

            {/* Testi sotto */}
            {item.badge && (
              <div className="text-uppercase text-secondary small mb-1">
                {item.badge}
              </div>
            )}
            <div className="fw-semibold">{item.title}</div>
            <div className="text-secondary small">{item.subtitle}</div>
          </div>
        ))}
      </div>

      {/* Freccia destra (solo desktop) */}
      <button
        onClick={scrollRight}
        className="btn btn-dark position-absolute top-50 end-0 translate-middle-y d-none d-md-block"
        style={{ zIndex: 10 }}
      >
        <i className="bi bi-chevron-right fs-3"></i>
      </button>

    </div>
  )
}

export default HeroCarousel

