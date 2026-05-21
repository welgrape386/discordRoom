import { useEffect, useState, ReactNode } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Character } from '../App';

interface Props {
  chars: Character[];
}

// ── Pixel character SVG ──────────────────────────────────────────────────────

function PixelChar({ char }: { char: Character }) {
  const isLying = char.state === 'lying';
  const isSitting = char.state === 'sitting';
  const bobY = char.walkStep < 4 ? 0 : -1;

  // Each character has unique features
  const features: Record<string, { hasBun?: boolean; hasGlasses?: boolean; hasHoodie?: boolean; hairLong?: boolean }> = {
    minseon: { hairLong: true, hasHoodie: true },
    yeomtoli: { hasBun: false, hasGlasses: false },
    kamong: { hasHoodie: true },
    kyunggeun: { hasGlasses: false },
    bulug: { hasBun: false },
  };
  const f = features[char.id] ?? {};

  const transform = isLying
    ? 'rotate(90deg)'
    : isSitting
    ? 'scaleY(0.85)'
    : `translateY(${bobY}px)`;

  return (
    <svg
      viewBox="0 0 16 26"
      width={isLying ? 38 : 26}
      height={isLying ? 26 : 38}
      style={{ imageRendering: 'pixelated', transform, display: 'block' }}
    >
      {/* Hair back */}
      {f.hairLong && <rect x="4" y="3" width="8" height="2" fill={char.hairColor} />}
      {f.hairLong && <rect x="12" y="2" width="2" height="7" fill={char.hairColor} />}

      {/* Head */}
      <rect x="4" y="1" width="8" height="8" fill={char.skinColor} />

      {/* Hair top */}
      <rect x="3" y="0" width="10" height="3" fill={char.hairColor} />
      <rect x="3" y="2" width="1" height="3" fill={char.hairColor} />
      {!f.hairLong && <rect x="12" y="1" width="1" height="2" fill={char.hairColor} />}

      {/* Eyes */}
      <rect x="6" y="4" width="1" height="2" fill="#0d0d1a" />
      <rect x="9" y="4" width="1" height="2" fill="#0d0d1a" />

      {/* Dark circles (intense personality) */}
      {char.personality === 'intense' && (
        <>
          <rect x="5" y="6" width="2" height="1" fill="#3b2060" />
          <rect x="9" y="6" width="2" height="1" fill="#3b2060" />
        </>
      )}

      {/* Sleepy eyes (lazy) */}
      {char.personality === 'lazy' && (
        <>
          <rect x="6" y="4" width="1" height="1" fill="#0d0d1a" />
          <rect x="9" y="4" width="1" height="1" fill="#0d0d1a" />
          <rect x="6" y="4" width="1" height="1" fill="#1f2937" />
          <rect x="9" y="4" width="1" height="1" fill="#1f2937" />
        </>
      )}

      {/* Mouth */}
      <rect
        x="7"
        y="7"
        width="2"
        height="1"
        fill={char.personality === 'intense' ? '#7c3a3a' : '#c0706a'}
      />

      {/* Body */}
      <rect x="3" y="9" width="10" height="8" fill={char.primaryColor} />

      {/* Hoodie pocket */}
      {f.hasHoodie && <rect x="6" y="14" width="4" height="2" fill={`${char.primaryColor}99`} />}

      {/* Arms */}
      <rect x="1" y="9" width="2" height="7" fill={char.primaryColor} />
      <rect x="13" y="9" width="2" height="7" fill={char.primaryColor} />

      {/* Hands */}
      <rect x="1" y="16" width="2" height="2" fill={char.skinColor} />
      <rect x="13" y="16" width="2" height="2" fill={char.skinColor} />

      {/* Sitting: no visible legs */}
      {!isSitting && (
        <>
          {/* Legs */}
          <rect
            x="4"
            y="17"
            width="3"
            height={char.state === 'walking' && char.walkStep < 4 ? 6 : 5}
            fill="#1e1b4b"
          />
          <rect
            x="9"
            y="17"
            width="3"
            height={char.state === 'walking' && char.walkStep >= 4 ? 6 : 5}
            fill="#1e1b4b"
          />
          {/* Feet */}
          <rect x="3" y="22" width="4" height="2" fill="#111827" />
          <rect x="9" y="22" width="4" height="2" fill="#111827" />
        </>
      )}

      {/* Sitting legs (stub) */}
      {isSitting && (
        <>
          <rect x="4" y="17" width="3" height="4" fill="#1e1b4b" />
          <rect x="9" y="17" width="3" height="4" fill="#1e1b4b" />
        </>
      )}
    </svg>
  );
}

