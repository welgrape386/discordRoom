import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Character } from '../../App';
import { CharSprite } from '../shared/PixelChar';

interface Props {
  chars: Character[];
  playerCharId: string | null;
  gameTriggered: boolean;
}

// Fixed desk positions matching gameDeskX/Y in App.tsx
const DESKS = [
  { x: '4%',  y: '20%', color: '#a855f7', label: '민선', game: '코드 에디터', screen: '#a855f7' },
  { x: '23%', y: '20%', color: '#38bdf8', label: '염톨이', game: '발로란트', screen: '#38bdf8' },
  { x: '42%', y: '20%', color: '#94a3b8', label: '카몽', game: 'LOL', screen: '#94a3b8' },
  { x: '61%', y: '20%', color: '#34d399', label: '변경근', game: '발로란트', screen: '#34d399' },
  { x: '80%', y: '20%', color: '#fb923c', label: '엉덩이', game: '배그', screen: '#fb923c' },
];

const GAME_SCREENS: Record<number, string[]> = {
  0: ['> npm run dev', 'ERROR: port in use', '// 왜?????', 'Ctrl+C... Ctrl+C...'],
  1: ['발로란트', '팀원 대기 중...', '● ● ○ ○ ○', 'SPIKE PLANTED!'],
  2: ['League of Legends', '챔피언 선택', '아지르 ← 나', '밴: 야스오'],
  3: ['발로란트', '파티 초대 수락', '● ● ● ○ ○', '레디 업!'],
  4: ['PUBG', '매칭 중...', '대기시간 00:32', '치킨먹고싶다'],
};

