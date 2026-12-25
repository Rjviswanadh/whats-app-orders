import React from "react";

const SUPPORT_NUMBER = "917396236286";
const WHATSAPP_URL = `https://wa.me/${SUPPORT_NUMBER}?text=`;

const options: Record<string, string> = {
  "Browse products": "Browse SLN Products for our listed extracted edible oils, including sesame, coconut and groundnut oils, plus selected mill products.",
  "Place an order": "Choose a listed product, select the available pack size or quantity, add it to your cart and continue to checkout.",
  "WhatsApp support": "You can message our team to confirm availability, pack sizes and order details.",
  "Call SLN": "Call our team for help with products, availability or ordering.",
  "Track my order": "Sign in and open Order History or Active Orders to check your order progress."
};

export default function SlnRetailAssistant() {
  const [open, setOpen] = React.useState(false);
  const [reply, setReply] = React.useState("Namaste! Welcome to SLN Products. We make and sell our listed extracted edible oils and mill products. How can we help?");
  const choose = (key: string) => {
    setReply(options[key]);
    if (key === "WhatsApp support") window.open(WHATSAPP_URL + encodeURIComponent("Hello SLN Products, please help me with your listed extracted edible oils and available products."), "_blank", "noopener,noreferrer");
    if (key === "Call SLN") window.location.href = "tel:+917396236286";
    if (key === "Browse products") window.location.href = "/products";
  };
  return <div aria-label="SLN customer help" style={{position:"fixed",right:"max(16px, env(safe-area-inset-right))",bottom:"max(16px, env(safe-area-inset-bottom))",zIndex:2147483000,display:"flex",flexDirection:"column",alignItems:"flex-end",fontFamily:"inherit",pointerEvents:"none"}}>
    {open && <section role="dialog" aria-label="SLN Order Assistant" style={{width:320,maxWidth:"calc(100vw - 32px)",boxSizing:"border-box",marginBottom:12,padding:16,color:"#183629",background:"#fff",border:"1px solid #d9e2dc",borderRadius:16,boxShadow:"0 12px 36px rgba(0,0,0,.22)",pointerEvents:"auto"}}>
      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",gap:12}}><strong style={{fontSize:16}}>💬 SLN Order Assistant</strong><button type="button" aria-label="Close assistant" onClick={()=>setOpen(false)} style={{border:0,background:"transparent",color:"#183629",fontSize:22,cursor:"pointer",padding:4}}>×</button></div>
      <p style={{fontSize:14,lineHeight:1.5,margin:"12px 0"}}>{reply}</p>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>{Object.keys(options).map(key=><button type="button" key={key} onClick={()=>choose(key)} style={{minHeight:40,border:"1px solid #cbd8cf",borderRadius:10,padding:"8px 10px",background:"#f4f8f5",color:"#174d34",fontSize:13,fontWeight:600,cursor:"pointer"}}>{key}</button>)}</div>
      <small style={{display:"block",marginTop:12,color:"#65736a"}}>Official support: +91 73962 36286</small>
    </section>}
    <button type="button" aria-label={open?"Close SLN Order Assistant":"Open SLN Order Assistant"} aria-expanded={open} onClick={()=>setOpen(v=>!v)} style={{pointerEvents:"auto",display:"inline-flex",alignItems:"center",justifyContent:"center",gap:8,minHeight:54,border:"2px solid #fff",borderRadius:999,padding:"0 20px",background:"#17613f",color:"#fff",fontSize:15,fontWeight:700,boxShadow:"0 5px 20px rgba(0,0,0,.3)",cursor:"pointer",whiteSpace:"nowrap"}}><span aria-hidden="true" style={{fontSize:20}}>💬</span>{open?"Close help":"Need help? Chat with us"}</button>
  </div>;
}
