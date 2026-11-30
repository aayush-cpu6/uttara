'use client';

export default function PhotoButton({photo}){
  return <button
    className={`photo ref-print rp-${photo.id}`}
    data-index={photo.id}
    onClick={()=>window.dispatchEvent(new CustomEvent('uttara:photo',{detail:photo.id}))}
  >
    <img
      src={photo.src}
      alt={photo.alt}
      onError={e=>{
        if(e.currentTarget.dataset.fallback)return;
        e.currentTarget.dataset.fallback='1';
        e.currentTarget.src='/images/wedding_08.webp';
      }}
    />
    <b>{String(photo.id).padStart(2,'0')}</b>
  </button>
}
