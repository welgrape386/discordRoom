import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Character } from '../../App';
import { CharSprite } from '../shared/PixelChar';

interface Props {
  chars: Character[];
  playerCharId: string | null;
}

function RainDrop({ x, delay, dur }: { x: number; delay: number; dur: number }) {
  return (
    <motion.div
      style={{ position: 'absolute', left: `${x}%`, width: 1, background: 'linear-gradient(180deg, transparent, #93c5fd, transparent)', opacity: 0.45 }}
      animate={{ top: ['5%', '95%'], opacity: [0, 0.5, 0] }}
      transition={{ duration: dur, delay, repeat: Infinity, ease: 'linear' }}
    />
  );
}

export function DiscordRoom({ chars, playerCharId }: Props) {
  const [ledHue, setLedHue] = useState(260);

  useEffect(() => {
    const iv = setInterval(() => setLedHue(h => (h + 0.3) % 360), 100);
    return () => clearInterval(iv);
  }, []);

  const ledTop  = `hsl(${ledHue}, 80%, 55%)`;
  const ledBot  = `hsl(${(ledHue + 120) % 360}, 80%, 55%)`;
  const ledLeft = `hsl(${(ledHue + 240) % 360}, 80%, 55%)`;

  return (
    <div style={{ position: 'absolute', inset: 0, background: '#090915', overflow: 'hidden', imageRendering: 'pixelated' }}>
      {/* Floor grid */}
      <div style={{ position: 'absolute', inset: 0, backgroundImage: `repeating-linear-gradient(0deg,transparent,transparent 31px,rgba(255,255,255,0.018) 31px,rgba(255,255,255,0.018) 32px),repeating-linear-gradient(90deg,transparent,transparent 31px,rgba(255,255,255,0.018) 31px,rgba(255,255,255,0.018) 32px)` }} />

      {/* LED strips */}
      <div style={{ position:'absolute',top:0,left:0,right:0,height:2,background:ledTop,boxShadow:`0 0 18px 6px ${ledTop}88`,opacity:0.8 }} />
      <div style={{ position:'absolute',bottom:0,left:0,right:0,height:2,background:ledBot,boxShadow:`0 0 18px 6px ${ledBot}88`,opacity:0.7 }} />
      <div style={{ position:'absolute',top:0,left:0,bottom:0,width:2,background:ledLeft,boxShadow:`0 0 18px 6px ${ledLeft}88`,opacity:0.6 }} />

      {/* Window */}
      <div style={{ position:'absolute',left:'40%',top:'1%',width:'12%',height:'12%',background:'linear-gradient(180deg,#07090f 0%,#0a1228 60%,#060a18 100%)',border:'2px solid #1e293b',boxShadow:'inset 0 0 20px rgba(59,130,246,0.15)' }}>
        <div style={{ position:'absolute',left:'50%',top:0,bottom:0,width:1,background:'#1e293b' }} />
        <div style={{ position:'absolute',top:'40%',left:0,right:0,height:1,background:'#1e293b' }} />
        {[12,28,42,58,72,85].map((x,i) => <RainDrop key={i} x={x} delay={i*0.3} dur={1.2+i*0.1} />)}
        <div style={{ position:'absolute',bottom:2,left:0,right:0,textAlign:'center',fontSize:8 }}>🌃</div>
      </div>

      {/* Couch */}
      <div style={{ position:'absolute',left:'28%',top:'72%',width:'30%',height:'22%',background:'#110c24',border:'2px solid #1e1040',borderRadius:4 }}>
        <div style={{ position:'absolute',left:'5%',top:'8%',width:'40%',height:'55%',background:'#1a1235',border:'1px solid #2d1b4e',borderRadius:2 }} />
        <div style={{ position:'absolute',right:'5%',top:'8%',width:'40%',height:'55%',background:'#1a1235',border:'1px solid #2d1b4e',borderRadius:2 }} />
        <div style={{ position:'absolute',bottom:0,left:0,right:0,height:'28%',background:'#150e2a',borderTop:'1px solid #2d1b4e',borderRadius:'0 0 4px 4px' }} />
        <div style={{ position:'absolute',left:'44%',top:'15%',fontSize:8 }}>🛋️</div>
      </div>

      {/* Mini fridge */}
      <div style={{ position:'absolute',left:'1%',top:'68%',width:'7%',height:'24%',background:'#0a1420',border:'2px solid #0f2030',boxShadow:'0 0 10px rgba(16,185,129,0.2)' }}>
        <div style={{ position:'absolute',bottom:'5%',left:0,right:0,height:2,background:'#10b981',boxShadow:'0 0 8px #10b981',opacity:0.7 }} />
        <div style={{ textAlign:'center',paddingTop:'25%',fontSize:10 }}>🧊</div>
        <div style={{ position:'absolute',top:'45%',left:'15%',right:'15%',height:1,background:'#0f2030' }} />
      </div>

      {/* Bookshelf */}
      <div style={{ position:'absolute',left:'20%',top:'3%',width:'10%',height:'10%',background:'#100818',border:'1px solid #1e1040' }}>
        {['#7c3aed','#1d4ed8','#047857','#92400e','#991b1b','#1e3a5f'].map((c,i) => (
          <div key={i} style={{ position:'absolute',left:`${i*16+1}%`,bottom:'5%',width:'14%',height:`${65+i*3}%`,background:c }} />
        ))}
      </div>

      {/* Small TV */}
      <div style={{ position:'absolute',right:'2%',top:'40%',width:'10%',height:'14%',background:'#080818',border:'2px solid #1e293b',boxShadow:'0 0 10px rgba(99,102,241,0.3)' }}>
        <div style={{ position:'absolute',inset:4,background:'#0d0d28',display:'flex',alignItems:'center',justifyContent:'center',fontSize:12 }}>📺</div>
      </div>

      {/* Cables on floor */}
      <div style={{ position:'absolute',left:'10%',top:'76%',fontSize:10,color:'#334155',opacity:0.7,letterSpacing:-2,fontFamily:'monospace' }}>⌨️〰️〰️🖱️</div>

      {/* Snacks */}
      <div style={{ position:'absolute',left:'62%',top:'50%',fontSize:8,opacity:0.8 }}>🥤</div>
      <div style={{ position:'absolute',left:'18%',top:'66%',fontSize:7,opacity:0.7 }}>🍫</div>
      <div style={{ position:'absolute',left:'55%',top:'82%',fontSize:6,opacity:0.6 }}>🧃</div>

      {/* Plant */}
      <div style={{ position:'absolute',left:'54%',top:'3%',fontSize:12,opacity:0.85 }}>🪴</div>

      {/* Wall clock */}
      <div style={{ position:'absolute',left:'34%',top:'2%',width:'5%',height:'7%',border:'1px solid #1e293b',borderRadius:'50%',display:'flex',alignItems:'center',justifyContent:'center',background:'#070712',boxShadow:'0 0 6px rgba(148,163,184,0.2)' }}>
        <span style={{ fontSize:10 }}>🕐</span>
      </div>

      {/* Poster */}
      <div style={{ position:'absolute',left:'60%',top:'2%',width:'6%',height:'9%',background:'#0d0920',border:'1px solid #2d1b4e',display:'flex',alignItems:'center',justifyContent:'center',flexDirection:'column',gap:1 }}>
        <span style={{ fontSize:8 }}>🎮</span>
        <span style={{ fontSize:3,color:'#4c1d95',fontFamily:'monospace' }}>GG EZ</span>
      </div>

      {/* Ambient particles */}
      {[{x:20,y:35,c:'#7c3aed',d:4},{x:55,y:42,c:'#2563eb',d:5},{x:40,y:60,c:'#a855f7',d:6},{x:70,y:30,c:'#38bdf8',d:3.5}].map((p,i) => (
        <motion.div key={i} style={{ position:'absolute',left:`${p.x}%`,top:`${p.y}%`,width:2,height:2,borderRadius:'50%',background:p.c,opacity:0.3,pointerEvents:'none' }}
          animate={{ opacity:[0.1,0.4,0.1],y:[-4,4,-4] }} transition={{ duration:p.d,repeat:Infinity,ease:'easeInOut' }} />
      ))}

      {/* Characters */}
      {chars.map(c => <CharSprite key={c.id} char={c} isPlayer={c.id === playerCharId} />)}

      {/* Vignette */}
      <div style={{ position:'absolute',inset:0,background:'radial-gradient(ellipse at center,transparent 40%,rgba(4,4,10,0.6) 100%)',pointerEvents:'none' }} />

      {/* Room label */}
      <div style={{ position:'absolute',top:6,right:8,fontSize:5,color:'#1e1e3a',fontFamily:'monospace' }}>📍 디코방</div>
      <div style={{ position:'absolute',bottom:6,left:8,fontSize:5,color:'#1e1e3a',fontFamily:'monospace' }}>새벽 3시 42분 · 비 오는 밤 · 오늘도 이 방에서</div>
    </div>
  );
}
