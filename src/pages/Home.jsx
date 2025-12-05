// COMPONENTI
import { useState } from "react"
import TopNavbar from "../components/TopNavbar"
import Sidebar from "../components/Sidebar"
import Footer from "../components/Footer"
import NewReleases from "../components/NewReleases"
import SectionTitle from "../components/SectionTitle"
import AlbumCard from "../components/AlbumCard"
import StaticCard from "../components/StaticCard"
import HeroCarousel from "../components/HeroCarousel"
import MobilePlayer from "../components/MobilePlayer"
import Settings from "../pages/Settings"

// IMMAGINI HERO CAROUSEL E NUOVI EPISODI RADIO
import img1a from "../assets/images/1a.png"
import img1b from "../assets/images/1b.png"
import img1c from "../assets/images/1c.png"
import img2a from "../assets/images/2a.png"
import img2b from "../assets/images/2b.png"
import img2c from "../assets/images/2c.png"
import img2d from "../assets/images/2d.png"
import img2e from "../assets/images/2e.png"
import img2f from "../assets/images/2f.png"

function Home() {
  const [showSettings, setShowSettings] = useState(false)

  const handleProfileClick = () => {
    setShowSettings((prev) => !prev)
  }

  //  HERO-CAROUSEL: 3 CARD
  const heroItems = [
    {
      image: img1a,
    },
    {
      image: img1b,
    },
    {
      image: img1c,
    },
  ]

  //  PAGINA IMPOSTAZIONI
  if (showSettings) {
    return <Settings onBack={handleProfileClick} />
  }

  //  HOME PAGE PRINCIPALE
  return (
    <div className="app-bg min-vh-100 d-flex">
      <Sidebar />
      <div className="flex-grow-1 d-flex flex-column">
        <TopNavbar onProfileClick={handleProfileClick} />

        <main className="flex-grow-1 px-3 px-md-4">
          <h1 className="page-title mt-3 mb-4 text-light">Novità</h1>

          {/* HERO CAROUSEL */}
          <SectionTitle label="Nuova stazione radio" />
          <HeroCarousel items={heroItems} />

          {/* NUOVI EPISODI RADIO */}
          <SectionTitle title="Nuovi episodi radio" showArrow />

          <div className="row g-3 mb-4">
            <div className="col-4 col-md-2">
              <AlbumCard
                image={img2a}
                title="Prólogo con Abuelo"
                subtitle="Nuovo episodio"
                small
              />
            </div>

            <div className="col-4 col-md-2">
              <AlbumCard
                image={img2b}
                title="The Wanderer"
                subtitle="Nuovo episodio"
                small
              />
            </div>

            <div className="col-4 col-md-2">
              <AlbumCard
                image={img2c}
                title="Michael Bublé & Carly Pearce"
                subtitle="Apple Music"
                small
              />
            </div>

            <div className="col-4 col-md-2 d-none d-md-block">
              <AlbumCard
                image={img2d}
                title="Stephan Moccio"
                subtitle="The Zane Lowe Interview"
                small
              />
            </div>

            <div className="col-4 col-md-2 d-none d-md-block">
              <AlbumCard
                image={img2e}
                title="Apple Music Chart Show"
                subtitle="Julia Michaels"
                small
              />
            </div>

            <div className="col-4 col-md-2 d-none d-md-block">
              <AlbumCard
                image={img2f}
                title="Altro episodio"
                subtitle="Apple Music"
                small
              />
            </div>
          </div>

          {/* SEZIONE DINAMICA */}
          <NewReleases />

          {/* ALTRO DA ESPLORARE */}
          <SectionTitle title="Altro da esplorare" />

          <div className="row g-3 mb-5">
            <div className="col-12 col-md-6 col-lg-4">
              <StaticCard label="Esplora per genere" />
            </div>

            <div className="col-12 col-md-6 col-lg-4">
              <StaticCard label="Decenni" />
            </div>

            <div className="col-12 col-md-6 col-lg-4">
              <StaticCard label="Attività e stati d'animo" />
            </div>

            <div className="col-12 col-md-6 col-lg-4">
              <StaticCard label="Worldwide" />
            </div>

            <div className="col-12 col-md-6 col-lg-4">
              <StaticCard label="Classifiche" />
            </div>

            <div className="col-12 col-md-6 col-lg-4">
              <StaticCard label="Audio spaziale" />
            </div>

            <div className="col-12 col-md-6 col-lg-4">
              <StaticCard label="Video musicali" />
            </div>

            <div className="col-12 col-md-6 col-lg-4">
              <StaticCard label="Nuovi artisti" />
            </div>

            <div className="col-12 col-md-6 col-lg-4">
              <StaticCard label="Hit del passato" />
            </div>
          </div>
        </main>

        <Footer />

        {/* PLAYER MOBILE */}
        <MobilePlayer />
      </div>
    </div>
  )
}

export default Home