// ── Speech bubble ────────────────────────────────────────────────────────────

function SpeechBubble({ text, color }: { text: string; color: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 6, scale: 0.8 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8, y: -4 }}
      transition={{ duration: 0.2 }}
      style={{
        position: 'absolute',
        bottom: '100%',
        left: '50%',
        transform: 'translateX(-50%)',
        marginBottom: 4,
        background: '#0d0d1e',
        border: `1px solid ${color}`,
        boxShadow: `0 0 8px ${color}55`,
        color: '#e2e8f0',
        padding: '3px 7px',
        maxWidth: 130,
        textAlign: 'center',
        whiteSpace: 'normal',
        zIndex: 200,
        pointerEvents: 'none',
      }}
    >
      <span style={{ fontSize: 11, fontFamily: '"VT323", monospace', lineHeight: 1.3 }}>
        {text}
      </span>
      {/* Tail */}
      <div
        style={{
          position: 'absolute',
          bottom: -5,
          left: '50%',
          transform: 'translateX(-50%)',
          width: 0,
          height: 0,
          borderLeft: '5px solid transparent',
          borderRight: '5px solid transparent',
          borderTop: `5px solid ${color}`,
        }}
      />
    </motion.div>
  );
}

// ── Character sprite wrapper ─────────────────────────────────────────────────

function CharSprite({ char }: { char: Character }) {
  const isLying = char.state === 'lying';

  return (
    <motion.div
      style={{
        position: 'absolute',
        left: `${char.x}%`,
        top: `${char.y}%`,
        transform: 'translate(-50%, -50%)',
        zIndex: Math.round(char.y * 10),
        cursor: 'default',
      }}
      transition={{ type: 'tween', duration: 0.08, ease: 'linear' }}
    >
      {/* Speech bubble */}
      <div style={{ position: 'relative' }}>
        <AnimatePresence>
          {char.speechBubble && (
            <SpeechBubble
              key={char.speechBubble + char.id}
              text={char.speechBubble}
              color={char.primaryColor}
            />
          )}
        </AnimatePresence>

        {/* Sprite */}
        <div
          style={{
            transform: char.facing === 'left' ? 'scaleX(-1)' : undefined,
            filter: `drop-shadow(0 2px 4px ${char.primaryColor}55)`,
          }}
        >
          <PixelChar char={char} />
        </div>
      </div>

      {/* Name tag */}
      <div
        style={{
          textAlign: 'center',
          marginTop: 1,
          fontSize: 7,
          color: char.primaryColor,
          textShadow: `0 0 6px ${char.primaryColor}`,
          fontFamily: '"Press Start 2P", monospace',
          letterSpacing: 0,
          lineHeight: 1,
          whiteSpace: 'nowrap',
        }}
      >
        {char.name}
      </div>
    </motion.div>
  );
}

// ── Room decoration components ────────────────────────────────────────────────

function MonitorGlow({ color, code }: { color: string; code?: ReactNode }) {
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        background: '#060612',
        border: `2px solid ${color}`,
        boxShadow: `0 0 12px ${color}99, inset 0 0 15px ${color}22`,
      }}
    >
      {code && (
        <div style={{ position: 'absolute', inset: 2, overflow: 'hidden' }}>{code}</div>
      )}
    </div>
  );
}

function RainDrop({ x, delay, duration }: { x: number; delay: number; duration: number }) {
  return (
    <motion.div
      style={{
        position: 'absolute',
        left: `${x}%`,
        width: 1,
        background: 'linear-gradient(180deg, transparent, #93c5fd, transparent)',
        opacity: 0.4,
      }}
      animate={{ top: ['5%', '95%'], opacity: [0, 0.5, 0] }}
      transition={{ duration, delay, repeat: Infinity, ease: 'linear' }}
    />
  );
}

// ── Main room ────────────────────────────────────────────────────────────────

