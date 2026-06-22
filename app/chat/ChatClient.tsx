"use client";
import { useRouter } from "next/navigation";

const C = {
  bg:"#09090b", border:"rgba(255,255,255,0.07)",
  gold:"#f5a623", goldDk:"#c47d0e", goldLt:"#ffd27a",
  text:"#f0ede8", muted:"rgba(220,210,195,0.5)", nano:"rgba(180,170,155,0.35)",
  white:"#fff",
};

export default function ChatClient({ username }: { username: string }) {
  const router = useRouter();

  async function logout() {
    await fetch("/api/auth/logout", { method:"POST" });
    router.push("/");
  }

  return (
    <div style={{height:"100vh",display:"flex",flexDirection:"column",background:C.bg,overflow:"hidden"}}>
      <style>{`*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}body{background:${C.bg};font-family:'Inter','Segoe UI',system-ui,sans-serif}@keyframes pulse{0%,100%{box-shadow:0 0 0 0 ${C.gold}55}50%{box-shadow:0 0 0 6px ${C.gold}00}}`}</style>

      {/* top bar */}
      <div style={{height:"48px",flexShrink:0,display:"flex",alignItems:"center",justifyContent:"space-between",padding:"0 20px",borderBottom:`1px solid ${C.border}`,background:"rgba(9,9,11,0.95)",backdropFilter:"blur(12px)",zIndex:20}}>
        <div style={{display:"flex",alignItems:"center",gap:"12px"}}>
          <span style={{fontSize:"16px",fontWeight:900,color:C.white,letterSpacing:"-.02em",textShadow:`0 0 16px ${C.gold}55`}}>STROM AI</span>
          <div style={{display:"flex",alignItems:"center",gap:"6px",padding:"3px 10px",borderRadius:"999px",background:`${C.gold}10`,border:`1px solid ${C.gold}22`}}>
            <div style={{width:"5px",height:"5px",borderRadius:"50%",background:C.gold,animation:"pulse 2s infinite"}}/>
            <span style={{fontSize:"9px",color:C.gold,fontFamily:"monospace",letterSpacing:".12em"}}>G0DM0D3 ACTIVE</span>
          </div>
        </div>

        <div style={{display:"flex",alignItems:"center",gap:"12px"}}>
          <span style={{fontSize:"12px",color:C.muted,fontFamily:"monospace"}}>
            <span style={{color:C.gold}}>@{username}</span>
          </span>
          <button onClick={logout} style={{padding:"5px 14px",borderRadius:"7px",background:"transparent",border:`1px solid ${C.border}`,color:C.muted,fontSize:"11px",fontWeight:600,letterSpacing:".06em",cursor:"pointer",transition:"all .15s"}}
            onMouseEnter={e=>{(e.currentTarget as HTMLButtonElement).style.borderColor=C.border;(e.currentTarget as HTMLButtonElement).style.color=C.text}}
            onMouseLeave={e=>{(e.currentTarget as HTMLButtonElement).style.color=C.muted}}>
            SIGN OUT
          </button>
        </div>
      </div>

      {/* G0DM0D3 iframe — fills remaining height */}
      <iframe
        src="https://godmod3.ai"
        style={{flex:1,width:"100%",border:"none",display:"block"}}
        allow="clipboard-read; clipboard-write"
        title="G0DM0D3 AI Interface"
      />
    </div>
  );
}
