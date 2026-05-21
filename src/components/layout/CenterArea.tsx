import { CharSprite } from '../shared/PixelChar';
import type { Character } from '../../App';

interface CenterAreaProps {
  chars: Character[];
  playerCharId: string | null;
}

export function CenterArea({ chars, playerCharId }: CenterAreaProps) {
  return (
    <div className="flex-1 relative overflow-hidden" style={{ background: 'linear-gradient(180deg, #0a0a14 0%, #050509 100%)', minWidth: 0 }}>
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />

      {/* Characters */}
      {chars.map(char => (
        <CharSprite
          key={char.id}
          char={char}
          isPlayer={char.id === playerCharId}
        />
      ))}

      {/* Ambient lights */}
      <div className="absolute top-0 left-1/4 w-64 h-64 rounded-full opacity-10 blur-3xl" style={{ background: '#a855f7' }} />
      <div className="absolute bottom-0 right-1/4 w-64 h-64 rounded-full opacity-10 blur-3xl" style={{ background: '#38bdf8' }} />
    </div>
  );
}