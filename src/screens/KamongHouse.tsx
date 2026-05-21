import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Character } from '../../App';
import { CharSprite } from '../shared/PixelChar';

interface Props {
  chars: Character[];
  playerCharId: string | null;
}

export function KamongHouse({ chars, playerCharId }: Props) {
  const [tvFlicker, setTvFlicker] = useState(false);
  const [rainPhase, setRainPhase] = useState(0);

  useEffect(() => {
    const iv = setInterval(() => setRainPhase(p => p + 1), 200);
    return () => clearInterval(iv);
  }, []);

  useEffect(() => {
    const flicker = () => {
      setTvFlicker(true);
      setTimeout(() => setTvFlicker(false), 120);
    };
    const iv = setInterval(flicker, 6000 + Math.random() * 8000);
    return () => clearInterval(iv);
  }, []);

  const TV_SHOWS = ['심야 다큐', '... (CF)', '바람 소리', '이 시각 뉴스', '...(정지화면)'];
  const tvShow = TV_SHOWS[Math.floor(rainPhase / 5) % TV_SHOWS.length];

  return (
    <div style={{ position:'absolute',inset:0,background:'#07050e',overflow:'hidden',imageRendering:'pixelated' }}>
      {/* Warm floor — darker, woodsy */}
      <div style={{ position:'absolute',inset:0,backgroundImage:`repeating-linear-gradient(0deg,transparent,transparent 39px,rgba(120,80,30,0.04) 39px,rgba(120,80,30,0.04) 40px),repeating-linear-gradient(90deg,transparent,transparent 39px,rgba(120,80,30,0.04) 39px,rgba(120,80,30,0.04) 40px)`,backgroundColor:'#080610' }} />

      {/* Warm LED strips (amber/orange — different from other rooms) */}
      <div style={{ position:'absolute',top:0,left:0,right:0,height:2,background:'#d97706',boxShadow:'0 0 20px 6px #d9770688',opacity:0.5 }} />
      <div style={{ position:'absolute',bottom:0,left:0,right:0,height:2,background:'#92400e',boxShadow:'0 0 20px 6px #92400e88',opacity:0.5 }} />

      {/* Big bed (center-right) */}
      <div style={{ position:'absolute',left:'55%',top:'38%',width:'40%',height:'48%',background:'#0d0818',border:'2px solid #1e1040' }}>
        {/* Mattress */}
        <div style={{ position:'absolute',inset:'4px 4px 4px 4px',background:'#130a28' }} />
        {/* Blanket (messy) */}
        <div style={{ position:'absolute',left:'4%',top:'20%',width:'88%',height:'70%',background:'#1a1040',backgroundImage:'repeating-linear-gradient(55deg,transparent,transparent 8px,rgba(120,53,196,0.06) 8px,rgba(120,53,196,0.06) 9px)',border:'1px solid #2d1b4e',transform:'rotate(-1deg)' }} />
        {/* Pillow */}
        <div style={{ position:'absolute',right:'6%',top:'5%',width:'22%',height:'20%',background:'#2d1b4e',border:'1px solid #4c1d95',borderRadius:2,transform:'rotate(2deg)' }} />
        {/* Second pillow (thrown) */}
        <div style={{ position:'absolute',left:'10%',top:'8%',width:'18%',height:'16%',background:'#1e1040',border:'1px solid #2d1b4e',borderRadius:2,transform:'rotate(-5deg)' }} />
        {/* Snacks on bed */}
        <div style={{ position:'absolute',left:'5%',top:'28%',fontSize:9 }}>🍜</div>
        <div style={{ position:'absolute',left:'20%',top:'55%',fontSize:7 }}>📱</div>
        <div style={{ position:'absolute',right:'15%',top:'60%',fontSize:6 }}>🍫</div>
        <div style={{ position:'absolute',top:-10,left:0,fontSize:5,color:'#2d1b4e',fontFamily:'monospace' }}>카몽's BED</div>
      </div>

      {/* TV (left side) */}
      <div style={{ position:'absolute',left:'5%',top:'15%',width:'32%',height:'30%',background:'#070512',border:'2px solid #0f0a1e' }}>
        {/* Screen */}
        <div style={{ position:'absolute',left:'5%',top:'8%',width:'88%',height:'75%',background: tvFlicker ? '#000005' : '#090618',border:`2px solid ${tvFlicker ? '#0a0510' : '#d97706'}44`,boxShadow: tvFlicker ? 'none' : '0 0 12px #d9770633' }}>
          {!tvFlicker && (
            <div style={{ position:'absolute',inset:4,display:'flex',flexDirection:'column',justifyContent:'center',alignItems:'center',gap:3,fontFamily:'monospace' }}>
              <div style={{ fontSize:3,color:'#94a3b8' }}>📺 KBS</div>
              <div style={{ fontSize:4,color:'#d97706',textAlign:'center' }}>{tvShow}</div>
              <div style={{ fontSize:2,color:'#334155' }}>새벽 방송 중</div>
            </div>
          )}
          {/* TV glow on floor */}
          <div style={{ position:'absolute',bottom:-14,left:-12,right:-12,height:18,background:'#d97706',filter:'blur(12px)',opacity: tvFlicker ? 0.05 : 0.15 }} />
        </div>
        {/* TV stand */}
        <div style={{ position:'absolute',bottom:'0',left:'35%',width:'30%',height:'8%',background:'#0f0a1e' }} />
        <div style={{ position:'absolute',bottom:-10,left:0,fontSize:5,color:'#0f0a1e',fontFamily:'monospace' }}>TV</div>
      </div>

      {/* Console setup below TV */}
      <div style={{ position:'absolute',left:'8%',top:'48%',width:'26%',height:'8%',background:'#050410',border:'1px solid #0f0a1e',display:'flex',alignItems:'center',justifyContent:'space-around',padding:'0 4px' }}>
        <div style={{ fontSize:8 }}>🎮</div>
        <div style={{ fontSize:7 }}>🎮</div>
        <div style={{ width:8,height:8,background:'#10b981',borderRadius:'50%',boxShadow:'0 0 5px #10b981' }} />
      </div>

      {/* Fridge (small) */}
      <div style={{ position:'absolute',left:'2%',top:'55%',width:'5%',height:'20%',background:'#080614',border:'1px solid #0f0a1e',boxShadow:'0 0 6px rgba(16,185,129,0.15)' }}>
        <div style={{ position:'absolute',bottom:'5%',left:0,right:0,height:2,background:'#10b981',opacity:0.6 }} />
        <div style={{ textAlign:'center',paddingTop:'25%',fontSize:8 }}>🧊</div>
      </div>

      {/* Snack pile on floor */}
      <div style={{ position:'absolute',left:'45%',top:'35%',fontSize:9,opacity:0.8 }}>🍕</div>
      <div style={{ position:'absolute',left:'40%',top:'45%',fontSize:8,opacity:0.7 }}>🥤</div>
      <div style={{ position:'absolute',left:'48%',top:'52%',fontSize:7,opacity:0.7 }}>🍫</div>

      {/* Window (shows rainy outside) */}
      <div style={{ position:'absolute',left:'42%',top:'3%',width:'11%',height:'12%',background:'linear-gradient(180deg,#06080f 0%,#08101e 60%,#050810 100%)',border:'2px solid #1e293b',boxShadow:'inset 0 0 15px rgba(30,41,59,0.3)' }}>
        <div style={{ position:'absolute',left:'50%',top:0,bottom:0,width:1,background:'#1e293b' }} />
        <div style={{ position:'absolute',top:'40%',left:0,right:0,height:1,background:'#1e293b' }} />
        {/* Rain animation - simple */}
        {[15,35,55,75,90].map((x, i) => (
          <motion.div key={i}
            style={{ position:'absolute',left:`${x}%`,width:1,background:'#60a5fa',opacity:0.35 }}
            animate={{ top:['5%','95%'],opacity:[0,0.4,0] }}
            transition={{ duration:1.1+i*0.08,delay:i*0.25,repeat:Infinity,ease:'linear' }}
          />
        ))}
        <div style={{ position:'absolute',bottom:2,left:0,right:0,textAlign:'center',fontSize:7 }}>🌧️</div>
      </div>

      {/* Laundry / clutter */}
      <div style={{ position:'absolute',left:'38%',top:'80%',fontSize:8,opacity:0.6,transform:'rotate(-10deg)' }}>👕</div>
      <div style={{ position:'absolute',left:'30%',top:'85%',fontSize:7,opacity:0.5,transform:'rotate(5deg)' }}>🧦</div>

      {/* Phone charging on nightstand */}
      <div style={{ position:'absolute',left:'92%',top:'38%',width:'5%',height:'12%',background:'#070512',border:'1px solid #1e1040' }}>
        <div style={{ fontSize:7,textAlign:'center',paddingTop:'20%' }}>📱</div>
        <div style={{ position:'absolute',bottom:4,left:'40%',width:3,height:3,borderRadius:'50%',background:'#22c55e',boxShadow:'0 0 4px #22c55e' }} />
      </div>

      {/* Ambient warm glow from TV */}
      <div style={{ position:'absolute',left:0,top:'15%',width:'40%',height:'35%',background:'radial-gradient(ellipse at 0% 50%,rgba(217,119,6,0.06) 0%,transparent 80%)',pointerEvents:'none' }} />

      {/* Particles */}
      {[{x:25,y:60,c:'#d97706',d:5},{x:50,y:75,c:'#92400e',d:4}].map((p,i) => (
        <motion.div key={i} style={{ position:'absolute',left:`${p.x}%`,top:`${p.y}%`,width:2,height:2,borderRadius:'50%',background:p.c,opacity:0.2,pointerEvents:'none' }}
          animate={{ opacity:[0.05,0.25,0.05],y:[-3,3,-3] }} transition={{ duration:p.d,repeat:Infinity,ease:'easeInOut' }} />
      ))}

      {/* Characters */}
      {chars.map(c => <CharSprite key={c.id} char={c} isPlayer={c.id === playerCharId} />)}

      {/* Vignette (warm) */}
      <div style={{ position:'absolute',inset:0,background:'radial-gradient(ellipse at center,transparent 38%,rgba(5,4,12,0.68) 100%)',pointerEvents:'none' }} />

      {/* Room label */}
      <div style={{ position:'absolute',top:6,right:8,fontSize:5,color:'#1e1e3a',fontFamily:'monospace' }}>📍 카몽집</div>
      <div style={{ position:'absolute',bottom:6,left:8,fontSize:5,color:'#1e1e3a',fontFamily:'monospace' }}>카몽의 아지트 · 새벽 TV 소리</div>
    </div>
  );
}
