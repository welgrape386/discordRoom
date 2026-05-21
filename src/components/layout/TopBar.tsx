import { Character } from '../App';

interface Props {
  chars: Character[];
  displayTime: Date;
}

const STATE_ICONS: Record<string, string> = {
  sitting: '💻', lying: '😴', walking: '🚶', idle: '💬',
};

export function TopBar({ chars, displayTime }: Props) {
  const h = displayTime.getHours();
  const m = displayTime.getMinutes().toString().padStart(2, '0');
  const s = displayTime.getSeconds().toString().padStart(2, '0');
  const ampm = h >= 12 ? 'PM' : 'AM';
  const h12 = h % 12 === 0 ? 12 : h % 12;

  return (
    <div className="flex items-center gap-4 px-4 shrink-0" style={{ height: 42, background: '#060610', borderBottom: '1px solid #14143a' }}>
      {/* Logo */}
      <div className="flex items-center gap-2 shrink-0">
        <div className="w-2 h-2 rounded-full" style={{ background: '#7c3aed', boxShadow: '0 0 8px #7c3aed, 0 0 16px #7c3aed44' }} />
        <span style={{ fontSize: 6, color: '#6d28d9', letterSpacing: 3 }}>DISCORD ROOM</span>
      </div>

      <div className="w-px h-4 shrink-0" style={{ background: '#1e1e3a' }} />

      {/* Clock */}
      <div className="flex items-center gap-1.5 shrink-0">
        <span style={{ color: '#38bdf8', letterSpacing: 1, textShadow: '0 0 8px #38bdf880', fontFamily: '"VT323", monospace', fontSize: 18 }}>
          {h12.toString().padStart(2,'0')}:{m}:{s} {ampm}
        </span>
      </div>

      {/* Voice status */}
      <div className="flex items-center gap-1.5 shrink-0 px-2 py-0.5 rounded" style={{ background: '#0a1a0f', border: '1px solid #14401f' }}>
        <div className="w-1.5 h-1.5 rounded-full" style={{ background: '#22c55e', boxShadow: '0 0 5px #22c55e' }} />
        <span style={{ fontSize: 6, color: '#22c55e' }}>🎙️ 통화 중</span>
      </div>

      {/* Rain / weather */}
      <div className="flex items-center gap-1 shrink-0">
        <span style={{ fontSize: 10 }}>🌧️</span>
        <span style={{ fontSize: 5, color: '#334155' }}>자정 빗소리</span>
      </div>

      <div className="w-px h-4 shrink-0" style={{ background: '#1e1e3a' }} />

      {/* Characters */}
      <div className="flex items-center gap-3 overflow-hidden flex-1">
        {chars.map(char => (
          <div key={char.id} className="flex items-center gap-1 shrink-0">
            <div className="w-1.5 h-1.5 rounded-sm" style={{ background: char.primaryColor, boxShadow: `0 0 4px ${char.primaryColor}` }} />
            <span style={{ fontSize: 5, color: char.primaryColor }}>{char.name}</span>
            <span style={{ fontSize: 7 }}>{STATE_ICONS[char.state] ?? '💬'}</span>
          </div>
        ))}
      </div>

      {/* Mood */}
      <div className="shrink-0 flex items-center gap-0.5">
        {['🟣','🔵','🟢','🟡','🟠'].map((d, i) => (
          <span key={i} style={{ fontSize: 7, opacity: 0.6 + i * 0.08 }}>{d}</span>
        ))}
      </div>
    </div>
  );
}