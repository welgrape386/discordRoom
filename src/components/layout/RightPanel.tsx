import { Monitor, Gamepad2, Home } from 'lucide-react';
import { DevTerminal } from '../screens/DevTerminal';
import { GameScreen } from '../screens/GameScreen';
import type { PanelId, GameType } from '../../App';

interface RightPanelProps {
  selectedPanel: PanelId;
  gameType: GameType;
  gameTriggered: boolean;
}

export function RightPanel({ selectedPanel, gameType, gameTriggered }: RightPanelProps) {
  const getIcon = () => {
    if (selectedPanel === 'dev') return <Monitor size={14} />;
    if (selectedPanel === 'game') return <Gamepad2 size={14} />;
    return <Home size={14} />;
  };

  const getTitle = () => {
    if (selectedPanel === 'dev') return '민선 개발방';
    if (selectedPanel === 'game') return gameType === 'pubg' ? 'PUBG' : gameType === 'valorant' ? 'VALORANT' : '게임룸';
    return '카몽집';
  };

  const getColor = () => {
    if (selectedPanel === 'dev') return '#a855f7';
    if (selectedPanel === 'game') return '#38bdf8';
    return '#94a3b8';
  };

  return (
    <div className="flex flex-col" style={{ width: 380, background: '#0a0a14', borderLeft: '1px solid #1e1e2e' }}>
      {/* Header */}
      <div className="flex items-center gap-2 px-3 py-2" style={{ background: '#14141f', borderBottom: '1px solid #1e1e2e' }}>
        <div style={{ color: getColor() }}>{getIcon()}</div>
        <div className="text-[10px] font-bold flex-1" style={{ color: getColor() }}>{getTitle()}</div>
        <div className="w-2 h-2 rounded-full animate-pulse" style={{ background: getColor() }} />
      </div>

      {/* Content */}
      <div className="flex-1 relative overflow-hidden">
        {selectedPanel === 'dev' && <DevTerminal />}
        {selectedPanel === 'game' && <GameScreen gameType={gameType} gameTriggered={gameTriggered} />}
        {selectedPanel === 'kamong' && (
          <div className="size-full flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #1a1a22 0%, #0d0d12 100%)' }}>
            <div className="text-center">
              <div className="text-4xl mb-3">🏠</div>
              <div className="text-[9px] opacity-60" style={{ color: '#94a3b8' }}>카몽의 아지트</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
