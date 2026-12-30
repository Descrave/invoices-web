"use client";

import {useState} from "react";
import Link from "next/link";

const SETS = [
  {code:"A",name:"Core Billing",detail:"Quotes, estimates, draft invoices, invoices, clients and catalogue"},
  {code:"B",name:"Payments & Records",detail:"Payments, receipts, statements and credit notes"},
  {code:"C",name:"Cashbook & Expenses",detail:"Money in, money out and expenses"},
  {code:"D",name:"Work & Billing",detail:"Job cards, time billing and rent book"},
  {code:"E",name:"Post-Invoice Documents",detail:"Warranty cards and delivery notes"},
  {code:"F",name:"Business Operations",detail:"Staff, stock, assets, vehicles and company documents"},
];
const currency = (amount) => `$${Number(amount).toFixed(2)}`;
const safeDate = (value) => {
  if (!value) return "Not recorded";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "Not recorded" : date.toLocaleDateString(undefined,{day:"numeric",month:"short",year:"numeric"});
};
const numeric = (value) => Number.isFinite(Number(value)) ? Math.max(0,Number(value)) : 0;
const pick = (obj,keys) => keys.map(k=>obj?.[k]).find(v=>v!==undefined&&v!==null);
function allowance(data,type) {
  const raw = data?.freeAllowance?.[type] || data?.freeAllowances?.[type] || {};
  const used = numeric(pick(raw,["used","usedCount","issued"]));
  const limit = numeric(pick(raw,["limit","total","allowance"]) ?? 5);
  return {used,limit,remaining:Math.max(0,limit-used)};
}
function entitlement(data,code) {
  const list = Array.isArray(data?.modules) ? data.modules : Array.isArray(data?.entitlements) ? data.entitlements : [];
  const found = list.find(m => (m.moduleCode||m.module_code||m.code)===code);
  return found ? (found.hasAccess===true || found.has_access===true || found.isActive===true) : false;
}

