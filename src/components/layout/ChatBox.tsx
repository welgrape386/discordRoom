import { useEffect, useRef, useState, KeyboardEvent } from 'react';
import { ChatMessage, Character } from '../App';

interface Props {
  messages: ChatMessage[];
  chars: Character[];
  playerCharId: string | null;
  onSendMessage: (text: string) => void;
}

export function ChatBox({ messages, chars, playerCharId, onSendMessage }: Props) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [inputValue, setInputValue] = useState('');

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const playerChar = chars.find(c => c.id === playerCharId);

  const fmtTime = (d: Date) => {
    const h = d.getHours().toString().padStart(2, '0');
    const m = d.getMinutes().toString().padStart(2, '0');
    return `${h}:${m}`;
  };

  const handleSend = () => {
    const trimmed = inputValue.trim();
    if (!trimmed || !playerCharId) return;
    onSendMessage(trimmed);
    setInputValue('');
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') handleSend();
  };

  return (
    <div
      className="flex flex-col shrink-0"
      style={{ width: 260, background: '#070712', borderLeft: '1px solid #14143a' }}
    >
      {/* Header */}
      <div
        className="flex items-center gap-2 px-3 py-2 shrink-0"
        style={{ borderBottom: '1px solid #14143a', background: '#090914' }}
      >
        <div className="flex items-center gap-1.5">
          <div className="w-2 h-2 rounded-full" style={{ background: '#22c55e', boxShadow: '0 0 5px #22c55e' }} />
          <span style={{ fontSize: 7, color: '#4ade80' }}># 친구들의-방</span>
        </div>
        <div className="flex-1" />
        <span style={{ fontSize: 6, color: '#1e293b' }}>{messages.length}개</span>
      </div>

      {/* Online list */}
      <div className="px-3 py-1.5 shrink-0 flex gap-2 items-center flex-wrap" style={{ borderBottom: '1px solid #0d0d2a' }}>
        <span style={{ fontSize: 5, color: '#1e3a5f' }}>온라인</span>
        {chars.map(c => (
          <div key={c.id} className="flex items-center gap-0.5" title={c.fullName}>
            <div className="w-1 h-1 rounded-full" style={{ background: c.primaryColor, boxShadow: `0 0 3px ${c.primaryColor}` }} />
            <span style={{ fontSize: 5, color: c.id === playerCharId ? '#fbbf24' : c.primaryColor }}>
              {c.name}{c.id === playerCharId ? ' ★' : ''}
            </span>
          </div>
        ))}
      </div>

      {/* Messages */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto py-2 space-y-0.5"
        style={{ scrollbarWidth: 'thin', scrollbarColor: '#1e1e3a transparent' }}
      >
        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full gap-2 px-4">
            <span style={{ fontSize: 16 }}>🌧️</span>
            <span style={{ fontSize: 6, color: '#1e293b', textAlign: 'center' }}>고요한 새벽...</span>
          </div>
        )}

        {messages.map(msg => (
          <div
            key={msg.id}
            className="flex items-start gap-2 px-2 py-0.5"
            style={{
              background: msg.isPlayer
                ? 'rgba(251,191,36,0.04)'
                : msg.isReaction
                ? 'rgba(255,255,255,0.01)'
                : 'transparent',
            }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.03)'; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = msg.isPlayer ? 'rgba(251,191,36,0.04)' : msg.isReaction ? 'rgba(255,255,255,0.01)' : 'transparent'; }}
          >
            {/* Avatar */}
            <div
              className="w-5 h-5 rounded-sm shrink-0 mt-0.5 flex items-center justify-center"
              style={{ background: `${msg.color}18`, border: `1px solid ${msg.isPlayer ? '#fbbf24' : msg.color}44` }}
            >
              <div
                className="w-2.5 h-2.5 rounded-full"
                style={{ background: msg.isPlayer ? '#fbbf24' : msg.color, boxShadow: `0 0 4px ${msg.isPlayer ? '#fbbf24' : msg.color}` }}
              />
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5">
                <span style={{ fontSize: 7, color: msg.isPlayer ? '#fbbf24' : msg.color, textShadow: msg.isPlayer ? '0 0 6px #fbbf2466' : 'none' }}>
                  {msg.charName}{msg.isPlayer ? ' ★' : ''}
                </span>
                <span style={{ fontSize: 6, color: '#1e293b' }}>{fmtTime(msg.time)}</span>
                {msg.isReaction && <span style={{ fontSize: 6, color: '#1e3a5f' }}>↩</span>}
              </div>
              <div style={{ color: msg.isPlayer ? '#fde68a' : '#94a3b8', wordBreak: 'break-word', lineHeight: 1.5, fontFamily: '"VT323", monospace', fontSize: 14 }}>
                {msg.text}
              </div>
            </div>
          </div>
        ))}

        {/* Typing dots */}
        <div className="px-2 py-1 flex items-center gap-1.5">
          <div className="flex gap-0.5">
            {[0, 1, 2].map(i => (
              <div key={i} className="w-1 h-1 rounded-full" style={{ background: '#334155', animation: `bounce 1s ${i * 0.2}s infinite` }} />
            ))}
          </div>
          <span style={{ fontSize: 6, color: '#1e293b' }}>누군가 입력 중...</span>
        </div>
      </div>

      {/* ── Player input ─────────────────────────────────────────────────── */}
      {playerChar ? (
        <div className="px-2 py-2 shrink-0" style={{ borderTop: '1px solid #14143a' }}>
          {/* Who am I */}
          <div className="flex items-center gap-1.5 mb-1.5 px-1">
            <div className="w-1.5 h-1.5 rounded-full" style={{ background: '#fbbf24', boxShadow: '0 0 4px #fbbf24' }} />
            <span style={{ fontSize: 5, color: '#fbbf24' }}>{playerChar.name}으로 입력 중</span>
            <span style={{ fontSize: 5, color: '#334155', marginLeft: 'auto' }}>Enter로 전송</span>
          </div>
          <div
            className="flex items-center gap-2 px-2 py-1.5 rounded"
            style={{ background: '#0f0f1e', border: `1px solid ${playerChar.primaryColor}55`, boxShadow: `0 0 8px ${playerChar.primaryColor}22` }}
          >
            <input
              value={inputValue}
              onChange={e => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="메시지 보내기..."
              maxLength={60}
              style={{
                flex: 1,
                background: 'transparent',
                border: 'none',
                outline: 'none',
                color: '#e2e8f0',
                fontFamily: '"VT323", monospace',
                fontSize: 13,
                lineHeight: 1.2,
              }}
            />
            <button
              onClick={handleSend}
              disabled={!inputValue.trim()}
              style={{
                background: inputValue.trim() ? playerChar.primaryColor : '#1e1e3a',
                border: 'none',
                color: '#fff',
                padding: '3px 8px',
                fontSize: 7,
                cursor: inputValue.trim() ? 'pointer' : 'default',
                fontFamily: '"Press Start 2P", monospace',
                opacity: inputValue.trim() ? 1 : 0.4,
                transition: 'all 0.15s',
              }}
            >
              →
            </button>
          </div>
          {/* Game hint */}
          <div className="mt-1 px-1">
            <span style={{ fontSize: 5, color: '#1e3a5f' }}>
              💡 "발로 ㄱ?" "배그 킬게요" 입력 시 게임룸 이동
            </span>
          </div>
        </div>
      ) : (
        /* Spectator mode (no character selected - shouldn't happen but just in case) */
        <div className="px-2 py-2 shrink-0" style={{ borderTop: '1px solid #14143a' }}>
          <div className="flex items-center gap-2 px-3 py-2 rounded" style={{ background: '#0f0f1e', border: '1px solid #1e1e3a' }}>
            <span style={{ fontSize: 7, color: '#1e293b', flex: 1 }}>#방에서 메시지 보내기</span>
          </div>
        </div>
      )}

      <style>{`
        @keyframes bounce {
          0%, 60%, 100% { transform: translateY(0); }
          30% { transform: translateY(-3px); }
        }
      `}</style>
    </div>
  );
}
