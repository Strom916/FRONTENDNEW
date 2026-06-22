"use client";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

const C = {
  bg:"#09090b",bg2:"#0f0f12",bg3:"#141418",
  border:"rgba(255,255,255,0.07)",borderB:"rgba(255,255,255,0.14)",
  text:"#f0ede8",muted:"rgba(220,210,195,0.5)",nano:"rgba(180,170,155,0.35)",
  gold:"#f5a623",goldLt:"#ffd27a",goldDk:"#c47d0e",red:"#ff3b5c",white:"#fff",
};

export default function SignupPage() {
  const router = useRouter();
  const [form, setForm] = useState({ username:"", email:"", phone:"", password:"", confirm:"" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm(f => ({ ...f, [k]: e.target.value }));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (form.password !== form.confirm) { setError("Passwords do not match."); return; }
    setLoading(true);
    try {
      const res = await fetch("/api/auth/signup", {
        method:"POST", headers:{"Content-Type":"application/json"},
        body: JSON.stringify({ username:form.username, email:form.email, phone:form.phone, password:form.password }),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.error); return; }
      router.push("/chat");
    } catch { setError("Network error. Please try again."); }
    finally { setLoading(false); }
  }

  const field = (label: string, key: string, type = "text", placeholder = "") => (
    <div style={{marginBottom:"18px"}}>
      <label style={{display:"block",fontSize:"10px",color:C.nano,letterSpacing:".22em",textTransform:"uppercase" as const,fontFamily:"monospace",marginBottom:"7px"}}>{label}</label>
      <input
        type={type} value={(form as any)[key]} onChange={set(key)}
        placeholder={placeholder} required autoComplete={type==="password"?"new-password":"on"}
        style={{width:"100%",padding:"12px 14px",borderRadius:"9px",background:C.bg3,border:`1px solid ${C.border}`,color:C.text,fontSize:"14px",outline:"none",fontFamily:"inherit",transition:"border-color .15s"}}
        onFocus={e=>(e.target.style.borderColor=C.gold)}
        onBlur={e=>(e.target.style.borderColor=C.border)}
      />
    </div>
  );

  return (
    <div style={{minHeight:"100vh",background:C.bg,display:"flex",flexDirection:"column" as const,alignItems:"center",justifyContent:"center",padding:"40px 24px"}}>
      <style>{`*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}body{background:${C.bg};font-family:'Inter','Segoe UI',system-ui,sans-serif}input::placeholder{color:${C.nano}}`}</style>

      <Link href="/" style={{marginBottom:"32px",fontSize:"22px",fontWeight:900,color:C.white,letterSpacing:"-.02em",textDecoration:"none",textShadow:`0 0 24px ${C.gold}44`}}>
        STROM AI
      </Link>

      <div style={{width:"100%",maxWidth:"420px",borderRadius:"18px",border:`1px solid ${C.border}`,background:C.bg2,padding:"36px 32px",boxShadow:`0 0 60px rgba(0,0,0,.6),0 0 40px ${C.gold}08`}}>
        <div style={{marginBottom:"28px"}}>
          <h1 style={{fontSize:"22px",fontWeight:800,color:C.white,marginBottom:"6px"}}>Create your account</h1>
          <p style={{fontSize:"13px",color:C.muted}}>Join Strom AI — free, private, unlimited.</p>
        </div>

        <form onSubmit={submit}>
          {field("Username","username","text","e.g. STROM_DEV")}
          {field("Email","email","email","you@example.com")}
          {field("Phone number","phone","tel","+91 6172839102")}
          {field("Password","password","password","Min. 8 characters")}
          {field("Confirm password","confirm","password","Re-enter password")}

          {error && (
            <div style={{padding:"10px 14px",borderRadius:"8px",background:`${C.red}15`,border:`1px solid ${C.red}33`,color:C.red,fontSize:"13px",marginBottom:"16px"}}>
              {error}
            </div>
          )}

          <button type="submit" disabled={loading} style={{width:"100%",padding:"13px",borderRadius:"9px",background:`linear-gradient(135deg,${C.goldDk},${C.gold},${C.goldLt})`,color:"#1a0e00",fontWeight:800,fontSize:"14px",border:"none",letterSpacing:".06em",textTransform:"uppercase" as const,boxShadow:`0 0 24px ${C.gold}44`,opacity:loading?.7:1,cursor:loading?"not-allowed":"pointer",transition:"opacity .15s"}}>
            {loading ? "Creating account…" : "Create Account →"}
          </button>
        </form>

        <p style={{textAlign:"center" as const,marginTop:"22px",fontSize:"13px",color:C.muted}}>
          Already have an account?{" "}
          <Link href="/login" style={{color:C.gold,textDecoration:"none",fontWeight:600}}>Sign in</Link>
        </p>
      </div>
    </div>
  );
}
