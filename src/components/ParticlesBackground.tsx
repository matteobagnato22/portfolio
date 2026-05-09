import { useHeroParticles } from '../hooks/useHeroParticles';

export function ParticlesBackground() {
  const canvasRef = useHeroParticles();
  return <canvas ref={canvasRef} className="particles-bg" aria-hidden="true" />;
}
