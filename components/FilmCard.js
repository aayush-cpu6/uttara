'use client';
import {useEffect,useRef} from 'react';

export default function FilmCard({film}){
  const videoRef=useRef(null);

  useEffect(()=>{
    const video=videoRef.current;
    if(!video)return;
    const play=()=>video.play().catch(()=>{});
    const observer=new IntersectionObserver(([entry])=>{
      if(entry.isIntersecting) play();
      else video.pause();
    },{threshold:.2});
    observer.observe(video);
    play();
    return()=>observer.disconnect();
  },[]);

  return <button
    className={`film film-card fc-${film.id}`}
    onClick={()=>window.dispatchEvent(new CustomEvent('uttara:film',{detail:film}))}
    aria-label={`Open ${film.title} film`}
  >
    <video
      ref={videoRef}
      className="film-video"
      src={film.video}
      poster={film.poster}
      muted
      loop
      autoPlay
      playsInline
      preload="auto"
    />
    <span className="film-shade"/>
    <span className="film-no">0{film.id}</span>
    <strong>{film.title}</strong>
    <em>CLICK TO WATCH</em>
  </button>
}
