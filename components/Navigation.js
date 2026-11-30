'use client';
import { useState } from 'react';
export default function Navigation(){
  const [open,setOpen]=useState(false);
  const links=[['WEDDINGS','#archive'],['PORTRAITS','#stories'],['FILMS','#films']];
  return <header className="ref-nav">
    <a className="ref-logo" href="#top">UK<small>PHOTO</small></a>
    <nav className={open?'nav-open':''}>{links.map(([label,href])=><a key={href} href={href} onClick={()=>setOpen(false)}>{label}</a>)}</nav>
    <a className="ref-enquire" href="#contact">ENQUIRE ↗</a>
    <button className="nav-toggle" aria-label="Toggle menu" aria-expanded={open} onClick={()=>setOpen(!open)}><span/><span/></button>
  </header>;
}
