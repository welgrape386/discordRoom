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

export function LeftRooms({ selectedPanel, onSelectPanel, gameType, gameTriggered, enggdengiAtKamong }: LeftRoomsProps) {
  return (
    <div className="flex flex-col gap-2 p-2" style={{ width: 220, background: '#0a0a14', borderRight: '1px solid #1e1e2e' }}>
      {/* Dev Room */}
      <RoomCard
        id="dev"
        title="민선 개발방"
        icon={<Monitor size={16} />}
        selected={selectedPanel === 'dev'}
        onClick={() => onSelectPanel('dev')}
        color="#a855f7"
      >
        <div className="flex items-center justify-center h-full" style={{ background: 'linear-gradient(135deg, #1a0a2e 0%, #0f0520 100%)' }}>
          <div className="text-[8px] opacity-60" style={{ fontFamily: 'monospace', color: '#a855f7' }}>{'</> CODE'}</div>
        </div>
      </RoomCard>

      {/* Game Room */}
      <RoomCard
        id="game"
        title="게임룸"
        icon={<Gamepad2 size={16} />}
        selected={selectedPanel === 'game'}
        onClick={() => onSelectPanel('game')}
        color="#38bdf8"
        badge={gameTriggered ? '🎮 LIVE' : undefined}
      >
        <div className="flex items-center justify-center h-full" style={{ background: 'linear-gradient(135deg, #0a1628 0%, #050a14 100%)' }}>
          <div className="text-[8px] opacity-60" style={{ fontFamily: 'monospace', color: '#38bdf8' }}>
            {gameType === 'pubg' ? 'PUBG' : gameType === 'valorant' ? 'VAL' : '5 PCs'}
          </div>
        </div>
      </RoomCard>

      {/* Kamong House */}
      <RoomCard
        id="kamong"
        title="카몽집"
        icon={<Home size={16} />}
        selected={selectedPanel === 'kamong'}
        onClick={() => onSelectPanel('kamong')}
        color="#94a3b8"
        badge={enggdengiAtKamong ? '👤' : undefined}
      >
        <div className="flex items-center justify-center h-full" style={{ background: 'linear-gradient(135deg, #1a1a22 0%, #0d0d12 100%)' }}>
          <div className="text-[8px] opacity-60" style={{ fontFamily: 'monospace', color: '#94a3b8' }}>{'🏠 HOME'}</div>
        </div>
      </RoomCard>
    </div>
  );
}

interface RoomCardProps {
  id: PanelId;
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
      className="relative flex flex-col rounded overflow-hidden"
      style={{
        background: selected ? '#1a1a2e' : '#0f0f1a',
        border: `1px solid ${selected ? color : '#1e1e2e'}`,
        boxShadow: selected ? `0 0 12px ${color}40` : 'none',
        transition: 'all 0.2s',
      }}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      {/* Header */}
      <div className="flex items-center gap-2 px-2 py-1.5" style={{ background: '#14141f', borderBottom: '1px solid #1e1e2e' }}>
        <div style={{ color }}>{icon}</div>
        <div className="text-[9px] flex-1 text-left" style={{ color: selected ? color : '#888' }}>{title}</div>
        {badge && <div className="text-[7px] px-1.5 py-0.5 rounded" style={{ background: `${color}20`, color }}>{badge}</div>}
      </div>

      {/* Preview */}
      <div className="h-16">{children}</div>
    </motion.button>
  );
}
