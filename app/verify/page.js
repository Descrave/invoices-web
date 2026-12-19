"use client";
import {useEffect,useState} from "react";
import Link from "next/link";
import {useRouter} from "next/navigation";
import PublicHeader from "../components/PublicHeader";
import {authApi} from "../lib/publicAuth";
export default function Verify(){
 const router=useRouter();const [email,setEmail]=useState("");const [otp,setOtp]=useState("");const [busy,setBusy]=useState(false);const [error,setError]=useState("");const [message,setMessage]=useState("");
 useEffect(()=>{setEmail(sessionStorage.getItem("business-core-verification-email")||"");sessionStorage.removeItem("business-core-verification-token")},[]);
 async function verify(e){e.preventDefault();setBusy(true);setError("");try{await authApi("/api/auth/verify-email",{email,otp});sessionStorage.removeItem("business-core-verification-email");router.push("/login")}catch(x){setError(x.message)}finally{setBusy(false)}}
 async function resend(){setBusy(true);setError("");try{const r=await authApi("/api/auth/verify-email/resend",{email});setMessage(r.message)}catch(x){setError(x.message)}finally{setBusy(false)}}
 return <div className="publicSite authPublic"><PublicHeader/><main className="authPublicMain"><section className="authPublicCard"><span className="sectionKicker">VERIFY EMAIL</span><h1>Enter your email code.</h1><p>We sent a six-digit code to your email. It expires in 10 minutes.</p><form onSubmit={verify}><label><span>Email address</span><input type="email" autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)} required/></label><label><span>Verification code</span><input className="otpInput" inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]{6}" maxLength={6} value={otp} onChange={e=>setOtp(e.target.value.replace(/\D/g,"").slice(0,6))} required/></label>{error&&<div className="authPublicError">{error}</div>}{message&&<p role="status">{message}</p>}<button className="publicPrimaryButton authSubmit" disabled={busy||otp.length!==6}>{busy?"Verifying...":"Verify and continue"}</button></form><button type="button" className="authTextButton" disabled={busy||!email} onClick={resend}>Resend code</button><div className="authFoot"><Link href="/signup">Back to sign up</Link><Link href="/login">Sign in</Link></div></section></main></div>
}