export default function SubscriptionPanel({data,error,onRefresh,businessId,apiRequest}) {
  const [details,setDetails] = useState(false);
  const [refreshing,setRefreshing] = useState(false);
  const [lifecycleBusy,setLifecycleBusy] = useState(false);
  const [lifecycleMessage,setLifecycleMessage] = useState("");
  const [localCancellation,setLocalCancellation] = useState({});
  const invoices=allowance(data,"invoices");
  const quotes=allowance(data,"quotes");
  const subs=Array.isArray(data?.subscriptions)?data.subscriptions:[];
  const activeSubs=subs.filter(s=>["active","trialing"].includes(s.status)&&(!s.current_period_end||new Date(s.current_period_end)>new Date()));
  const hasComplete=activeSubs.some(s=>(s.plan_code||s.planCode)==="COMPLETE");
  const hasCore=activeSubs.some(s=>(s.plan_code||s.planCode)==="CORE");
  const activeCount=SETS.filter(s=>entitlement(data,s.code)).length;
  const currentPlan=hasComplete?"Complete Business Suite":hasCore?"Core Billing":activeCount===6?"Complete access":activeCount===1?"Core access":"Free account";
    async function changeRenewal(s,action){
      if(!businessId||!s.id||!apiRequest||lifecycleBusy)return;
      if(action==="cancel"&&!window.confirm(`Stop automatic renewal? Your paid access continues until ${safeDate(s.current_period_end||s.currentPeriodEnd)}.`))return;
      setLifecycleBusy(true);setLifecycleMessage("");
      try{
        const result=await apiRequest(`/api/businesses/${businessId}/subscriptions/${s.id}/${action}`,"POST",{});
        setLocalCancellation(old=>({...old,[s.id]:!!result.cancelAtPeriodEnd}));
        setLifecycleMessage(action==="cancel"?"Automatic renewal cancelled. Paid access remains until the period ends.":"Automatic renewal resumed.");
        if(onRefresh)await onRefresh();
      }catch(e){setLifecycleMessage(`Unable to ${action} renewal: ${e.message}`)}
      finally{setLifecycleBusy(false)}
    }
  function rememberBusiness(){
    if(businessId && typeof window!=="undefined") window.sessionStorage.setItem("descrave-paystack-business-id",businessId);
  }
  async function refresh(){if(!onRefresh||refreshing)return;setRefreshing(true);try{await onRefresh()}finally{setTimeout(()=>setRefreshing(false),500)}}
      const primarySub=activeSubs.find(s=>(s.plan_code||s.planCode)==="COMPLETE")||activeSubs.find(s=>(s.plan_code||s.planCode)==="CORE")||null;
    const periodEnd=primarySub?.current_period_end||primarySub?.currentPeriodEnd;
    const cancelFlag=s=>localCancellation[s.id]??s.cancel_at_period_end??s.cancelAtPeriodEnd;
    const planLabel=s=>s.plan_name||s.planName||((s.plan_code||s.planCode)==="COMPLETE"?"Complete Business Suite":(s.plan_code||s.planCode)==="CORE"?"Core Billing":s.plan_code||s.planCode||"Subscription");
    const recordStatus=s=>{
      const end=s.current_period_end||s.currentPeriodEnd;
      if(["active","trialing"].includes(s.status)&&end&&new Date(end)<=new Date())return "Expired";
      if(cancelFlag(s))return "Ends at period close";
      return s.status||"Unknown";
    };
    return <section className="dashBody" aria-label="Subscription management">
      <style>{`
      .dsp{--ink:#172b44;--muted:#63758a;--line:#dce5f0;--surface:#fff;--soft:#f4f8fd;--navy:#153a68;--blue:#1769b6;--green:#197653;--glow:#e9f2fc;max-width:1180px;margin:0 auto;color:var(--ink);font-family:inherit;line-height:1.5}
      .dsp *{box-sizing:border-box}.dsp a{text-decoration:none}.dsp button{font-family:inherit}.dsp .eyebrow{font-size:11px;font-weight:850;letter-spacing:.15em;color:var(--blue);text-transform:uppercase}.dsp h1{font-size:clamp(27px,3.5vw,39px);letter-spacing:-.045em;margin:6px 0 8px;line-height:1.1}.dsp h2{font-size:21px;letter-spacing:-.025em;margin:0}.dsp h3{font-size:15px;margin:0}.dsp p{color:var(--muted);line-height:1.6;margin:7px 0}.dsp .muted{color:var(--muted)}
      .dsp .top{display:flex;justify-content:space-between;gap:22px;align-items:center;margin-bottom:23px}.dsp .top p{max-width:640px;font-size:14px}.dsp .btn{display:inline-flex;align-items:center;justify-content:center;gap:9px;min-height:43px;border-radius:11px;border:1px solid var(--line);padding:11px 17px;background:var(--surface);color:var(--ink);font-size:13px;font-weight:780;cursor:pointer;transition:background .15s,border-color .15s,transform .15s}.dsp .btn:hover:not(:disabled){background:var(--glow);border-color:#a5c8e9}.dsp .btn:disabled{opacity:.58;cursor:default}.dsp .btn.primary{background:var(--blue);color:#fff;border-color:var(--blue)}.dsp .btn.primary:hover:not(:disabled){background:#0e528f}.dsp :is(button,a):focus-visible{outline:3px solid #e5a331;outline-offset:3px}
      .dsp .hero{background:linear-gradient(115deg,#12345c,#1764a5);border-radius:22px;color:white;padding:29px 32px;display:flex;align-items:center;justify-content:space-between;gap:22px;box-shadow:0 14px 34px #163f751e}.dsp .hero .eyebrow{color:#b6d8fa}.dsp .hero h2{font-size:clamp(22px,3vw,29px);margin:9px 0}.dsp .hero p{color:#d7e7f8;font-size:13px;max-width:570px}.dsp .hero-side{text-align:right;min-width:165px}.dsp .hero-count{font-size:39px;font-weight:850;letter-spacing:-.05em;line-height:1}.dsp .hero-side small{color:#c7def3;font-size:12px}.dsp .hero-progress{height:7px;background:#ffffff33;border-radius:20px;overflow:hidden;margin-top:14px}.dsp .hero-progress span{display:block;height:100%;background:#79d8b2;border-radius:20px}
      .dsp .stat-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:13px;margin:16px 0 28px}.dsp .stat{border:1px solid var(--line);background:var(--surface);border-radius:16px;padding:20px 22px;box-shadow:0 5px 16px #203b5808}.dsp .stat small{display:block;font-size:12px;color:var(--muted);font-weight:700}.dsp .stat strong{display:block;font-size:23px;margin:7px 0;letter-spacing:-.025em}.dsp .stat p{font-size:12px}.dsp .meter{height:5px;border-radius:10px;background:#e4ebf4;overflow:hidden;margin-top:13px}.dsp .meter span{display:block;height:100%;background:var(--blue);border-radius:10px}
      .dsp .section-head{display:flex;justify-content:space-between;align-items:end;gap:15px;margin:32px 0 15px}.dsp .section-head p{font-size:13px}.dsp .plans{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:17px}.dsp .plan{position:relative;display:flex;flex-direction:column;gap:11px;padding:27px;border:1px solid var(--line);border-radius:20px;background:var(--surface)}.dsp .plan.featured{border-color:#94bce4;box-shadow:0 13px 38px #1c5a9715;background:linear-gradient(145deg,var(--surface),var(--soft))}.dsp .plan-top{display:flex;justify-content:space-between;align-items:center;gap:12px}.dsp .plan .price{font-size:35px;font-weight:850;letter-spacing:-.045em;color:var(--navy)}.dsp .plan .price small{font-size:13px;color:var(--muted);font-weight:500;letter-spacing:0}.dsp .plan ul{list-style:none;margin:7px 0 18px;padding:0;display:grid;gap:9px;flex:1}.dsp .plan li{font-size:13px;display:flex;gap:10px}.dsp .check{color:var(--green);font-weight:900}.dsp .plan .btn{width:100%}.dsp .tag{font-size:11px;font-weight:850;border-radius:999px;padding:6px 10px;background:#e9f3ff;color:#165d9e;white-space:nowrap}.dsp .tag.good{background:#e7f5ed;color:#146743}.dsp .tag.dim{background:#eef1f6;color:#647589}.dsp .tag.warn{background:#fff3dc;color:#865b0d}
      .dsp .module-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}.dsp .module{border:1px solid var(--line);border-radius:15px;padding:18px;background:var(--surface)}.dsp .module.locked{background:var(--soft)}.dsp .module-head{display:flex;align-items:center;justify-content:space-between;gap:9px;margin-bottom:13px}.dsp .module-code{display:grid;place-items:center;width:35px;height:35px;border-radius:10px;background:#eaf2fb;color:var(--blue);font-weight:850}.dsp .module.locked .module-code{background:#e7ebf0;color:#76879a}.dsp .module p{font-size:12px;min-height:36px}.dsp .module .tag{display:inline-block;margin-top:11px}
      .dsp .records{display:grid;gap:13px}.dsp .record{background:var(--surface);border:1px solid var(--line);border-radius:18px;padding:21px 24px;box-shadow:0 5px 18px #233d5808}.dsp .record-top{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:19px}.dsp .record-identity{display:flex;align-items:center;gap:12px}.dsp .record-icon{width:43px;height:43px;border-radius:13px;background:var(--glow);color:var(--blue);display:grid;place-items:center;font-weight:900;font-size:20px}.dsp .record-info h3{font-size:17px}.dsp .record-info small{font-size:11px;color:var(--muted)}.dsp .record-details{display:grid;grid-template-columns:1fr 1fr 1fr;gap:12px;border-top:1px solid var(--line);padding-top:18px}.dsp .record-details small{display:block;color:var(--muted);font-size:11px;margin-bottom:5px}.dsp .record-details strong{font-size:13px;font-weight:750}.dsp .record-bottom{margin-top:18px;display:flex;justify-content:space-between;align-items:center;gap:13px;flex-wrap:wrap}.dsp .record-bottom p{font-size:12px;margin:0}.dsp .record-bottom .btn{min-height:39px}.dsp .notice{padding:14px 16px;border:1px solid #efd6a2;background:#fff8e9;color:#7d5716;border-radius:12px;font-size:13px;margin:13px 0}.dsp .fine{font-size:12px;margin:15px 0}.dsp .empty{padding:24px;border:1px dashed var(--line);border-radius:14px;background:var(--soft)}
      .dsp{max-width:1380px}.dsp .plan{box-shadow:0 12px 34px #143b6110}.dsp .plan.featured{border-color:#6faee0}.dsp .hero{background:linear-gradient(115deg,#103c68,#1b7994)}.dsp .notice{line-height:1.6}.dsp .plan li{line-height:1.55}.dsp .record-details strong{overflow-wrap:anywhere}.dsp .btn:focus-visible{outline:3px solid #8cc2ed;outline-offset:2px}:root[data-theme="dark"] .dsp{--ink:#e8f0f9;--muted:#b6c8da;--line:#41576d;--surface:#253444;--soft:#20303f;--navy:#e7f1fd;--blue:#8ac3fa;--green:#8ddcb5;--glow:#29465e}:root[data-theme="dark"] .dsp .plan,:root[data-theme="dark"] .dsp .record,:root[data-theme="dark"] .dsp .stat{background:var(--surface)}@media(max-width:660px){.dsp .hero{padding:23px 19px;border-radius:17px}.dsp .top .btn{width:100%}.dsp .stat{padding:17px}.dsp .plan{padding:21px}.dsp .record{padding:17px}.dsp .record-top{flex-wrap:wrap}.dsp .record-identity{min-width:0}.dsp .record-info{min-width:0}.dsp .record-info h3{overflow-wrap:anywhere}}
@media(max-width:900px){.dsp .module-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.dsp .record-details{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:660px){.dsp .top,.dsp .hero{flex-direction:column;align-items:stretch}.dsp .hero-side{text-align:left}.dsp .stat-grid,.dsp .plans,.dsp .module-grid,.dsp .record-details{grid-template-columns:1fr}.dsp .plan{padding:22px}.dsp .record{padding:19px}.dsp .record-top{align-items:flex-start}.dsp .section-head{align-items:start;flex-direction:column}}
      @media(prefers-color-scheme:dark){.dsp{--ink:#e8f0f9;--muted:#a8bbd1;--line:#394e66;--surface:#1c2c3e;--soft:#19283a;--navy:#e7f1fd;--blue:#8ac3fa;--green:#8ddcb5;--glow:#223e5b}.dsp .hero{background:linear-gradient(115deg,#142e4c,#194c79)}.dsp .tag{background:#254363;color:#b9dcff}.dsp .tag.good{background:#194c37;color:#a4eac6}.dsp .tag.dim{background:#324354;color:#c3cedb}.dsp .tag.warn{background:#59431f;color:#f3d5a1}.dsp .meter{background:#32475c}.dsp .module-code{background:#294b70}.dsp .module.locked .module-code{background:#304053}.dsp .notice{background:#4b391f;color:#f4d8a6;border-color:#68502c}}
      `}</style>
      <div className="dsp">
        <div className="top"><div><span className="eyebrow">Descrave · Account & billing</span><h1>Plans & subscription</h1><p>Your plan, module access and paid-through dates in one place.</p></div><button type="button" className="btn" disabled={!onRefresh||refreshing} onClick={refresh}>{refreshing?"Refreshing…":"↻ Refresh access"}</button></div>
        {error&&<div className="notice" role="alert">Unable to load subscription status: {error}. Access indicators are unconfirmed.</div>}
        {!data&&!error&&<div className="notice" role="status">Loading your subscription information…</div>}
        <div className="hero"><div><span className="eyebrow">YOUR CURRENT PLAN</span><h2>{data?currentPlan:"Checking your access"}</h2><p>{primarySub?`Your subscription is ${primarySub.status||"active"}. Paid access runs through ${safeDate(periodEnd)}.`:"Choose a package when you're ready to unlock more business tools."}</p></div><div className="hero-side"><div className="hero-count">{data?activeCount:"—"}<span style={{fontSize:18,opacity:.7}}> / 6</span></div><small>Module sets available</small><div className="hero-progress"><span style={{width:`${data?activeCount/6*100:0}%`}}/></div></div></div>
        {data&&<div className="stat-grid"><div className="stat"><small>Current access</small><strong>{hasComplete?"Complete":hasCore?"Core":"Free"}</strong><p>{primarySub?`Paid through ${safeDate(periodEnd)}`:"Free allowance available"}</p></div><div className="stat"><small>Free invoices issued</small><strong>{invoices.used} <span className="muted" style={{fontSize:15}}>/ {invoices.limit}</span></strong><p>{invoices.remaining} remaining</p><div className="meter"><span style={{width:`${invoices.limit?Math.min(100,invoices.used/invoices.limit*100):0}%`}}/></div></div><div className="stat"><small>Free quotes issued</small><strong>{quotes.used} <span className="muted" style={{fontSize:15}}>/ {quotes.limit}</span></strong><p>{quotes.remaining} remaining</p><div className="meter"><span style={{width:`${quotes.limit?Math.min(100,quotes.used/quotes.limit*100):0}%`}}/></div></div></div>}
        <div className="section-head"><div><h2>Choose your package</h2><p>Two straightforward plans. No individual module add-ons.</p></div></div>
        <div className="plans"><article className="plan"><div className="plan-top"><span className="eyebrow">ESSENTIAL BILLING</span>{hasCore&&<span className="tag good">CURRENT PLAN</span>}</div><h2>Core Billing</h2><div className="price">{currency(6.99)} <small>/ month</small></div><p>Unlimited invoicing and professional quoting for growing businesses.</p><ul>{["Unlimited invoice generation","Quotes and estimates","Draft and issued invoices","Clients and product/service catalogue","Core billing tools"].map(x=><li key={x}><span className="check">✓</span>{x}</li>)}</ul>{hasCore||hasComplete?<span className="btn" aria-disabled="true">{hasCore?"Your current plan":"Included in Complete"}</span>:<Link href="/workspace/paystack-test?plan=CORE" onClick={rememberBusiness} className="btn">Choose Core Billing</Link>}</article>
        <article className="plan featured"><div className="plan-top"><span className="eyebrow">ALL BUSINESS TOOLS</span><span className={hasComplete?"tag good":"tag"}>{hasComplete?"CURRENT PLAN":"BEST VALUE"}</span></div><h2>Complete Business Suite</h2><div className="price">{currency(13.99)} <small>/ month</small></div><p>All six sets working together in one business workspace.</p><ul>{SETS.map(s=><li key={s.code}><span className="check">✓</span>Set {s.code}: {s.name}</li>)}</ul>{hasComplete?<span className="btn" aria-disabled="true">Your current plan</span>:hasCore?<Link href={`/workspace/paystack-test/upgrade?subscriptionId=${encodeURIComponent(activeSubs.find(s=>(s.plan_code||s.planCode)==="CORE")?.id||"")}`} onClick={rememberBusiness} className="btn primary">Upgrade to Complete →</Link>:<Link href="/workspace/paystack-test?plan=COMPLETE" onClick={rememberBusiness} className="btn primary">Choose Complete Suite →</Link>}</article></div>
        
        <div className="section-head"><div><h2>Your module access</h2><p>See exactly what's included in your current subscription.</p></div><span className="tag">{data?`${activeCount} / 6 available`:"Loading"}</span></div>
        <div className="module-grid">{SETS.map(s=>{const active=!!data&&entitlement(data,s.code);return <article key={s.code} className={`module ${active?"":"locked"}`}><div className="module-head"><span className="module-code">{s.code}</span><span className={`tag ${active?"good":"dim"}`}>{!data?"Checking":active?"Unlocked":"Locked"}</span></div><h3>{s.name}</h3><p>{s.detail}</p></article>})}</div>
        <div className="notice" role="note">Live subscriptions are currently activated through verified payments. Automatic live renewal charges are disabled. Your paid-through date is shown below.</div><div className="section-head"><div><h2>Subscription history</h2><p>Plan details and paid periods. Live automatic charging is not yet enabled.</p></div></div>
        {subs.length?<div className="records">{subs.map((s,i)=><article className="record" key={s.id||i}><div className="record-top"><div className="record-identity"><div className="record-icon">{(s.plan_code||s.planCode)==="COMPLETE"?"✦":"C"}</div><div className="record-info"><h3>{planLabel(s)}</h3><small>Subscription record {i+1}</small></div></div><span className={`tag ${s.status==="active"&&new Date(s.current_period_end||s.currentPeriodEnd)>new Date()?"good":cancelFlag(s)?"warn":"dim"}`}>{recordStatus(s)}</span></div><div className="record-details"><div><small>Period started</small><strong>{safeDate(s.current_period_start||s.currentPeriodStart)}</strong></div><div><small>Paid through</small><strong>{safeDate(s.current_period_end||s.currentPeriodEnd)}</strong></div><div><small>Renewal preference</small><strong>{cancelFlag(s)?"Cancellation recorded":"Automatic live charging unavailable"}</strong></div></div>{(s.provider_environment==="test"||s.providerEnvironment==="test")&&s.status==="active"&&new Date(s.current_period_end||s.currentPeriodEnd)>new Date()&&s.id&&apiRequest&&<div className="record-bottom"><p>{cancelFlag(s)?"Your access continues until the paid-through date.":"Manage whether this subscription renews at the end of the period."}</p><button type="button" className="btn" disabled={lifecycleBusy} onClick={()=>changeRenewal(s,cancelFlag(s)?"resume":"cancel")}>{lifecycleBusy?"Saving…":cancelFlag(s)?"Resume renewal":"Cancel renewal"}</button></div>}</article>)}</div>:<div className="empty"><p>{data?"No paid subscription records found.":"Subscription records will appear when your status loads."}</p></div>}
        {lifecycleMessage&&<div className="notice" role="status">{lifecycleMessage}</div>}
        <button type="button" className="btn" style={{marginTop:18}} onClick={()=>setDetails(x=>!x)} aria-expanded={details}>{details?"Hide":"Show"} subscription information</button>
        {details&&<div className="empty" style={{marginTop:12}}><p>Your existing business records remain accessible according to backend permissions. Only Core and Complete are offered for new purchases. Refresh access after payment confirmation to view your current modules.</p></div>}
      </div>
    </section>;
}
