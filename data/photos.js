export const photos = Array.from({length:30},(_,i)=>{const id=i+1;return {id,src:`/images/wedding_${String(id).padStart(2,'0')}.webp`,alt:`Wedding photograph ${String(id).padStart(2,'0')}`};});
