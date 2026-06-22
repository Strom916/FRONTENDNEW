"use client";
import Link from "next/link";
import { useState, useEffect } from "react";

const C = {
  bg:"#09090b", bg2:"#0f0f12", bg3:"#141418",
  border:"rgba(255,255,255,0.07)", borderB:"rgba(255,255,255,0.13)",
  text:"#f0ede8", muted:"rgba(220,210,195,0.5)", nano:"rgba(180,170,155,0.35)",
  gold:"#f5a623", goldLt:"#ffd27a", goldDk:"#c47d0e",
  cream:"#fef3e2", white:"#ffffff", red:"#ff3b5c",
};

function G() {
  return <style>{`
    *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
    html,body{background:${C.bg};color:${C.text};font-family:'Inter','Segoe UI',system-ui,sans-serif;overflow-x:hidden}
    button,a{cursor:pointer;font-family:inherit}
    @keyframes twinkle{0%,100%{opacity:.06}50%{opacity:.55}}
    @keyframes floatA{0%,100%{transform:translateY(0)}50%{transform:translateY(-18px)}}
    @keyframes floatB{0%,100%{transform:translateY(0)}50%{transform:translateY(14px)}}
    @keyframes fadeUp{from{opacity:0;transform:translateY(28px)}to{opacity:1;transform:translateY(0)}}
    @keyframes fadeIn{from{opacity:0}to{opacity:1}}
    @keyframes beamMove{0%{opacity:0;transform:translateX(-120%) skewX(-18deg)}15%{opacity:1}85%{opacity:1}100%{opacity:0;transform:translateX(220%) skewX(-18deg)}}
    @keyframes pulse{0%,100%{box-shadow:0 0 0 0 ${C.gold}55}50%{box-shadow:0 0 0 8px ${C.gold}00}}
    @keyframes blink{0%,100%{opacity:1}50%{opacity:0}}
    @keyframes gridScroll{from{background-position:0 0}to{background-position:0 80px}}
    .au{animation:fadeUp .8s ease both}
    .hcard{transition:transform .22s ease,border-color .22s ease,background .22s ease}
    .hcard:hover{transform:translateY(-6px);border-color:${C.borderB} !important}
    .hbtn{transition:all .18s ease}
    .hbtn:hover{transform:scale(1.04);filter:brightness(1.12)}
    .hlink{transition:color .15s}
    .hlink:hover{color:${C.gold} !important}
  `}</style>;
}

