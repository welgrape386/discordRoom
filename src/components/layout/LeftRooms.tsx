import { Monitor, Gamepad2, Home } from 'lucide-react';
import { motion } from 'motion/react';
import type { PanelId, GameType } from '../../App';

interface LeftRoomsProps {
  selectedPanel: PanelId;
  onSelectPanel: (panel: PanelId) => void;
  gameType: GameType;
  gameTriggered: boolean;
  enggdengiAtKamong: boolean;
}

export function LeftRooms({
  selectedPanel,
  onSelectPanel,
  gameType,
  gameTriggered,
  enggdengiAtKamong,
}: LeftRoomsProps) {
  return (
    <div
      className="flex flex-col gap-4 shrink-0"
      style={{
        width: 260,
        height: '100%',
        background: '#070711',
        borderRight: '2px solid #1e1b4b',
        padding: 16,
        boxSizing: 'border-box',
        fontFamily: "'MaruMinya', monospace",
        overflowY: 'auto',
      }}
    >
      <RoomCard
        title="민선 개발방"
        icon={<Monitor size={22} />}
        selected={selectedPanel === 'dev'}
        onClick={() => onSelectPanel('dev')}
        color="#a855f7"
      >
        {'</> CODE'}
      </RoomCard>

      <RoomCard
        title="게임룸"
        icon={<Gamepad2 size={22} />}
        selected={selectedPanel === 'game'}
        onClick={() => onSelectPanel('game')}
        color="#38bdf8"
        badge={gameTriggered ? '🎮 LIVE' : undefined}
      >
        {gameType === 'pubg' ? 'PUBG' : gameType === 'valorant' ? 'VALORANT' : '5 PCs'}
      </RoomCard>

      <RoomCard
        title="카몽집"
        icon={<Home size={22} />}
        selected={selectedPanel === 'kamong'}
        onClick={() => onSelectPanel('kamong')}
        color="#94a3b8"
        badge={enggdengiAtKamong ? '👤 방문중' : undefined}
      >
        🏠 HOME
      </RoomCard>
    </div>
  );
}

interface RoomCardProps {
  title: string;
  icon: React.ReactNode;
  selected: boolean;
  onClick: () => void;
  color: string;
  badge?: string;
  children: React.ReactNode;
}

function RoomCard({ title, icon, selected, onClick, color, badge, children }: RoomCardProps) {
  return (
    <motion.button
      onClick={onClick}
      className="relative flex flex-col overflow-hidden"
      style={{
        width: '100%',
        height: 150,
        background: selected ? '#111127' : '#0d0d18',
        border: `2px solid ${selected ? color : '#1e1e2e'}`,
        boxShadow: selected ? `0 0 18px ${color}55` : 'none',
        cursor: 'pointer',
        padding: 0,
        textAlign: 'left',
        color: '#fff',
        fontFamily: "'MaruMinya', monospace",
      }}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      <div
        className="flex items-center gap-3"
        style={{
          height: 46,
          padding: '0 12px',
          background: selected ? `${color}18` : '#14141f',
          borderBottom: `1px solid ${selected ? `${color}55` : '#1e1e2e'}`,
          boxSizing: 'border-box',
        }}
      >
        <div style={{ color, display: 'flex', alignItems: 'center' }}>{icon}</div>

        <div
          style={{
            fontSize: 17,
            flex: 1,
            color: selected ? color : '#cbd5e1',
            whiteSpace: 'nowrap',
          }}
        >
          {title}
        </div>

        {badge && (
          <div
            style={{
              fontSize: 12,
              padding: '3px 7px',
              background: `${color}20`,
              border: `1px solid ${color}66`,
              color,
              whiteSpace: 'nowrap',
            }}
          >
            {badge}
          </div>
        )}
      </div>

      <div
        className="flex items-center justify-center"
        style={{
          flex: 1,
          fontSize: 18,
          color,
          opacity: 0.75,
          background: selected
            ? `linear-gradient(135deg, ${color}18 0%, #05050c 100%)`
            : 'linear-gradient(135deg, #10101f 0%, #05050c 100%)',
        }}
      >
        {children}
      </div>
    </motion.button>
  );
}