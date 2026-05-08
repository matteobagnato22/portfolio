import { heroText, typewriterPhrases } from '../data/texts';
import { useHeroParticles } from '../hooks/useHeroParticles';
import { useTypewriter } from '../hooks/useTypewriter';
import { HeroTerminal } from './HeroTerminal';

export function Hero() {
  const canvasRef = useHeroParticles();
  const typedText = useTypewriter({ phrases: typewriterPhrases });

  return (
    <section id="hero" className="hero">
      <canvas ref={canvasRef} className="hero-canvas" />
      <div className="hero-noise" />
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-content">
        <div className="hero-chip">
          <span className="hero-chip-led" aria-hidden="true" />
          {heroText.roleChip}
        </div>
        <h1 className="hero-name">
          <span className="hero-line">
            <span className="glitch-wrap">
              <span className="word">{heroText.firstName}</span>
              <span className="glitch-layer" aria-hidden="true">
                {heroText.firstName}
              </span>
            </span>
          </span>
          <span className="hero-line">
            <span className="word-accent">{heroText.lastName}</span>
          </span>
        </h1>
        <div className="hero-typewriter">
          <span className="tw-prefix" aria-hidden="true">$&nbsp;</span>
          <span>{typedText}</span>
          <span className="tw-cursor" />
        </div>
        <div className="hero-cta">
          <a href="#projects" className="btn btn-primary" data-cursor-label="run ↵">
            {heroText.ctaProjects}
          </a>
          <a href="#contact" className="btn btn-outline" data-cursor-label="echo ↗">
            {heroText.ctaContact}
          </a>
        </div>
      </div>
      <HeroTerminal />
      <div className="hero-scroll">
        <span>{heroText.scrollLabel}</span>
        <div className="scroll-bar" />
      </div>
    </section>
  );
}