function BG() {
  return (
    <div style={{position:"fixed",inset:0,zIndex:0,overflow:"hidden",pointerEvents:"none"}}>
      <div style={{position:"absolute",inset:0,background:C.bg}}/>
      <div style={{position:"absolute",inset:0,backgroundImage:`linear-gradient(${C.gold}07 1px,transparent 1px),linear-gradient(90deg,${C.gold}07 1px,transparent 1px)`,backgroundSize:"80px 80px",animation:"gridScroll 8s linear infinite",maskImage:"radial-gradient(ellipse 90% 70% at 50% 30%,black 20%,transparent 100%)"}}/>
      {Array.from({length:70}).map((_,i)=>(
        <div key={i} style={{position:"absolute",width:i%11===0?"2px":"1px",height:i%11===0?"2px":"1px",borderRadius:"50%",background:i%11===0?C.goldLt:C.white,opacity:i%11===0?.5:.15,left:`${(i*137.5+23)%100}%`,top:`${(i*91.3+41)%100}%`,animation:`twinkle ${2.5+(i%5)*.6}s ease-in-out infinite`,animationDelay:`${(i%9)*.35}s`,boxShadow:i%11===0?`0 0 4px ${C.gold}`:"none"}}/>
      ))}
      <div style={{position:"absolute",left:"-20%",top:"-10%",width:"70vw",height:"70vw",borderRadius:"50%",background:`radial-gradient(circle,${C.gold}0d 0%,transparent 65%)`,filter:"blur(60px)",animation:"floatA 22s ease-in-out infinite"}}/>
      <div style={{position:"absolute",right:"-25%",top:"15%",width:"65vw",height:"65vw",borderRadius:"50%",background:`radial-gradient(circle,rgba(80,50,200,0.07) 0%,transparent 65%)`,filter:"blur(60px)",animation:"floatB 28s ease-in-out infinite"}}/>
      <div style={{position:"absolute",top:0,left:0,right:0,bottom:0,overflow:"hidden"}}>
        <div style={{position:"absolute",top:"-10%",left:0,width:"38vw",height:"160%",background:`linear-gradient(90deg,transparent,${C.gold}08,${C.goldLt}12,${C.gold}08,transparent)`,transform:"skewX(-18deg) translateX(-120%)",animation:"beamMove 7s ease-in-out infinite 1.5s"}}/>
      </div>
      {[{top:"16px",left:"16px"},{top:"16px",right:"16px"},{bottom:"16px",left:"16px"},{bottom:"16px",right:"16px"}].map((p,i)=>(
        <div key={i} style={{position:"absolute",...p as any,width:"28px",height:"28px",opacity:.35}}>
          <div style={{position:"absolute",top:0,left:0,width:"100%",height:"1px",background:C.gold}}/>
          <div style={{position:"absolute",top:0,left:0,width:"1px",height:"100%",background:C.gold}}/>
        </div>
      ))}
    </div>
  );
}