export function GameRoomScene({ chars, playerCharId, gameTriggered }: Props) {
  const [ledHue, setLedHue] = useState(0);
  const [screenLine, setScreenLine] = useState(0);

  useEffect(() => {
    const iv = setInterval(() => setLedHue(h => (h + 0.5) % 360), 80);
    return () => clearInterval(iv);
  }, []);

  useEffect(() => {
    const iv = setInterval(() => setScreenLine(l => (l + 1) % 4), 2200);
    return () => clearInterval(iv);
  }, []);

  const ledTop  = `hsl(${ledHue}, 90%, 58%)`;
  const ledBot  = `hsl(${(ledHue + 90) % 360}, 90%, 58%)`;
  const ledLeft = `hsl(${(ledHue + 180) % 360}, 90%, 58%)`;
  const ledRight= `hsl(${(ledHue + 270) % 360}, 90%, 58%)`;

  return (
    <div style={{ position: 'absolute', inset: 0, background: '#060610', overflow: 'hidden', imageRendering: 'pixelated' }}>
      {/* Floor */}
      <div style={{ position:'absolute',inset:0,backgroundImage:`repeating-linear-gradient(0deg,transparent,transparent 31px,rgba(255,255,255,0.015) 31px,rgba(255,255,255,0.015) 32px),repeating-linear-gradient(90deg,transparent,transparent 31px,rgba(255,255,255,0.015) 31px,rgba(255,255,255,0.015) 32px)`,backgroundColor:'#070710' }} />

      {/* RGB LED strips on all walls */}
      <div style={{ position:'absolute',top:0,left:0,right:0,height:3,background:ledTop,boxShadow:`0 0 25px 8px ${ledTop}99`,opacity:0.9 }} />
      <div style={{ position:'absolute',bottom:0,left:0,right:0,height:3,background:ledBot,boxShadow:`0 0 25px 8px ${ledBot}99`,opacity:0.9 }} />
      <div style={{ position:'absolute',top:0,left:0,bottom:0,width:3,background:ledLeft,boxShadow:`0 0 25px 8px ${ledLeft}99`,opacity:0.8 }} />
      <div style={{ position:'absolute',top:0,right:0,bottom:0,width:3,background:ledRight,boxShadow:`0 0 25px 8px ${ledRight}99`,opacity:0.8 }} />

      {/* 5 Gaming desks */}
      {DESKS.map((desk, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: desk.x,
            top: desk.y,
            width: '17%',
            height: '30%',
          }}
        >
          {/* Desk surface */}
          <div style={{ position:'absolute',inset:0,background:'#0d0920',border:`2px solid ${desk.color}44`,boxShadow:`0 4px 20px rgba(0,0,0,0.8)` }}>

            {/* Main monitor */}
            <div style={{ position:'absolute',left:'15%',top:'6%',width:'55%',height:'68%' }}>
              <div style={{ position:'absolute',inset:0,background:'#030308',border:`2px solid ${desk.color}`,boxShadow:`0 0 16px ${desk.color}cc,inset 0 0 20px ${desk.color}11` }}>
                {/* Screen content */}
                <div style={{ position:'absolute',inset:2,overflow:'hidden',display:'flex',flexDirection:'column',justifyContent:'center',padding:2 }}>
                  {GAME_SCREENS[i]?.map((line, li) => (
                    <div key={li} style={{
                      fontFamily:'monospace',
                      fontSize:3,
                      color: li === screenLine % 4 ? desk.color : `${desk.color}88`,
                      marginBottom:1,
                      transition:'color 0.3s',
                    }}>
                      {li === screenLine % 4 ? '▶ ' : '  '}{line}
                    </div>
                  ))}
                </div>
              </div>
              {/* Monitor glow on floor */}
              <div style={{ position:'absolute',bottom:-10,left:-8,right:-8,height:16,background:desk.color,filter:'blur(12px)',opacity:0.4 }} />
            </div>

            {/* Small secondary monitor */}
            <div style={{ position:'absolute',right:'2%',top:'10%',width:'22%',height:'50%' }}>
              <div style={{ position:'absolute',inset:0,background:'#030308',border:`1px solid ${desk.color}66`,boxShadow:`0 0 8px ${desk.color}66` }}>
                <div style={{ textAlign:'center',paddingTop:'30%',fontSize:8 }}>{['📊','🎮','📊','🎮','📊'][i]}</div>
              </div>
            </div>

            {/* Keyboard */}
            <div style={{ position:'absolute',left:'10%',bottom:'8%',width:'65%',height:'14%',background:`${desk.color}15`,border:`1px solid ${desk.color}44` }}>
              {[0,1,2].map(row => (
                <div key={row} style={{ display:'flex',gap:1,padding:'1px 2px' }}>
                  {Array.from({length:10}).map((_,ki) => (
                    <div key={ki} style={{ flex:1,height:1,background:desk.color,opacity:0.4 }} />
                  ))}
                </div>
              ))}
            </div>

            {/* Peripherals */}
            <div style={{ position:'absolute',right:'2%',bottom:'30%',fontSize:6 }}>🖱️</div>
            {i === 0 && <div style={{ position:'absolute',left:'5%',top:'10%',fontSize:6,color:'#a855f7' }}>☕</div>}
            {i === 2 && <div style={{ position:'absolute',left:'2%',bottom:'30%',fontSize:7 }}>😴</div>}
          </div>

          {/* Desk name label */}
          <div style={{ position:'absolute',top:-12,left:0,fontSize:5,color:desk.color,fontFamily:'"Press Start 2P",monospace',whiteSpace:'nowrap' }}>
            {desk.label}
          </div>
        </div>
      ))}

      {/* Back couch / spectator area */}
      <div style={{ position:'absolute',left:'20%',top:'68%',width:'55%',height:'18%',background:'#0d0920',border:'2px solid #1e1040',borderRadius:4 }}>
        <div style={{ position:'absolute',left:'5%',top:'10%',width:'25%',height:'55%',background:'#160c30',border:'1px solid #2d1b4e',borderRadius:2 }} />
        <div style={{ position:'absolute',left:'37%',top:'10%',width:'25%',height:'55%',background:'#160c30',border:'1px solid #2d1b4e',borderRadius:2 }} />
        <div style={{ position:'absolute',right:'5%',top:'10%',width:'25%',height:'55%',background:'#160c30',border:'1px solid #2d1b4e',borderRadius:2 }} />
        <div style={{ position:'absolute',bottom:0,left:0,right:0,height:'30%',background:'#120820',borderTop:'1px solid #2d1b4e',borderRadius:'0 0 4px 4px' }} />
      </div>

      {/* Snacks in back */}
      <div style={{ position:'absolute',left:'15%',top:'86%',fontSize:8,opacity:0.7 }}>🍕</div>
      <div style={{ position:'absolute',left:'55%',top:'88%',fontSize:7,opacity:0.7 }}>🧃</div>
      <div style={{ position:'absolute',right:'5%',top:'82%',fontSize:9,opacity:0.7 }}>🎮</div>

      {/* Game status banner */}
      {gameTriggered && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            position: 'absolute',
            top: '3%',
            left: '50%',
            transform: 'translateX(-50%)',
            background: 'linear-gradient(90deg,#7c3aed,#2563eb)',
            border: '1px solid #a855f7',
            boxShadow: '0 0 20px rgba(124,58,237,0.6)',
            color:'#fff',
            padding:'4px 16px',
            fontSize:7,
            letterSpacing:2,
            whiteSpace:'nowrap',
          }}
        >
          🎮 게임 룸 · IN-GAME
        </motion.div>
      )}

      {/* Characters */}
      {chars.map(c => <CharSprite key={c.id} char={c} isPlayer={c.id === playerCharId} />)}

      {/* Vignette */}
      <div style={{ position:'absolute',inset:0,background:'radial-gradient(ellipse at center,transparent 35%,rgba(4,4,10,0.7) 100%)',pointerEvents:'none' }} />

      {/* Room label */}
      <div style={{ position:'absolute',top:6,right:8,fontSize:5,color:'#1e1e3a',fontFamily:'monospace' }}>📍 게임룸</div>
    </div>
  );
}
