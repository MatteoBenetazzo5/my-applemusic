import { useState, useEffect } from "react"
import AlbumCard from "./AlbumCard"

function NewReleases() {
  const [tracks, setTracks] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [hasError, setHasError] = useState(false)

  useEffect(() => {
    const fetchNewReleases = async () => {
      try {
        setIsLoading(true)
        setHasError(false)

        const response = await fetch(
          "https://striveschool-api.herokuapp.com/api/deezer/search?q=thewekend"
        )

        if (!response.ok) {
          throw new Error("Errore nella risposta")
        }

        const data = await response.json()
        setTracks(data.data.slice(0, 9))
      } catch (error) {
        console.log("Errore nella fetch delle nuove uscite:", error)
        setHasError(true)
      } finally {
        setIsLoading(false)
      }
    }

    fetchNewReleases()
  }, [])

  return (
    <section className="mt-4 text-light">
      <div className="d-flex align-items-baseline justify-content-between mb-2">
        <h2 className="section-title h5 mb-0 text-light">Nuove uscite</h2>
        <span className="small text-secondary">
          {tracks.length > 0 && "Mostra tutto"}
        </span>
      </div>

      {isLoading && <p>Caricamento in corso...</p>}

      {hasError && (
        <p className="text-danger">
          Errore nel caricamento delle nuove uscite.
        </p>
      )}

      {!isLoading && !hasError && (
        <div className="row g-3">
          {tracks.map((track) => (
            <div key={track.id} className="col-4 col-md-2">
              <AlbumCard
                image={track.album.cover_medium}
                title={track.title}
                subtitle={track.artist.name}
                small
              />
            </div>
          ))}
        </div>
      )}
    </section>
  )
}

export default NewReleases
