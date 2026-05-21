import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Character } from '../../App';
import { CharSprite } from '../shared/PixelChar';

interface Props {
  chars: Character[];
  playerCharId: string | null;
}

export function DevRoom({ chars, playerCharId }: Props) {
  const [cursorVisible, setCursorVisible] = useState(true);
  const [codeLineIdx, setCodeLineIdx] = useState(0);
  const [monitorFlicker, setMonitorFlicker] = useState(false);

  useEffect(() => {
    const iv = setInterval(() => setCursorVisible(v => !v), 530);
    return () => clearInterval(iv);
  }, []);

  useEffect(() => {
    const iv = setInterval(() => setCodeLineIdx(l => (l + 1) % 8), 1800);
    return () => clearInterval(iv);
  }, []);

  useEffect(() => {
    const flicker = () => {
      setMonitorFlicker(true);
      setTimeout(() => setMonitorFlicker(false), 80);
      setTimeout(() => { setMonitorFlicker(true); setTimeout(() => setMonitorFlicker(false), 60); }, 160);
    };
    const iv = setInterval(flicker, 10000 + Math.random() * 12000);
    return () => clearInterval(iv);
  }, []);

  const CODE_LINES = [
    { text: "import { useState } from 'react'", color: '#c084fc' },
    { text: "const deploy = async () => {", color: '#a78bfa' },
    { text: "  await build(config)", color: '#34d399' },
    { text: "  // ERROR: 왜 안돼??", color: '#f87171' },
    { text: "  if (!ok) throw err", color: '#fbbf24' },
    { text: "}", color: '#a78bfa' },
    { text: "> npm run deploy", color: '#94a3b8' },
    { text: "ERR! Exit code 1 ㅡㅡ", color: '#f87171' },
  ];

  return (
    <div style={{ position: 'absolute', inset: 0, background: '#06050f', overflow: 'hidden', imageRendering: 'pixelated' }}>
      {/* Floor */}
      <div style={{ position:'absolute',inset:0,backgroundImage:`repeating-linear-gradient(0deg,transparent,transparent 31px,rgba(167,139,250,0.03) 31px,rgba(167,139,250,0.03) 32px),repeating-linear-gradient(90deg,transparent,transparent 31px,rgba(167,139,250,0.03) 31px,rgba(167,139,250,0.03) 32px)`,backgroundColor:'#07060e' }} />

      {/* Purple LED strips */}
      <div style={{ position:'absolute',top:0,left:0,right:0,height:2,background:'#7c3aed',boxShadow:'0 0 20px 6px #7c3aed88',opacity:0.8 }} />
      <div style={{ position:'absolute',top:0,left:0,bottom:0,width:2,background:'#a855f7',boxShadow:'0 0 20px 6px #a855f788',opacity:0.6 }} />

      {/* Main Desk (Minseon) */}
      <div style={{ position:'absolute',left:'4%',top:'8%',width:'38%',height:'22%',background:'#100720',border:'2px solid #3b1f5e',boxShadow:'0 4px 20px rgba(0,0,0,0.8)' }}>

        {/* Primary monitor */}
        <div style={{ position:'absolute',left:'5%',top:'5%',width:'44%',height:'85%' }}>
          <div style={{ position:'absolute',inset:0,background:'#040310',border:`2px solid ${monitorFlicker ? '#1e0a3a' : '#7c3aed'}`,boxShadow:`0 0 20px ${monitorFlicker ? '#0d0520' : '#7c3aed'}99,inset 0 0 20px ${monitorFlicker ? '#0a0318' : '#7c3aed'}22` }}>
            <div style={{ position:'absolute',inset:3,overflow:'hidden',display:'flex',flexDirection:'column',gap:1,justifyContent:'flex-end' }}>
              {CODE_LINES.map((line, i) => (
                <div key={i} style={{ fontFamily:'monospace',fontSize:3,color: i === codeLineIdx ? line.color : `${line.color}55`,transition:'color 0.3s',display:'flex',alignItems:'center',gap:2 }}>
                  <span style={{ color:'#334155',fontSize:2 }}>{String(i+1).padStart(2,'0')}</span>
                  <span>{line.text}{i === codeLineIdx && cursorVisible ? '█' : ''}</span>
                </div>
              ))}
            </div>
          </div>
          <div style={{ position:'absolute',bottom:-12,left:-10,right:-10,height:16,background:'#7c3aed',filter:'blur(14px)',opacity: monitorFlicker ? 0.1 : 0.4 }} />
        </div>

        {/* Secondary monitor */}
        <div style={{ position:'absolute',left:'52%',top:'8%',width:'28%',height:'70%' }}>
          <div style={{ position:'absolute',inset:0,background:'#040310',border:'1px solid #4c1d95',boxShadow:'0 0 10px #7c3aed66' }}>
            <div style={{ position:'absolute',inset:2,overflow:'hidden',fontFamily:'monospace',fontSize:2.5,color:'#4c1d95' }}>
              <div style={{ color:'#34d399' }}>build ✓</div>
              <div style={{ color:'#f87171' }}>test ✗</div>
              <div style={{ color:'#94a3b8',marginTop:2 }}>coverage: 42%</div>
              <div style={{ color:'#fbbf24',marginTop:1 }}>warn: 신경써</div>
              <div style={{ color:'#f87171',marginTop:3 }}>FAILED</div>
            </div>
          </div>
        </div>

        {/* Third mini monitor */}
        <div style={{ position:'absolute',right:'2%',top:'8%',width:'12%',height:'50%' }}>
          <div style={{ position:'absolute',inset:0,background:'#040310',border:'1px solid #1e293b' }}>
            <div style={{ textAlign:'center',paddingTop:'20%',fontSize:6 }}>📊</div>
          </div>
        </div>

        {/* Keyboard */}
        <div style={{ position:'absolute',left:'8%',bottom:'5%',width:'50%',height:'12%',background:'#1e1040',border:'1px solid #3b1f5e' }}>
          {[0,1,2].map(row => (
            <div key={row} style={{ display:'flex',gap:1,padding:'1px 2px' }}>
              {Array.from({length:12}).map((_,i) => <div key={i} style={{ flex:1,height:1,background:'#4c1d95',opacity:0.5 }} />)}
            </div>
          ))}
        </div>

        {/* Mess */}
        <div style={{ position:'absolute',right:'2%',bottom:'20%',fontSize:8 }}>☕</div>
        <div style={{ position:'absolute',left:'3%',bottom:'25%',fontSize:6 }}>📝</div>
        <div style={{ position:'absolute',left:'5%',bottom:'15%',fontSize:5,color:'#334155',fontFamily:'monospace',transform:'rotate(-15deg)' }}>〰️〰️</div>

        <div style={{ position:'absolute',top:-11,left:0,fontSize:5,color:'#4c1d95',fontFamily:'monospace' }}>민선's DESK</div>
      </div>

      {/* Whiteboard */}
      <div style={{ position:'absolute',left:'46%',top:'5%',width:'22%',height:'30%',background:'#0e0c1e',border:'2px solid #2d1b4e' }}>
        <div style={{ position:'absolute',inset:4,fontFamily:'monospace',fontSize:3,color:'#a78bfa',lineHeight:1.8 }}>
          <div style={{ color:'#38bdf8' }}>TODO:</div>
          <div style={{ color:'#f87171' }}>❌ 배포 수정</div>
          <div style={{ color:'#34d399' }}>✅ 로그인 API</div>
          <div style={{ color:'#fbbf24' }}>⚡ 최적화</div>
          <div style={{ color:'#94a3b8',marginTop:4 }}>WTF is going on</div>
          <div style={{ color:'#f87171' }}>왜안돼왜안돼왜</div>
        </div>
        <div style={{ position:'absolute',bottom:-10,left:0,fontSize:5,color:'#2d1b4e',fontFamily:'monospace' }}>화이트보드</div>
      </div>

      {/* Reference books shelf */}
      <div style={{ position:'absolute',left:'72%',top:'5%',width:'24%',height:'12%',background:'#0c0818',border:'1px solid #1e1040' }}>
        {['#7c3aed','#1d4ed8','#047857','#92400e','#991b1b','#1e3a5f','#a855f7','#d97706'].map((c,i) => (
          <div key={i} style={{ position:'absolute',left:`${i*12+1}%`,bottom:'5%',width:'10%',height:`${60+i*4}%`,background:c }} />
        ))}
        <div style={{ position:'absolute',bottom:-10,left:0,fontSize:5,color:'#1e1040',fontFamily:'monospace' }}>개발 서적</div>
      </div>

      {/* Second small desk */}
      <div style={{ position:'absolute',left:'72%',top:'22%',width:'22%',height:'16%',background:'#0d0a1e',border:'1px solid #1e1040',boxShadow:'0 2px 10px rgba(0,0,0,0.6)' }}>
        <div style={{ position:'absolute',left:'20%',top:'8%',width:'45%',height:'75%' }}>
          <div style={{ position:'absolute',inset:0,background:'#040310',border:'1px solid #2563eb',boxShadow:'0 0 8px #2563eb66' }}>
            <div style={{ fontSize:3,padding:2,fontFamily:'monospace',color:'#38bdf8' }}>리서치...</div>
          </div>
        </div>
        <div style={{ position:'absolute',left:'8%',bottom:'8%',width:'60%',height:'12%',background:'#1e293b',border:'1px solid #334155' }} />
      </div>

      {/* Plant corner */}
      <div style={{ position:'absolute',left:'46%',top:'38%',fontSize:14,opacity:0.8 }}>🌿</div>

      {/* Server rack (decoration) */}
      <div style={{ position:'absolute',right:'2%',top:'44%',width:'8%',height:'36%',background:'#070512',border:'1px solid #0f0a1e' }}>
        {[0,1,2,3,4].map(i => (
          <div key={i} style={{ position:'absolute',left:'10%',right:'10%',top:`${i*20+2}%`,height:'15%',background:'#0d0920',border:'1px solid #1e1040',display:'flex',alignItems:'center',justifyContent:'flex-end',paddingRight:2 }}>
            <div style={{ width:3,height:3,borderRadius:'50%',background:i%2===0?'#22c55e':'#3b82f6',boxShadow:`0 0 4px ${i%2===0?'#22c55e':'#3b82f6'}` }} />
          </div>
        ))}
        <div style={{ position:'absolute',bottom:-10,left:0,fontSize:4,color:'#1e1040',fontFamily:'monospace' }}>서버랙</div>
      </div>

      {/* Ambient particle */}
      {[{x:15,y:55,c:'#7c3aed',d:5},{x:45,y:70,c:'#a855f7',d:4}].map((p,i) => (
        <motion.div key={i} style={{ position:'absolute',left:`${p.x}%`,top:`${p.y}%`,width:2,height:2,borderRadius:'50%',background:p.c,opacity:0.25,pointerEvents:'none' }}
          animate={{ opacity:[0.05,0.35,0.05],y:[-4,4,-4] }} transition={{ duration:p.d,repeat:Infinity,ease:'easeInOut' }} />
      ))}

      {/* Characters */}
      {chars.map(c => <CharSprite key={c.id} char={c} isPlayer={c.id === playerCharId} />)}

      {/* Vignette */}
      <div style={{ position:'absolute',inset:0,background:'radial-gradient(ellipse at center,transparent 40%,rgba(6,5,15,0.65) 100%)',pointerEvents:'none' }} />

      {/* Room label */}
      <div style={{ position:'absolute',top:6,right:8,fontSize:5,color:'#1e1e3a',fontFamily:'monospace' }}>📍 민선's 개발방</div>
      <div style={{ position:'absolute',bottom:6,left:8,fontSize:5,color:'#1e1e3a',fontFamily:'monospace' }}>코딩 중... npm ERR! 왜 안돼</div>
    </div>
  );
}