export default function LandingPage() {
  const words = ["PRIVATE","FAST","UNLIMITED","YOURS"];
  const [wi, setWi] = useState(0);
  useEffect(()=>{ const t=setInterval(()=>setWi(w=>(w+1)%words.length),2000); return()=>clearInterval(t); },[]);

  const feats = [
    {icon:"⚡",tag:"SPEED",title:"Under 50ms",body:"Local inference on consumer hardware. No network round-trip."},
    {icon:"🧠",tag:"INTELLIGENCE",title:"Any Model",body:"Switch between Llama, Gemma, Claude, GPT-4o, Mistral mid-conversation without losing context.",span:2},
    {icon:"🔒",tag:"PRIVACY",title:"Zero Exposure",body:"Nothing leaves your machine. No telemetry. No logs."},
    {icon:"📂",tag:"CONTEXT",title:"Unlimited Files",body:"PDFs, code repos, images — processed locally, no size limits."},
    {icon:"🌐",tag:"WEB",title:"Real-Time Search",body:"Live internet access built in. Any model, instant results.",span:2},
  ];

  return (
    <div style={{minHeight:"100vh",color:C.text}}>
      <G/><BG/>
      <div style={{position:"relative",zIndex:10}}>

        {/* NAV */}
        <nav style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"24px 6vw",borderBottom:`1px solid ${C.border}`}}>
          <div style={{fontSize:"20px",fontWeight:900,color:C.white,letterSpacing:"-.02em",textShadow:`0 0 24px ${C.gold}44`}}>STROM AI</div>
          <div style={{display:"flex",gap:"12px"}}>
            <Link href="/login">
              <button className="hbtn" style={{padding:"9px 24px",borderRadius:"8px",background:"transparent",color:C.muted,border:`1px solid ${C.border}`,fontSize:"13px",fontWeight:600,letterSpacing:".05em"}}>
                Sign In
              </button>
            </Link>
            <Link href="/signup">
              <button className="hbtn" style={{padding:"9px 24px",borderRadius:"8px",background:`linear-gradient(135deg,${C.goldDk},${C.gold})`,color:"#1a0e00",border:"none",fontSize:"13px",fontWeight:800,letterSpacing:".05em",boxShadow:`0 0 20px ${C.gold}44`}}>
                Sign Up Free
              </button>
            </Link>
          </div>
        </nav>

        {/* HERO */}
        <section style={{minHeight:"92vh",display:"flex",alignItems:"center",padding:"0 6vw"}}>
          <div style={{width:"100%",maxWidth:"1200px",margin:"0 auto"}}>
            <div className="au" style={{display:"flex",alignItems:"center",gap:"14px",marginBottom:"36px",animationDelay:".05s"}}>
              <div style={{display:"flex",alignItems:"center",gap:"7px",padding:"5px 14px",borderRadius:"999px",border:`1px solid ${C.gold}44`,background:`${C.gold}0a`}}>
                <div style={{width:"6px",height:"6px",borderRadius:"50%",background:C.gold,boxShadow:`0 0 8px ${C.gold}`,animation:"pulse 2s ease infinite"}}/>
                <span style={{fontSize:"10px",letterSpacing:".28em",textTransform:"uppercase" as const,color:C.gold,fontFamily:"monospace"}}>LIVE · ALL SYSTEMS GO</span>
              </div>
            </div>

            <div style={{display:"grid",gridTemplateColumns:"1fr 300px",gap:"60px",alignItems:"end"}}>
              <div>
                <div className="au" style={{animationDelay:".1s"}}>
                  <h1 style={{fontSize:"clamp(64px,11vw,148px)",fontWeight:900,lineHeight:.88,letterSpacing:"-.04em",color:C.white}}>STROM</h1>
                </div>
                <div className="au" style={{animationDelay:".17s",display:"flex",alignItems:"baseline",gap:"20px",marginBottom:"8px"}}>
                  <h1 style={{fontSize:"clamp(64px,11vw,148px)",fontWeight:900,lineHeight:.88,letterSpacing:"-.04em",WebkitTextStroke:`2px ${C.gold}`,color:"transparent"}}>AI</h1>
                  <div style={{paddingBottom:"8px",borderBottom:`3px solid ${C.gold}`,flex:1}}/>
                </div>

                <div className="au" style={{animationDelay:".25s",marginTop:"28px",marginBottom:"32px",display:"flex",alignItems:"center",gap:"10px"}}>
                  <span style={{fontSize:"clamp(13px,1.5vw,16px)",color:C.muted,letterSpacing:".1em",textTransform:"uppercase" as const,fontFamily:"monospace"}}>Intelligence that is</span>
                  <span style={{fontSize:"clamp(13px,1.5vw,16px)",fontWeight:700,letterSpacing:".15em",textTransform:"uppercase" as const,color:C.gold,fontFamily:"monospace",textShadow:`0 0 16px ${C.gold}88`}}>{words[wi]}</span>
                  <span style={{color:C.gold,fontFamily:"monospace",animation:"blink .9s step-end infinite"}}>_</span>
                </div>

                <p className="au" style={{animationDelay:".33s",fontSize:"clamp(14px,1.4vw,17px)",color:C.muted,maxWidth:"500px",lineHeight:1.75,marginBottom:"40px"}}>
                  Multi-model AI interface powered by STROM — races models in parallel, picks the best response. Fully local. Zero data leaves your device.
                </p>

                <div className="au" style={{animationDelay:".41s",display:"flex",gap:"12px",flexWrap:"wrap" as const}}>
                  <Link href="/signup">
                    <button className="hbtn" style={{padding:"14px 38px",borderRadius:"10px",background:`linear-gradient(135deg,${C.goldDk},${C.gold},${C.goldLt})`,color:"#1a0e00",fontWeight:800,fontSize:"14px",border:"none",letterSpacing:".08em",textTransform:"uppercase" as const,boxShadow:`0 0 32px ${C.gold}44`}}>
                      Create Free Account →
                    </button>
                  </Link>
                  <Link href="/login">
                    <button className="hbtn" style={{padding:"14px 38px",borderRadius:"10px",background:"transparent",color:C.muted,fontWeight:600,fontSize:"14px",border:`1px solid ${C.border}`,letterSpacing:".06em",textTransform:"uppercase" as const}}>
                      Sign In
                    </button>
                  </Link>
                </div>
              </div>

              {/* stats panel */}
              <div className="au" style={{animationDelay:".5s"}}>
                <div style={{borderRadius:"16px",overflow:"hidden",border:`1px solid ${C.border}`,background:C.bg2}}>
                  <div style={{padding:"13px 18px",borderBottom:`1px solid ${C.border}`,display:"flex",alignItems:"center",gap:"8px"}}>
                    <div style={{width:"7px",height:"7px",borderRadius:"50%",background:C.gold,boxShadow:`0 0 8px ${C.gold}`}}/>
                    <span style={{fontSize:"9px",color:C.nano,letterSpacing:".22em",textTransform:"uppercase" as const,fontFamily:"monospace"}}>SYSTEM METRICS</span>
                  </div>
                  {[{label:"AI MODELS",value:"12+",color:C.gold},{label:"AVG LATENCY",value:"<50ms",color:C.goldLt},{label:"DATA UPLOADED",value:"0 KB",color:C.red},{label:"MESSAGES",value:"∞",color:C.gold},{label:"COST",value:"$0",color:"#4ade80"}].map(({label,value,color},i,a)=>(
                    <div key={label} style={{padding:"15px 18px",borderBottom:i<a.length-1?`1px solid ${C.border}`:"none",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                      <span style={{fontSize:"9px",color:C.nano,letterSpacing:".18em",fontFamily:"monospace"}}>{label}</span>
                      <span style={{fontSize:"18px",fontWeight:900,color,fontFamily:"monospace",textShadow:`0 0 12px ${color}66`}}>{value}</span>
                    </div>
                  ))}
                </div>
                <div style={{marginTop:"12px",padding:"13px 18px",borderRadius:"12px",border:`1px solid ${C.border}`,background:C.bg2}}>
                  <div style={{fontSize:"9px",color:C.nano,letterSpacing:".18em",fontFamily:"monospace",marginBottom:"10px"}}>COMPATIBLE WITH</div>
                  <div style={{display:"flex",gap:"7px",flexWrap:"wrap" as const}}>
                    {["Llama","Gemma","Claude","GPT","Mistral","Qwen"].map(m=>(
                      <div key={m} style={{padding:"3px 9px",borderRadius:"5px",background:`${C.gold}0f`,border:`1px solid ${C.gold}22`,fontSize:"10px",color:C.gold,fontFamily:"monospace"}}>{m}</div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FEATURES */}
        <section style={{padding:"0 6vw 120px"}}>
          <div style={{maxWidth:"1200px",margin:"0 auto"}}>
            <div style={{display:"flex",alignItems:"center",gap:"16px",marginBottom:"52px"}}>
              <div style={{height:"1px",flex:1,background:`linear-gradient(90deg,transparent,${C.border})`}}/>
              <span style={{fontSize:"10px",color:C.nano,letterSpacing:".28em",textTransform:"uppercase" as const,fontFamily:"monospace"}}>// CAPABILITIES</span>
              <div style={{height:"1px",flex:1,background:`linear-gradient(90deg,${C.border},transparent)`}}/>
            </div>
            <h2 style={{fontSize:"clamp(26px,4vw,48px)",fontWeight:900,color:C.white,letterSpacing:"-.03em",marginBottom:"40px",lineHeight:1.05}}>
              Everything built in.<br/>
              <span style={{WebkitTextStroke:`2px ${C.gold}`,color:"transparent"}}>Nothing held back.</span>
            </h2>
            <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:"13px"}}>
              {feats.map((f,i)=>(
                <div key={f.title} className="hcard" style={{gridColumn:`span ${(f as any).span||1}`,borderRadius:"13px",padding:"26px 22px",background:C.bg2,border:`1px solid ${C.border}`}}>
                  <div style={{display:"inline-flex",alignItems:"center",justifyContent:"center",width:"42px",height:"42px",borderRadius:"10px",background:`${C.gold}10`,border:`1px solid ${C.gold}25`,fontSize:"18px",marginBottom:"16px"}}>{f.icon}</div>
                  <div style={{fontSize:"9px",color:C.gold,letterSpacing:".22em",fontFamily:"monospace",textTransform:"uppercase" as const,marginBottom:"6px"}}>{f.tag}</div>
                  <h3 style={{fontSize:"17px",fontWeight:700,color:C.text,marginBottom:"8px"}}>{f.title}</h3>
                  <p style={{fontSize:"13px",color:C.muted,lineHeight:1.65}}>{f.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section style={{padding:"0 6vw 100px"}}>
          <div style={{maxWidth:"1200px",margin:"0 auto"}}>
            <div style={{borderRadius:"20px",padding:"60px 52px",background:`linear-gradient(135deg,${C.bg2},${C.bg3})`,border:`1px solid ${C.gold}22`,position:"relative",overflow:"hidden",display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap" as const,gap:"36px",boxShadow:`0 0 60px ${C.gold}0a`}}>
              <div style={{position:"absolute",right:"-10%",top:"-30%",width:"50%",height:"200%",background:`radial-gradient(circle,${C.gold}0a,transparent 60%)`,pointerEvents:"none" as const}}/>
              <div style={{position:"relative"}}>
                <div style={{fontSize:"10px",color:C.gold,letterSpacing:".28em",fontFamily:"monospace",marginBottom:"12px"}}>// FREE · NO CREDIT CARD</div>
                <h2 style={{fontSize:"clamp(26px,4vw,44px)",fontWeight:900,color:C.white,letterSpacing:"-.03em",marginBottom:"10px"}}>Ready to own<br/>your AI?</h2>
                <p style={{fontSize:"15px",color:C.muted,maxWidth:"360px",lineHeight:1.6}}>Create your free account and start using every AI model — all in one place.</p>
              </div>
              <div style={{display:"flex",flexDirection:"column" as const,gap:"12px",position:"relative"}}>
                <Link href="/signup">
                  <button className="hbtn" style={{padding:"16px 44px",borderRadius:"10px",background:`linear-gradient(135deg,${C.goldDk},${C.gold},${C.goldLt})`,color:"#1a0e00",fontWeight:800,fontSize:"15px",border:"none",letterSpacing:".08em",textTransform:"uppercase" as const,boxShadow:`0 0 40px ${C.gold}44`,width:"100%"}}>
                    Create Free Account →
                  </button>
                </Link>
                <Link href="/login">
                  <button className="hbtn" style={{padding:"14px 44px",borderRadius:"10px",background:"transparent",color:C.muted,fontWeight:600,fontSize:"14px",border:`1px solid ${C.border}`,letterSpacing:".06em",textTransform:"uppercase" as const,width:"100%"}}>
                    Already have an account
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer style={{borderTop:`1px solid ${C.border}`,padding:"40px 6vw"}}>
          <div style={{maxWidth:"1200px",margin:"0 auto",display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap" as const,gap:"16px"}}>
            <div style={{fontSize:"18px",fontWeight:900,color:C.white,letterSpacing:"-.02em"}}>STROM AI</div>
            <div style={{display:"flex",gap:"24px"}}>
              {["Features","Models","Sign Up","Sign In"].map(l=>(
                <Link key={l} href={l==="Sign Up"?"/signup":l==="Sign In"?"/login":"#"}>
                  <span className="hlink" style={{fontSize:"12px",color:C.nano,letterSpacing:".08em",fontFamily:"monospace"}}>{l}</span>
                </Link>
              ))}
            </div>
            <span style={{fontSize:"11px",color:C.nano,fontFamily:"monospace"}}>© 2026 STROM AI · MADE BY STROM</span>
          </div>
        </footer>

      </div>
    </div>
  );
}
