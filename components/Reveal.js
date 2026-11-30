'use client';
import {useEffect,useRef} from 'react';
export default function Reveal({children}){const ref=useRef(null);useEffect(()=>{const el=ref.current;if(!el)return;const io=new IntersectionObserver(([e])=>{if(e.isIntersecting){el.classList.add('revealed');io.disconnect()}},{threshold:.08});io.observe(el);return()=>io.disconnect()},[]);return <div ref={ref} className="reveal-wrap">{children}</div>}
