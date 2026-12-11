"use client";
import { tankSizes } from "./supply";
import {useState} from "react";

export default function RequestForm() {
  const [draft,setDraft] = useState("");
  const [copied,setCopied] = useState(false);
  const number = process.env.NEXT_PUBLIC_AQUAMAN_WHATSAPP?.replace(/\D/g,"");
  return <form className="aqForm" onChange={()=>{setDraft("");setCopied(false)}} onSubmit={event=>{
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    setDraft(`Hello Aquaman, I would like to enquire about a drinking water delivery to ${fields.get("location")}. Preferred tanker: ${fields.get("volume")} litres. Intended use: ${fields.get("use")}. Please confirm availability and price.`);
  }}>
    <label>Delivery location<input required name="location" placeholder="Town or delivery address"/></label>
    <label>Preferred tanker size<select required name="volume" defaultValue=""><option value="" disabled>Select tank size</option>{tankSizes.map(size => <option key={size} value={size}>{size.toLocaleString("en-IN")} litres</option>)}</select></label>
    <label>Intended water use<input required name="use" placeholder="e.g. Apartment tank refill"/></label>
    <button className="aqAction solid">Prepare enquiry <span>↗</span></button>
    {draft && <div aria-live="polite"><p>{draft}</p>{number ? <a href={`https://wa.me/${number}?text=${encodeURIComponent(draft)}`}>Open in WhatsApp ↗</a> : <button type="button" onClick={async()=>{try {await navigator.clipboard.writeText(draft);setCopied(true)} catch {window.prompt("Copy your enquiry",draft)}}}>{copied?"Enquiry copied":"Copy enquiry"}</button>}</div>}
  </form>
}
