import { typewriterPhrases } from '../data/portfolio';
import { useHeroParticles } from '../hooks/useHeroParticles';
import { useTypewriter } from '../hooks/useTypewriter';

export function Hero() {
  const canvasRef = useHeroParticles();
  const typedText = useTypewriter({ phrases: typewriterPhrases });

  return (
    <section id="hero" className="hero">
      <canvas ref={canvasRef} className="hero-canvas" />
      <div className="hero-noise" />
      <div className="hero-content">
        <div className="hero-chip">
          <span>✦</span>
          Fullstack Software Developer
        </div>
        <h1 className="hero-name">
          <span className="hero-line">
            <span className="glitch-wrap">
              <span className="word">Matteo</span>
              <span className="glitch-layer" aria-hidden="true">
                Matteo
              </span>
            </span>
          </span>
          <span className="hero-line">
            <span className="word-accent">Bagnato.</span>
          </span>
        </h1>
        <div className="hero-typewriter">
          <span>{typedText}</span>
          <span className="tw-cursor" />
        </div>
        <div className="hero-cta">
          <a href="#projects" className="btn btn-primary">
            Vedi i progetti
          </a>
          <a href="#contact" className="btn btn-outline">
            Parliamo ↗
          </a>
        </div>
      </div>
      <div className="hero-scroll">
        <span>scroll</span>
        <div className="scroll-bar" />
      </div>
    </section>
  );
}
