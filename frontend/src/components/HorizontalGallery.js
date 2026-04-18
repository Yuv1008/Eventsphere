import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

export default function HorizontalGallery() {
  const targetRef = useRef(null)
  
  // Track scroll progress within this specific section
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end end"]
  })

  // Move the gallery horizontally based on vertical scroll
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-66.66%"]) // Since we have 3 screens width

  const images = [
    {
      src: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&q=80&w=1200",
      title: "Atmospheric Spaces",
      subtitle: "Unforgettable Venues"
    },
    {
      src: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&q=80&w=1200",
      title: "Global Reach",
      subtitle: "Boundless Networking"
    },
    {
      src: "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&q=80&w=1200",
      title: "Immersive Design",
      subtitle: "State-of-the-Art Stages"
    }
  ]

  return (
    <section ref={targetRef} className="horizontal-scroll-section">
      <div className="sticky-wrapper">
        <motion.div style={{ x }} className="gallery-track">
          {images.map((img, index) => (
            <div key={index} className="gallery-slide">
              <div className="img-container">
                <img src={img.src} alt={img.title} />
                <div className="img-overlay">
                  <h3>{img.title}</h3>
                  <p>{img.subtitle}</p>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      <style jsx>{`
        .horizontal-scroll-section {
          /* We make the section very tall so giving it a scrolling space */
          height: 300vh;
          background: var(--bg-light);
          position: relative;
        }
        .sticky-wrapper {
          position: sticky;
          top: 0;
          height: 100vh;
          overflow: hidden;
          display: flex;
          align-items: center;
        }
        .gallery-track {
          display: flex;
          width: 300%; /* 100% for each slide */
          height: 100%;
        }
        .gallery-slide {
          width: 33.333%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 4rem;
        }
        .img-container {
          position: relative;
          width: 100%;
          height: 80%;
          border-radius: 30px;
          overflow: hidden;
          box-shadow: 0 30px 60px rgba(0, 0, 0, 0.2);
        }
        .img-container img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.6s var(--transition-smooth);
        }
        .img-container:hover img {
          transform: scale(1.05);
        }
        .img-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(0, 0, 0, 0.8) 0%, transparent 60%);
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          padding: 4rem;
          color: white;
        }
        .img-overlay h3 {
          font-size: 3.5rem;
          margin-bottom: 0.5rem;
          font-family: var(--font-heading);
          font-weight: 700;
          letter-spacing: -0.02em;
        }
        .img-overlay p {
          font-size: 1.2rem;
          color: var(--accent-blue);
          text-transform: uppercase;
          letter-spacing: 0.2em;
          font-weight: 600;
        }
        
        @media (max-width: 768px) {
          .gallery-slide { padding: 2rem; }
          .img-overlay h3 { font-size: 2rem; }
          .img-overlay { padding: 2rem; }
        }
      `}</style>
    </section>
  )
}
