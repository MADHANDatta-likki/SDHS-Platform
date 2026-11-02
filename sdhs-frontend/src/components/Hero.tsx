import { useEffect, useState } from 'react';
import api from '../services/api';

type HeroSlide = {
  image: string;
  label: string;
  title: string;
  text: string;
};

type SiteImage = {
  imageId: number;
  title?: string;
  description?: string;
  imageUrl: string;
};

const fallbackSlides: HeroSlide[] = [
  {
    image: '',
    label: 'Social Service',
    title: 'Serving Humanity with Compassion',
    text: 'Join SDHS volunteers in community service programs that support people in need.',
  },
  {
    image: '',
    label: 'Spiritual Service',
    title: 'Service is our Religion',
    text: 'Dedicated volunteers supporting spiritual events, seva programs, and community gatherings.',
  },
  {
    image: '',
    label: 'Charitable Service',
    title: 'Together We Can Help More',
    text: 'Supporting charitable activities with love, discipline, devotion, and dedication.',
  },
];

// Permanent homepage introduction, independent from API-managed carousel content.
const heroIntroduction = {
  label: 'Sri Datta Humane Services',
  title: 'Compassionate Service to Humanity',
  text: 'Join SDHS volunteers in community service programs that support people in need.',
};

function Hero() {
  const [heroSlides, setHeroSlides] = useState<HeroSlide[]>(fallbackSlides);

  useEffect(() => {
    loadHeroImages();
  }, []);

  const deriveHeroLabel = (image: SiteImage, index: number) => {
    const text = `${image.title || ''} ${image.description || ''}`.toLowerCase();

    if (text.includes('spiritual') || text.includes('puja') || text.includes('satsang')) {
      return 'Spiritual Service';
    }

    if (text.includes('charitable') || text.includes('charity') || text.includes('donation')) {
      return 'Charitable Service';
    }

    if (text.includes('medical') || text.includes('health')) {
      return 'Medical Service';
    }

    if (text.includes('social') || text.includes('community')) {
      return 'Social Service';
    }

    return fallbackSlides[index]?.label || 'SDHS Service';
  };

  const loadHeroImages = async () => {
    try {
      const response = await api.get('/images/placement/HOME_HERO');

      if (Array.isArray(response.data) && response.data.length > 0) {
        const slides = response.data.map((image: SiteImage, index: number) => ({
          image: image.imageUrl,
          label: deriveHeroLabel(image, index),
          title: image.title || 'Serving Humanity with Compassion',
          text:
            image.description ||
            'Join SDHS volunteers in community service programs that support people in need.',
        }));

        setHeroSlides(slides);
      }
    } catch (error) {
      console.error('Error loading hero images:', error);
      setHeroSlides(fallbackSlides);
    }
  };

  return (
    <section id="home" className="sdhs-hero-carousel">
      <div className="container">
        <div className="sdhs-hero-layout">
          <div className="sdhs-hero-copy">
            <span className="sdhs-hero-label">{heroIntroduction.label}</span>
            <h1>{heroIntroduction.title}</h1>
            <p>{heroIntroduction.text}</p>

            <div className="sdhs-hero-actions">
              <a href="/join-us" className="btn btn-primary">Join Us</a>
              <a href="#events" className="btn btn-light">Upcoming Events</a>
            </div>
          </div>

          <div className="sdhs-featured-activities">
            <div
              id="sdhsHeroCarousel"
              className="carousel slide carousel-fade"
              data-bs-ride="carousel"
              data-bs-interval="4500"
            >
              <div className="carousel-inner">
                {heroSlides.map((slide, index) => (
                  <article
                    className={`carousel-item ${index === 0 ? 'active' : ''}`}
                    key={`${slide.title}-${index}`}
                  >
                    <div className="sdhs-hero-image-shell">
                      {slide.image ? (
                        <img className="sdhs-hero-image" src={slide.image} alt={slide.title} />
                      ) : (
                        <div className="sdhs-hero-image-placeholder">
                          <span>SDHS Community Service</span>
                        </div>
                      )}

                      {heroSlides.length > 1 && (
                        <>
                          <button
                            className="carousel-control-prev"
                            type="button"
                            data-bs-target="#sdhsHeroCarousel"
                            data-bs-slide="prev"
                          >
                            <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                            <span className="visually-hidden">Previous activity</span>
                          </button>
                          <button
                            className="carousel-control-next"
                            type="button"
                            data-bs-target="#sdhsHeroCarousel"
                            data-bs-slide="next"
                          >
                            <span className="carousel-control-next-icon" aria-hidden="true"></span>
                            <span className="visually-hidden">Next activity</span>
                          </button>
                        </>
                      )}
                    </div>

                    <div className="sdhs-featured-caption">
                      <span>{slide.label}</span>
                      <h2>{slide.title}</h2>
                      <p>{slide.text}</p>
                    </div>
                  </article>
                ))}
              </div>

              {heroSlides.length > 1 && (
                <div className="carousel-indicators">
                  {heroSlides.map((_, index) => (
                    <button
                      key={index}
                      type="button"
                      data-bs-target="#sdhsHeroCarousel"
                      data-bs-slide-to={index}
                      className={index === 0 ? 'active' : ''}
                      aria-current={index === 0 ? 'true' : undefined}
                      aria-label={`Show featured activity ${index + 1}`}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