export function GameRoom({ chars }: Props) {
  const [ledHue, setLedHue] = useState(0);
  const [monitorFlicker, setMonitorFlicker] = useState(false);

  // Subtle LED color drift
  useEffect(() => {
    const interval = setInterval(() => {
      setLedHue(h => (h + 0.4) % 360);
    }, 100);
    return () => clearInterval(interval);
  }, []);

  // Occasional monitor flicker for Minseon's desk
  useEffect(() => {
    const flicker = () => {
      setMonitorFlicker(true);
      setTimeout(() => setMonitorFlicker(false), 80);
      setTimeout(() => {
        setMonitorFlicker(true);
        setTimeout(() => setMonitorFlicker(false), 60);
      }, 150);
    };
    const interval = setInterval(flicker, 8000 + Math.random() * 12000);
    return () => clearInterval(interval);
  }, []);

  const ledTop = `hsl(${ledHue}, 80%, 55%)`;
  const ledBot = `hsl(${(ledHue + 120) % 360}, 80%, 55%)`;
  const ledLeft = `hsl(${(ledHue + 240) % 360}, 80%, 55%)`;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        background: '#08081a',
        overflow: 'hidden',
        imageRendering: 'pixelated',
      }}
    >
      {/* ── Floor tile ── */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `
            repeating-linear-gradient(0deg, transparent, transparent 31px, rgba(255,255,255,0.018) 31px, rgba(255,255,255,0.018) 32px),
            repeating-linear-gradient(90deg, transparent, transparent 31px, rgba(255,255,255,0.018) 31px, rgba(255,255,255,0.018) 32px)
          `,
          backgroundColor: '#090915',
        }}
      />

      {/* ── LED strips along walls ── */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 2,
          background: ledTop,
          boxShadow: `0 0 18px 6px ${ledTop}88`,
          opacity: 0.8,
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: 2,
          background: ledBot,
          boxShadow: `0 0 18px 6px ${ledBot}88`,
          opacity: 0.7,
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          bottom: 0,
          width: 2,
          background: ledLeft,
          boxShadow: `0 0 18px 6px ${ledLeft}88`,
          opacity: 0.6,
        }}
      />

      {/* ── Window (top center) ── */}
      <div
        style={{
          position: 'absolute',
          left: '38%',
          top: '1%',
          width: '13%',
          height: '12%',
          background: 'linear-gradient(180deg, #07090f 0%, #0a1228 60%, #060a18 100%)',
          border: '2px solid #1e293b',
          boxShadow: 'inset 0 0 20px rgba(59,130,246,0.15)',
        }}
      >
        {/* Window frame cross */}
        <div style={{ position: 'absolute', left: '50%', top: 0, bottom: 0, width: 1, background: '#1e293b' }} />
        <div style={{ position: 'absolute', top: '40%', left: 0, right: 0, height: 1, background: '#1e293b' }} />

        {/* Rain drops inside window */}
        {[12, 28, 42, 58, 72, 85].map((x, i) => (
          <RainDrop key={i} x={x} delay={i * 0.3} duration={1.2 + i * 0.1} />
        ))}

        {/* City light glow */}
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: '35%',
            background: 'linear-gradient(180deg, transparent, rgba(99,102,241,0.12))',
          }}
        />
        <div style={{ position: 'absolute', bottom: 2, left: 0, right: 0, textAlign: 'center', fontSize: 8 }}>
          🌃
        </div>
      </div>
      {/* Window label */}
      <div
        style={{
          position: 'absolute',
          left: '38%',
          top: '1%',
          width: '13%',
          height: 10,
          background: '#0f172a',
          borderBottom: '1px solid #1e293b',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <span style={{ fontSize: 4, color: '#334155', fontFamily: 'monospace' }}>자정 창문</span>
      </div>

      {/* ── Minseon's desk (top-left) ── */}
      <div
        style={{
          position: 'absolute',
          left: '3%',
          top: '5%',
          width: '22%',
          height: '18%',
          background: '#120924',
          border: '2px solid #2d1b4e',
          boxShadow: '0 4px 20px rgba(0,0,0,0.7)',
        }}
      >
        {/* Desk surface gradient */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(180deg, #1a0d35 0%, #120924 100%)',
          }}
        />

        {/* Monitor */}
        <div
          style={{
            position: 'absolute',
            left: '28%',
            top: '6%',
            width: '38%',
            height: '72%',
          }}
        >
          <MonitorGlow
            color={monitorFlicker ? '#1e0a3a' : '#7c3aed'}
            code={
              !monitorFlicker && (
                <div style={{ fontFamily: 'monospace', fontSize: 3, padding: 2, lineHeight: 1.5 }}>
                  <div style={{ color: '#a78bfa' }}>{'const deploy = async () => {'}</div>
                  <div style={{ color: '#34d399', paddingLeft: 4 }}>{'await build(config)'}</div>
                  <div style={{ color: '#f87171', paddingLeft: 4 }}>{'// ERROR: 왜 안돼??'}</div>
                  <div style={{ color: '#fbbf24', paddingLeft: 4 }}>{'if (!ok) throw new'}</div>
                  <div style={{ color: '#fbbf24', paddingLeft: 8 }}>{'Error("ㅡㅡ")'}</div>
                  <div style={{ color: '#a78bfa' }}>{'}'}</div>
                  <div style={{ color: '#94a3b8', marginTop: 2 }}>{'> npm run deploy'}</div>
                  <div style={{ color: '#f87171' }}>{'ERR! Exit code 1'}</div>
                </div>
              )
            }
          />
          {/* Monitor glow on floor */}
          <div
            style={{
              position: 'absolute',
              bottom: -8,
              left: -8,
              right: -8,
              height: 12,
              background: '#7c3aed',
              filter: 'blur(8px)',
              opacity: monitorFlicker ? 0.1 : 0.35,
            }}
          />
        </div>

        {/* Second monitor (smaller) */}
        <div
          style={{
            position: 'absolute',
            left: '69%',
            top: '10%',
            width: '22%',
            height: '55%',
          }}
        >
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: '#0a0a1e',
              border: '1px solid #4c1d95',
              boxShadow: '0 0 6px #7c3aed66',
            }}
          >
            <div style={{ fontSize: 8, textAlign: 'center', paddingTop: '20%' }}>📊</div>
          </div>
        </div>

        {/* Keyboard */}
        <div
          style={{
            position: 'absolute',
            left: '18%',
            bottom: '6%',
            width: '45%',
            height: '15%',
            background: '#1e1040',
            border: '1px solid #3b1f5e',
          }}
        >
          {/* Key rows */}
          {[0, 1, 2].map(row => (
            <div
              key={row}
              style={{ display: 'flex', gap: 1, padding: '1px 2px', marginTop: row === 0 ? 1 : 0 }}
            >
              {Array.from({ length: 8 }).map((_, i) => (
                <div
                  key={i}
                  style={{
                    flex: 1,
                    height: 1,
                    background: '#4c1d95',
                    opacity: 0.6,
                  }}
                />
              ))}
            </div>
          ))}
        </div>

        {/* Snacks & mess */}
        <div style={{ position: 'absolute', left: '75%', top: '8%', fontSize: 9 }}>🥤</div>
        <div style={{ position: 'absolute', left: '5%', bottom: '10%', fontSize: 7 }}>📝</div>
        <div style={{ position: 'absolute', left: '12%', bottom: '30%', fontSize: 6, color: '#334155', fontFamily: 'monospace', transform: 'rotate(-20deg)' }}>
          ~~~
        </div>

        {/* Desk label */}
        <div
          style={{
            position: 'absolute',
            top: -10,
            left: 0,
            fontSize: 5,
            color: '#4c1d95',
            fontFamily: 'monospace',
          }}
        >
          민선's DESK
        </div>
      </div>

      {/* ── Second desk (top-right) ── */}
      <div
        style={{
          position: 'absolute',
          left: '72%',
          top: '5%',
          width: '20%',
          height: '17%',
          background: '#0d1b2a',
          border: '2px solid #1e3a5f',
          boxShadow: '0 4px 20px rgba(0,0,0,0.6)',
        }}
      >
        {/* Monitor */}
        <div
          style={{
            position: 'absolute',
            left: '22%',
            top: '6%',
            width: '55%',
            height: '70%',
          }}
        >
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: '#050e1a',
              border: '2px solid #1d4ed8',
              boxShadow: '0 0 14px #2563eb88',
            }}
          >
            <div style={{ fontSize: 3, padding: 2, fontFamily: 'monospace' }}>
              <div style={{ color: '#38bdf8' }}>발로란트 로비</div>
              <div style={{ color: '#4ade80', marginTop: 1 }}>팀원 대기 중...</div>
              <div style={{ display: 'flex', gap: 2, marginTop: 2 }}>
                {['●', '●', '○', '○', '○'].map((s, i) => (
                  <span key={i} style={{ color: i < 2 ? '#4ade80' : '#374151', fontSize: 5 }}>
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Keyboard */}
        <div
          style={{
            position: 'absolute',
            left: '12%',
            bottom: '8%',
            width: '75%',
            height: '14%',
            background: '#1e3a5f',
            border: '1px solid #2563eb',
          }}
        />

        {/* Headphone on desk */}
        <div style={{ position: 'absolute', right: '5%', bottom: '20%', fontSize: 10 }}>🎧</div>

        <div
          style={{
            position: 'absolute',
            top: -10,
            left: 0,
            fontSize: 5,
            color: '#1e3a5f',
            fontFamily: 'monospace',
          }}
        >
          염톨이's DESK
        </div>
      </div>

      {/* ── Bed (right side) ── */}
      <div
        style={{
          position: 'absolute',
          left: '66%',
          top: '52%',
          width: '30%',
          height: '38%',
          background: '#0f0720',
          border: '2px solid #1e0d38',
        }}
      >
        {/* Mattress */}
        <div
          style={{
            position: 'absolute',
            inset: '4px 4px 4px 4px',
            background: '#160b30',
          }}
        />
        {/* Blanket */}
        <div
          style={{
            position: 'absolute',
            left: '4%',
            top: '35%',
            width: '82%',
            height: '60%',
            background: '#1a1040',
            backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 8px, rgba(139,92,246,0.04) 8px, rgba(139,92,246,0.04) 9px)',
            border: '1px solid #2d1b4e',
          }}
        />
        {/* Pillow */}
        <div
          style={{
            position: 'absolute',
            right: '6%',
            top: '8%',
            width: '25%',
            height: '30%',
            background: '#2d1b4e',
            border: '1px solid #4c1d95',
            borderRadius: 2,
          }}
        />
        {/* Snacks on bed */}
        <div style={{ position: 'absolute', left: '5%', top: '10%', fontSize: 8 }}>🍜</div>
        <div style={{ position: 'absolute', left: '12%', top: '30%', fontSize: 6 }}>📱</div>

        <div
          style={{
            position: 'absolute',
            top: -10,
            left: 0,
            fontSize: 5,
            color: '#2d1b4e',
            fontFamily: 'monospace',
          }}
        >
          카몽's BED
        </div>
      </div>

      {/* ── Mini fridge (left wall) ── */}
      <div
        style={{
          position: 'absolute',
          left: '1%',
          top: '68%',
          width: '7%',
          height: '24%',
          background: '#0a1420',
          border: '2px solid #0f2030',
          boxShadow: '0 0 10px rgba(16,185,129,0.2)',
        }}
      >
        {/* Fridge interior glow */}
        <div
          style={{
            position: 'absolute',
            bottom: '5%',
            left: 0,
            right: 0,
            height: 2,
            background: '#10b981',
            boxShadow: '0 0 8px #10b981',
            opacity: 0.7,
          }}
        />
        <div style={{ textAlign: 'center', paddingTop: '25%', fontSize: 10 }}>🧊</div>
        <div
          style={{
            position: 'absolute',
            top: '45%',
            left: '15%',
            right: '15%',
            height: 1,
            background: '#0f2030',
          }}
        />
        <div style={{ position: 'absolute', right: '10%', top: '10%', fontSize: 5 }}>●</div>
      </div>

      {/* ── Couch / sofa area (bottom center) ── */}
      <div
        style={{
          position: 'absolute',
          left: '28%',
          top: '72%',
          width: '30%',
          height: '22%',
          background: '#110c24',
          border: '2px solid #1e1040',
          borderRadius: 4,
        }}
      >
        {/* Cushions */}
        <div
          style={{
            position: 'absolute',
            left: '5%',
            top: '8%',
            width: '40%',
            height: '55%',
            background: '#1a1235',
            border: '1px solid #2d1b4e',
            borderRadius: 2,
          }}
        />
        <div
          style={{
            position: 'absolute',
            right: '5%',
            top: '8%',
            width: '40%',
            height: '55%',
            background: '#1a1235',
            border: '1px solid #2d1b4e',
            borderRadius: 2,
          }}
        />
        {/* Seat bottom */}
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: '28%',
            background: '#150e2a',
            borderTop: '1px solid #2d1b4e',
            borderRadius: '0 0 4px 4px',
          }}
        />
        {/* Pillow thrown on couch */}
        <div style={{ position: 'absolute', left: '44%', top: '15%', fontSize: 8 }}>🛋️</div>
      </div>

      {/* ── Gaming peripherals / cable mess ── */}
      <div
        style={{
          position: 'absolute',
          left: '10%',
          top: '76%',
          fontSize: 10,
          color: '#334155',
          opacity: 0.7,
          letterSpacing: -2,
          fontFamily: 'monospace',
        }}
      >
        ⌨️〰️〰️🖱️
      </div>

      {/* ── Snacks on floor ── */}
      <div style={{ position: 'absolute', left: '61%', top: '49%', fontSize: 8, opacity: 0.8 }}>🥤</div>
      <div style={{ position: 'absolute', left: '25%', top: '66%', fontSize: 7, opacity: 0.7 }}>🍫</div>
      <div style={{ position: 'absolute', left: '54%', top: '82%', fontSize: 6, opacity: 0.6 }}>🧃</div>

      {/* ── Bookshelf (back wall, left-center) ── */}
      <div
        style={{
          position: 'absolute',
          left: '28%',
          top: '3%',
          width: '8%',
          height: '10%',
          background: '#100818',
          border: '1px solid #1e1040',
        }}
      >
        {/* Books */}
        {[
          ['#7c3aed', '80%'],
          ['#1d4ed8', '65%'],
          ['#047857', '75%'],
          ['#92400e', '80%'],
          ['#991b1b', '60%'],
          ['#1e3a5f', '70%'],
        ].map(([color, h], i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: `${i * 16 + 1}%`,
              bottom: '5%',
              width: '14%',
              height: h,
              background: color,
              borderTop: `1px solid ${color}`,
            }}
          />
        ))}
      </div>

      {/* ── Small plant (right of window) ── */}
      <div
        style={{ position: 'absolute', left: '53%', top: '3%', fontSize: 12, opacity: 0.85 }}
      >
        🪴
      </div>

      {/* ── Wall clock ── */}
      <div
        style={{
          position: 'absolute',
          left: '20%',
          top: '2%',
          width: '6%',
          height: '7%',
          border: '1px solid #1e293b',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#070712',
          boxShadow: '0 0 6px rgba(148,163,184,0.2)',
        }}
      >
        <span style={{ fontSize: 10 }}>🕐</span>
      </div>

      {/* ── Poster on wall ── */}
      <div
        style={{
          position: 'absolute',
          left: '58%',
          top: '2%',
          width: '6%',
          height: '9%',
          background: '#0d0920',
          border: '1px solid #2d1b4e',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexDirection: 'column',
          gap: 1,
        }}
      >
        <span style={{ fontSize: 8 }}>🎮</span>
        <span style={{ fontSize: 3, color: '#4c1d95', fontFamily: 'monospace' }}>GG EZ</span>
      </div>

      {/* ── Ambient dust particles ── */}
      {[
        { x: 20, y: 35, color: '#7c3aed', dur: 4 },
        { x: 55, y: 42, color: '#2563eb', dur: 5 },
        { x: 40, y: 60, color: '#a855f7', dur: 6 },
        { x: 70, y: 30, color: '#38bdf8', dur: 3.5 },
      ].map((p, i) => (
        <motion.div
          key={i}
          style={{
            position: 'absolute',
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: 2,
            height: 2,
            borderRadius: '50%',
            background: p.color,
            opacity: 0.3,
            pointerEvents: 'none',
          }}
          animate={{ opacity: [0.1, 0.4, 0.1], y: [-4, 4, -4] }}
          transition={{ duration: p.dur, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}

      {/* ── Monitor glow pool on ceiling ── */}
      <div
        style={{
          position: 'absolute',
          left: '3%',
          top: '0',
          width: '22%',
          height: '8%',
          background: `radial-gradient(ellipse at 50% 100%, ${monitorFlicker ? '#1e0a3a' : '#7c3aed'}22 0%, transparent 70%)`,
          pointerEvents: 'none',
        }}
      />

      {/* ── Characters ── */}
      {chars.map(char => (
        <CharSprite key={char.id} char={char} />
      ))}

      {/* ── Vignette overlay ── */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse at center, transparent 40%, rgba(4,4,10,0.6) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* ── Corner flavor text ── */}
      <div
        style={{
          position: 'absolute',
          bottom: 6,
          left: 8,
          fontSize: 5,
          color: '#1e1e3a',
          fontFamily: 'monospace',
        }}
      >
        새벽 3시 42분 · 비 오는 밤 · 오늘도 이 방에서
      </div>
    </div>
  );
}
